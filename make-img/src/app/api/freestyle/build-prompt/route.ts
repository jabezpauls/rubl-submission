import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { generateImage, extractText, AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { getFormatPreset } from "@/lib/format-presets";
import {
  buildFreestyleMetaPrompt,
  parsePromptResponse,
  type ReferenceImageInfo,
} from "@/lib/freestyle-prompt-builder";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { formatPresetId, description, referenceImageUrls, referenceImagesWithPurpose, styleId } = await req.json();

  if (!formatPresetId || !description) {
    return NextResponse.json(
      { error: "formatPresetId and description are required" },
      { status: 400 }
    );
  }

  const format = getFormatPreset(formatPresetId);
  if (!format) {
    return NextResponse.json({ error: "Invalid format preset" }, { status: 400 });
  }

  // Build image info with purposes (support both old and new format)
  const imageInfos: ReferenceImageInfo[] = [];
  if (referenceImagesWithPurpose && Array.isArray(referenceImagesWithPurpose)) {
    for (const img of referenceImagesWithPurpose) {
      imageInfos.push({ url: img.url, purpose: img.purpose || "other" });
    }
  } else if (referenceImageUrls && Array.isArray(referenceImageUrls)) {
    for (const url of referenceImageUrls) {
      imageInfos.push({ url, purpose: "other" });
    }
  }

  // Sort images by purpose: product first, then brand-asset, background, style, other
  // This matches the order described in the meta-prompt
  const purposeOrder = ["product", "brand-asset", "style", "background", "other"];
  imageInfos.sort((a, b) => purposeOrder.indexOf(a.purpose) - purposeOrder.indexOf(b.purpose));

  // Fetch and compress reference images at small size for speed
  const images: AIImageInput[] = [];

  for (let i = 0; i < imageInfos.length; i++) {
    const imageData = await fetchAndCompressImage(imageInfos[i].url, 512, 80);
    if (imageData) {
      images.push({
        mediaType: imageData.mediaType,
        base64Data: imageData.base64,
        slotName: `${imageInfos[i].purpose}-${i + 1}`,
        role: imageInfos[i].purpose,
      });
    }
  }

  // Build the meta-prompt with purpose-aware image descriptions
  const metaPrompt = buildFreestyleMetaPrompt(description, format, imageInfos, styleId);

  console.log(
    `[Freestyle] Building prompt for ${format.name} with ${images.length} reference images`
  );

  try {
    const response = await generateImage({
      prompt: metaPrompt,
      images: images.length > 0 ? images : undefined,
      model: "gemini-3.1-pro-high",
    });

    const text = extractText(response);
    if (!text) {
      return NextResponse.json(
        { error: "AI did not return a text response" },
        { status: 500 }
      );
    }

    const result = parsePromptResponse(text);

    return NextResponse.json(result);
  } catch (error) {
    console.error("[Freestyle] Prompt building failed:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to build prompt",
      },
      { status: 500 }
    );
  }
}
