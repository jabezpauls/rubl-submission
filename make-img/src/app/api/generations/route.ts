import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateImage, extractBase64Image, AIImageInput } from "@/lib/ai-client";
import { compilePrompt } from "@/lib/prompt-compiler";
import { uploadBuffer, getPublicUrl } from "@/lib/s3";
import { TemplateDefinition } from "@/types/template";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { v4 as uuid } from "uuid";
import { injectBrandKit } from "@/lib/brand-kit-injector";
import { checkCredits, deductCredits } from "@/lib/usage";

// Allow larger request bodies for canvas screenshots
export const config = {
  api: { bodyParser: { sizeLimit: "10mb" } },
};

interface SlotAssignment {
  slotId: string;
  imageUrl?: string;
  imageDescription?: string;
  text?: string;
  uploadId?: string;
}

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const {
    projectId,
    templateId,
    slotAssignments,
    stylePreset,
    userPromptAddition,
    variationCount = 1,
    model,
    canvasScreenshot,
    canvasDescription,
    isFreestyle,
  } = await req.json();

  if (!templateId) {
    return NextResponse.json({ error: "templateId is required" }, { status: 400 });
  }

  const creditCheck = await checkCredits(authUser.userId, variationCount);
  if (!creditCheck.allowed) {
    return NextResponse.json(
      { error: `Insufficient credits. ${creditCheck.remaining} remaining.` },
      { status: 402 }
    );
  }

  // Load template
  const templateRecord = await db.template.findFirst({
    where: { OR: [{ id: templateId }, { slug: templateId }] },
  });

  if (!templateRecord) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const template = templateRecord.definition as unknown as TemplateDefinition;
  const isFreestyleTemplate = isFreestyle || template.category === "freestyle";

  let finalPrompt: string;
  let promptDebug: Record<string, unknown>;
  const imageInputs: AIImageInput[] = [];

  if (isFreestyleTemplate && canvasScreenshot) {
    // --- Freestyle editor flow ---
    // Build prompt from canvas description
    const stylePresetObj = stylePreset
      ? template.stylePresets.find((p) => p.id === stylePreset)
      : null;

    const qualityBoost = template.promptRules.qualityBoost || "";

    const promptParts = [
      "Generate a professional, polished final version of this design prototype.",
      "",
      "DESIGN LAYOUT:",
      canvasDescription || "Canvas prototype shown in the attached image.",
    ];

    if (stylePresetObj) {
      promptParts.push("", `STYLE: ${stylePresetObj.promptModifier}`);
    }

    if (userPromptAddition) {
      promptParts.push("", `ADDITIONAL INSTRUCTIONS: ${userPromptAddition}`);
    }

    promptParts.push(
      "",
      "The attached image shows the exact layout prototype. Follow this composition closely but produce a polished, high-quality final design. Render all text exactly as shown.",
    );

    if (qualityBoost) {
      promptParts.push("", qualityBoost);
    }

    finalPrompt = promptParts.join("\n");

    // Add canvas screenshot as first image input
    imageInputs.push({
      mediaType: "image/png",
      base64Data: canvasScreenshot,
      slotName: "canvas-prototype",
      role: "prototype",
    });

    // Load reference images from project editorState if available
    if (projectId) {
      try {
        const project = await db.project.findFirst({
          where: { id: projectId, userId: authUser.userId },
          select: { editorState: true },
        });

        const editorState = project?.editorState as Record<string, unknown> | null;
        const refImages = editorState?.referenceImagesWithPurpose as
          | Array<{ url: string; purpose: string }>
          | undefined;

        if (refImages?.length) {
          for (let i = 0; i < refImages.length; i++) {
            const imageData = await fetchAndCompressImage(refImages[i].url);
            if (imageData) {
              imageInputs.push({
                mediaType: imageData.mediaType,
                base64Data: imageData.base64,
                slotName: `${refImages[i].purpose}-${i + 1}`,
                role: refImages[i].purpose,
              });
            }
          }
        }
      } catch {
        // Non-critical — continue without reference images
      }
    }

    promptDebug = {
      type: "freestyle-editor",
      canvasDescription: canvasDescription || "",
      stylePreset: stylePresetObj?.name || null,
      userPromptAddition: userPromptAddition || "",
      referenceImageCount: imageInputs.length - 1,
    };

    console.log(
      `[Generation:Freestyle] Built prompt from canvas with ${imageInputs.length} image(s)`
    );
  } else {
    // --- Slot-based flow ---
    const compiled = compilePrompt({
      template,
      slotAssignments: slotAssignments || {},
      selectedStylePreset: stylePreset,
      userPromptAddition,
    });

    finalPrompt = compiled.prompt;
    promptDebug = compiled.debugSections;

    // Collect uploaded images from slot assignments
    const assignments = (slotAssignments || {}) as Record<string, SlotAssignment>;
    for (const [slotId, assignment] of Object.entries(assignments)) {
      if (assignment.imageUrl) {
        const slot = template.slots.find((s) => s.id === slotId);
        const imageData = await fetchAndCompressImage(assignment.imageUrl);
        if (imageData) {
          imageInputs.push({
            mediaType: imageData.mediaType,
            base64Data: imageData.base64,
            slotName: slot?.name || slotId,
            role: slot?.role || "reference",
          });
        }
      }
    }

    console.log(`[Generation] Compiled prompt with ${imageInputs.length} input images`);
  }

  // Load and inject brand kit
  const brandKit = await db.brandKit.findFirst({
    where: { userId: authUser.userId, isDefault: true },
  });
  if (brandKit) {
    finalPrompt = injectBrandKit(finalPrompt, brandKit);
  }

  // Create generation record
  const count = Math.min(variationCount, 4);
  const generation = await db.generation.create({
    data: {
      userId: authUser.userId,
      projectId: projectId || null,
      templateId: templateRecord.id,
      prompt: finalPrompt,
      promptDebug: promptDebug ? JSON.parse(JSON.stringify(promptDebug)) : undefined,
      model: model || "gemini-3.1-flash-image",
      stylePreset: stylePreset || null,
      status: "generating",
      variationCount: count,
      completedCount: 0,
    },
  });

  // Run generation in background (don't await all before returning)
  generateVariations(generation.id, finalPrompt, imageInputs, model, count, authUser.userId)
    .catch(console.error);

  return NextResponse.json({
    generationId: generation.id,
    prompt: finalPrompt,
    debugSections: promptDebug,
  });
}

