import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateImage, extractBase64Image, AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { uploadBuffer, getPublicUrl } from "@/lib/s3";
import { v4 as uuid } from "uuid";
import { checkCredits, deductCredits } from "@/lib/usage";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { imageUrl, action, replacementPrompt, replacementColor } = await req.json();

  if (!imageUrl || !action) {
    return NextResponse.json(
      { error: "imageUrl and action are required" },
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

  let prompt: string;

  switch (action) {
    case "remove":
      prompt =
        "Remove the background from this image completely. Make the background transparent/white. Keep the main subject(s) perfectly intact with clean, precise edges. Output only the subject on a clean white background.";
      break;
    case "replace":
      prompt = replacementPrompt
        ? `Replace the background of this image with: ${replacementPrompt}. Keep the main subject(s) perfectly intact with clean edges. Seamlessly blend the subject into the new background.`
        : `Replace the background of this image with a solid ${replacementColor || "#ffffff"} color. Keep the main subject(s) perfectly intact with clean edges.`;
      break;
    case "blur":
      prompt =
        "Apply a strong, professional gaussian blur to the background of this image while keeping the main subject(s) in perfect focus. Create a depth-of-field / bokeh effect. The subject should remain completely sharp.";
      break;
    default:
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  try {
    const response = await generateImage({ prompt, images: imageInputs });
    const base64 = extractBase64Image(response);

    if (!base64) {
      return NextResponse.json({ error: "No image returned" }, { status: 500 });
    }

    const buffer = Buffer.from(base64, "base64");
    const s3Key = `edits/${authUser.userId}/${uuid()}.png`;
    await uploadBuffer(s3Key, buffer, "image/png");
    const s3Url = getPublicUrl(s3Key);

    await deductCredits(authUser.userId, "background_edit");
    return NextResponse.json({ imageUrl: s3Url, s3Key });
  } catch (error) {
    console.error("[BG Edit] Error:", error);
    return NextResponse.json(
      { error: "Background edit failed" },
      { status: 500 }
    );
  }
}
