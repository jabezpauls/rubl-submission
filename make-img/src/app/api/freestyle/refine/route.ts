import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { generateVariations } from "@/app/api/generations/route";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sourceImageUrl, editPrompt, projectId, conversationHistory } = await req.json();

  if (!sourceImageUrl || !editPrompt || !projectId) {
    return NextResponse.json(
      { error: "sourceImageUrl, editPrompt, and projectId are required" },
      { status: 400 }
    );
  }

  // Load the project to get template info and original prompt
  const project = await db.project.findFirst({
    where: { id: projectId, userId: authUser.userId },
    include: { template: true },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  // Get the most recent generation's prompt for context
  const lastGeneration = await db.generation.findFirst({
    where: { projectId, status: "completed" },
    orderBy: { createdAt: "desc" },
    select: { prompt: true },
  });

  // Fetch and compress the source image
  const imageData = await fetchAndCompressImage(sourceImageUrl);
  if (!imageData) {
    return NextResponse.json(
      { error: "Failed to fetch source image" },
      { status: 500 }
    );
  }

  const imageInputs: AIImageInput[] = [
    {
      mediaType: imageData.mediaType,
      base64Data: imageData.base64,
      slotName: "source-image",
      role: "source",
    },
  ];

  // Also include original reference images if available
  const editorState = project.editorState as Record<string, unknown> | null;
  const refImages = (editorState?.referenceImagesWithPurpose ||
    editorState?.referenceImageUrls) as
    | Array<{ url: string; purpose?: string }>
    | string[]
    | undefined;

  if (refImages && Array.isArray(refImages)) {
    for (let i = 0; i < refImages.length; i++) {
      const url = typeof refImages[i] === "string" ? refImages[i] as string : (refImages[i] as { url: string }).url;
      const purpose = typeof refImages[i] === "object" ? (refImages[i] as { purpose?: string }).purpose : "reference";
      const refData = await fetchAndCompressImage(url);
      if (refData) {
        imageInputs.push({
          mediaType: refData.mediaType,
          base64Data: refData.base64,
          slotName: `${purpose || "reference"}-${i + 1}`,
          role: purpose || "reference",
        });
      }
    }
  }

  // Build the refine prompt: source image context + conversation history + edit instruction
  const contextNote = lastGeneration?.prompt
    ? `Original design context: ${lastGeneration.prompt.slice(0, 500)}\n\n`
    : "";

  let conversationContext = "";
  if (conversationHistory && Array.isArray(conversationHistory) && conversationHistory.length > 0) {
    const recentHistory = conversationHistory.slice(-6);
    conversationContext = "Previous edits in this session:\n" +
      recentHistory.map((m: { role: string; content: string }) => `${m.role}: ${m.content}`).join("\n") +
      "\n\n";
  }

  const refinePrompt = `${contextNote}${conversationContext}Edit the provided image with the following changes: ${editPrompt.trim()}

Keep everything else about the image the same — only apply the requested changes. Maintain the same overall style, quality, and composition. Output the complete edited image.`;

  // Create generation record
  const generation = await db.generation.create({
    data: {
      userId: authUser.userId,
      projectId,
      templateId: project.templateId,
      prompt: refinePrompt,
      promptDebug: {
        type: "refine",
        editPrompt: editPrompt.trim(),
        sourceImageUrl,
        originalPrompt: lastGeneration?.prompt?.slice(0, 500) || null,
      },
      model: "gemini-3.1-flash-image",
      stylePreset: null,
      status: "generating",
      variationCount: 1,
      completedCount: 0,
    },
  });

  console.log(
    `[Freestyle Refine] Generating refined image for project ${projectId} with ${imageInputs.length} input images`
  );

  // Run generation in background
  generateVariations(
    generation.id,
    refinePrompt,
    imageInputs,
    "gemini-3.1-flash-image",
    1,
    authUser.userId
  ).catch(console.error);

  return NextResponse.json({
    generationId: generation.id,
    prompt: refinePrompt,
  });
}
