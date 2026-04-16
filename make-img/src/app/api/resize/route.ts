import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateImage, extractBase64Image, AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { uploadBuffer, getPublicUrl } from "@/lib/s3";
import { v4 as uuid } from "uuid";
import { checkCredits } from "@/lib/usage";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { imageUrl, targetWidth, targetHeight, targetName, projectId, templateId } = await req.json();

  if (!imageUrl || !targetWidth || !targetHeight) {
    return NextResponse.json(
      { error: "imageUrl, targetWidth, and targetHeight are required" },
      { status: 400 }
    );
  }

  const creditCheck = await checkCredits(authUser.userId);
  if (!creditCheck.allowed) {
    return NextResponse.json(
      { error: `Insufficient credits. ${creditCheck.remaining} remaining.` },
      { status: 402 }
    );
  }

  const imageData = await fetchAndCompressImage(imageUrl);
  if (!imageData) {
    return NextResponse.json({ error: "Failed to fetch image" }, { status: 500 });
  }

  const imageInputs: AIImageInput[] = [
    {
      mediaType: imageData.mediaType,
      base64Data: imageData.base64,
      slotName: "source",
      role: "source",
    },
  ];

  const aspectRatio = `${targetWidth}:${targetHeight}`;
  const prompt = `Adapt this design to a ${targetWidth}x${targetHeight} pixel format (${aspectRatio} aspect ratio) for ${targetName || "a different platform"}.

IMPORTANT: This is NOT a simple crop or stretch. Intelligently recompose the layout:
- Maintain all key visual elements and text
- Reflow the layout to fit the new aspect ratio naturally
- Keep the same style, colors, and brand identity
- Reposition elements for optimal visual balance in the new format
- Text should remain readable and well-placed
- The result should look like it was originally designed for this format

Output a ${targetWidth}x${targetHeight} pixel image.`;

  // Find a template for the generation record
  const resolvedTemplateId = templateId || (await db.template.findFirst({
    where: { category: "freestyle", isActive: true },
    select: { id: true },
  }))?.id;

  if (!resolvedTemplateId) {
    return NextResponse.json({ error: "No template found" }, { status: 500 });
  }

  const resizeBatchId = uuid();

  const generation = await db.generation.create({
    data: {
      userId: authUser.userId,
      projectId: projectId || null,
      templateId: resolvedTemplateId,
      prompt,
      promptDebug: {
        type: "resize",
        sourceImageUrl: imageUrl,
        targetWidth,
        targetHeight,
        targetName,
      },
      model: "gemini-3.1-flash-image",
      status: "generating",
      variationCount: 1,
      completedCount: 0,
      resizeBatchId,
    },
  });

  // Run in background
  (async () => {
    try {
      const response = await generateImage({ prompt, images: imageInputs });
      const base64 = extractBase64Image(response);

      if (!base64) {
        await db.generation.update({
          where: { id: generation.id },
          data: { status: "error", errorMessage: "No image returned" },
        });
        return;
      }

      const buffer = Buffer.from(base64, "base64");
      const s3Key = `generations/${authUser.userId}/${generation.id}/${uuid()}.png`;
      await uploadBuffer(s3Key, buffer, "image/png");
      const s3Url = getPublicUrl(s3Key);

      await db.generationImage.create({
        data: {
          generationId: generation.id,
          variationIdx: 0,
          s3Key,
          s3Url,
        },
      });

      await db.generation.update({
        where: { id: generation.id },
        data: { status: "completed", completedCount: 1 },
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      await db.generation.update({
        where: { id: generation.id },
        data: { status: "error", errorMessage: msg },
      });
    }
  })();

  return NextResponse.json({
    generationId: generation.id,
    resizeBatchId,
  });
}
