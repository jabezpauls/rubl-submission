import sharp from "sharp";

const DEFAULT_MAX_DIMENSION = 1536;
const DEFAULT_JPEG_QUALITY = 85;

function toInternalUrl(url: string): string {
  const publicUrl = process.env.S3_PUBLIC_URL;
  const internalUrl = process.env.S3_INTERNAL_URL;
  if (publicUrl && internalUrl && url.startsWith(publicUrl)) {
    return url.replace(publicUrl, internalUrl);
  }
  return url;
}

export async function fetchAndCompressImage(
  url: string,
  maxDimension = DEFAULT_MAX_DIMENSION,
  quality = DEFAULT_JPEG_QUALITY
): Promise<{ base64: string; mediaType: string } | null> {
  try {
    const fetchUrl = toInternalUrl(url);
    const response = await fetch(fetchUrl);
    if (!response.ok) {
      console.error(`Failed to fetch image: HTTP ${response.status} from ${url}`);
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    const originalSize = arrayBuffer.byteLength;
    console.log(`[ImageUtils] Original image: ${(originalSize / 1024).toFixed(0)}KB`);

    const compressed = await sharp(Buffer.from(arrayBuffer))
      .resize(maxDimension, maxDimension, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality })
      .toBuffer();

    const base64 = compressed.toString("base64");
    console.log(
      `[ImageUtils] Compressed: ${(compressed.length / 1024).toFixed(0)}KB (${((1 - compressed.length / originalSize) * 100).toFixed(0)}% reduction)`
    );

    return { base64, mediaType: "image/jpeg" };
  } catch (error) {
    console.error(
      `Failed to process image from ${url}:`,
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
