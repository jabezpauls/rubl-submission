import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { getFormatPreset } from "@/lib/format-presets";
import { generateVariations } from "@/app/api/generations/route";
import { injectBrandKit } from "@/lib/brand-kit-injector";
import { checkCredits } from "@/lib/usage";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const {
    formatPresetId,
    prompt,
    referenceImageUrls,
    referenceImagesWithPurpose,
    variationCount = 1,
    model,
    projectName,
    description,
    stylePreset,
    promptMetadata,
  } = await req.json();

  if (!formatPresetId || !prompt) {
    return NextResponse.json(
      { error: "formatPresetId and prompt are required" },
      { status: 400 }
    );
  }

  const creditCheck = await checkCredits(authUser.userId, variationCount);
  if (!creditCheck.allowed) {
    return NextResponse.json(
      { error: `Insufficient credits. ${creditCheck.remaining} remaining.` },
      { status: 402 }
    );
  }

  const format = getFormatPreset(formatPresetId);
  if (!format) {
    return NextResponse.json({ error: "Invalid format preset" }, { status: 400 });
  }

  // Find the freestyle template
  const templateRecord = await db.template.findFirst({
    where: { slug: format.templateSlug },
  });

  if (!templateRecord) {
    return NextResponse.json(
      { error: `Freestyle template '${format.templateSlug}' not found. Run the seed script.` },
      { status: 404 }
    );
  }

  // Build image info with purposes (support both old and new format)
  interface ImageWithPurpose { url: string; purpose: string }
  const imageInfos: ImageWithPurpose[] = [];
  if (referenceImagesWithPurpose && Array.isArray(referenceImagesWithPurpose)) {
    for (const img of referenceImagesWithPurpose) {
      imageInfos.push({ url: img.url, purpose: img.purpose || "other" });
    }
  } else if (referenceImageUrls && Array.isArray(referenceImageUrls)) {
    for (const url of referenceImageUrls) {
      imageInfos.push({ url, purpose: "other" });
    }
  }

  // Sort: product and brand-asset first so they're prominent to the model
  const purposeOrder = ["product", "brand-asset", "background", "style", "other"];
  imageInfos.sort((a, b) => purposeOrder.indexOf(a.purpose) - purposeOrder.indexOf(b.purpose));

  // Create project
  const project = await db.project.create({
    data: {
      name: projectName || `${format.name} - Freestyle`,
      userId: authUser.userId,
      templateId: templateRecord.id,
      editorState: {
        freestyleDescription: description || "",
        freestylePromptMetadata: promptMetadata || null,
        referenceImageUrls: imageInfos.map((i) => i.url),
        referenceImagesWithPurpose: JSON.parse(JSON.stringify(imageInfos)),
      },
    },
  });

  // Fetch and compress reference images at full quality for generation
  const imageInputs: AIImageInput[] = [];

  for (let i = 0; i < imageInfos.length; i++) {
    const imageData = await fetchAndCompressImage(imageInfos[i].url);
    if (imageData) {
      imageInputs.push({
        mediaType: imageData.mediaType,
        base64Data: imageData.base64,
        slotName: `${imageInfos[i].purpose}-${i + 1}`,
        role: imageInfos[i].purpose,
      });
    }
  }

  // Build final prompt with asset incorporation instructions
  const hasProductOrBrand = imageInfos.some(
    (i) => i.purpose === "product" || i.purpose === "brand-asset"
  );

  const definition = templateRecord.definition as Record<string, unknown>;
  const promptRules = definition.promptRules as Record<string, string> | undefined;
  const qualityBoost = promptRules?.qualityBoost || "";

  let assetInstruction = "";
  if (hasProductOrBrand) {
    const productCount = imageInfos.filter((i) => i.purpose === "product").length;
    const brandCount = imageInfos.filter((i) => i.purpose === "brand-asset").length;
    const parts: string[] = [];
    if (productCount > 0) parts.push(`${productCount} product photo(s)`);
    if (brandCount > 0) parts.push(`${brandCount} brand asset(s)/logo(s)`);
    assetInstruction = `\n\nIMPORTANT: The reference images include ${parts.join(" and ")}. You MUST incorporate these EXACT images into the final design — use the actual product/logo as provided, do not recreate or reimagine them. Place them prominently in the composition as described in the prompt.`;
  }

  // Load user's default brand kit
  const brandKit = await db.brandKit.findFirst({
    where: { userId: authUser.userId, isDefault: true },
  });

  let finalPrompt = `${prompt}${assetInstruction}${qualityBoost ? `\n\n${qualityBoost}` : ""}`;
  if (brandKit) {
    finalPrompt = injectBrandKit(finalPrompt, brandKit);
  }

  // Create generation record
  const count = Math.min(variationCount, 4);
  const generation = await db.generation.create({
    data: {
      userId: authUser.userId,
      projectId: project.id,
      templateId: templateRecord.id,
      prompt: finalPrompt,
      promptDebug: {
        type: "freestyle",
        originalDescription: description || "",
        craftedPrompt: prompt,
        qualityBoost,
        referenceImageCount: imageInputs.length,
        promptMetadata: promptMetadata || null,
      },
      model: model || "gemini-3.1-flash-image",
      stylePreset: stylePreset || null,
      status: "generating",
      variationCount: count,
      completedCount: 0,
    },
  });

  console.log(
    `[Freestyle] Generating ${count} variation(s) for project ${project.id} with ${imageInputs.length} reference images`
  );

  // Run generation in background
  generateVariations(
    generation.id,
    finalPrompt,
    imageInputs,
    model || "gemini-3.1-flash-image",
    count,
    authUser.userId
  ).catch(console.error);

  return NextResponse.json({
    projectId: project.id,
    generationId: generation.id,
    prompt: finalPrompt,
  });
}