export async function generateVariations(
  generationId: string,
  prompt: string,
  images: AIImageInput[],
  model: string | undefined,
  count: number,
  userId: string
) {
  let completedCount = 0;
  let lastError = "";

  for (let i = 0; i < count; i++) {
    try {
      const response = await generateImage({
        prompt,
        images,
        model: (model as "gemini-3.1-flash-image" | "gemini-3.1-pro-high") || undefined,
      });

      const base64 = extractBase64Image(response);
      if (!base64) {
        lastError = "AI returned no image data";
        continue;
      }

      const buffer = Buffer.from(base64, "base64");
      const s3Key = `generations/${userId}/${generationId}/${uuid()}.png`;

      await uploadBuffer(s3Key, buffer, "image/png");
      const s3Url = getPublicUrl(s3Key);

      await db.generationImage.create({
        data: {
          generationId,
          variationIdx: i,
          s3Key,
          s3Url,
        },
      });

      completedCount++;

      await db.generation.update({
        where: { id: generationId },
        data: { completedCount },
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`Variation ${i} failed:`, msg);
      lastError = msg;
    }
  }

  const gen = await db.generation.update({
    where: { id: generationId },
    data: {
      status: completedCount > 0 ? "completed" : "error",
      completedCount,
      errorMessage: completedCount === 0 ? lastError || "All variations failed" : null,
    },
  });

  // Deduct credits for completed variations
  if (completedCount > 0) {
    try {
      await deductCredits(userId, "generation", completedCount, generationId);
    } catch {
      // Non-critical
    }
  }

  // Auto-save project version on successful generation
  if (completedCount > 0 && gen.projectId) {
    try {
      const project = await db.project.findFirst({
        where: { id: gen.projectId },
        select: { editorState: true },
      });
      const lastVer = await db.projectVersion.findFirst({
        where: { projectId: gen.projectId },
        orderBy: { version: "desc" },
        select: { version: true },
      });
      await db.projectVersion.create({
        data: {
          projectId: gen.projectId,
          version: (lastVer?.version || 0) + 1,
          label: `Generation #${completedCount}`,
          editorState: project?.editorState || {},
          generationId,
        },
      });
    } catch {
      // Non-critical
    }
  }
}

export async function GET(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");
  const limit = parseInt(searchParams.get("limit") || "50", 10);
  const favoritesOnly = searchParams.get("favorites") === "true";

  const generations = await db.generation.findMany({
    where: {
      userId: authUser.userId,
      ...(projectId && { projectId }),
      ...(favoritesOnly && { images: { some: { isFavorite: true } } }),
    },
    orderBy: { createdAt: "desc" },
    include: {
      images: {
        orderBy: { variationIdx: "asc" },
        ...(favoritesOnly && { where: { isFavorite: true } }),
      },
      project: { select: { id: true, name: true } },
    },
    take: Math.min(limit, 100),
  });

  return NextResponse.json(generations);
}
