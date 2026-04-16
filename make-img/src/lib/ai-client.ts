const AI_API_BASE = process.env.AI_API_BASE_URL!;
const AI_API_KEY = process.env.AI_API_KEY!;

export interface AIImageInput {
  mediaType: string;
  base64Data: string;
  slotName: string;
  role: string;
}

export interface AIGenerationRequest {
  prompt: string;
  images?: AIImageInput[];
  model?: "gemini-3.1-flash-image" | "gemini-3.1-pro-high" | "gemini-2.5-flash" | "gemini-2.5-pro" | "gemini-3-flash";
}

export interface AIImageContent {
  type: "image";
  source: {
    type: "base64";
    media_type: string;
    data: string;
  };
}

export interface AITextContent {
  type: "text";
  text: string;
}

type MessageContent = AIImageContent | AITextContent | { type: string; [key: string]: unknown };

export interface AIResponse {
  id: string;
  content: MessageContent[];
}

async function callAI(bodyJson: string, signal: AbortSignal): Promise<AIResponse> {
  const response = await fetch(AI_API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": AI_API_KEY,
      "Connection": "keep-alive",
    },
    body: bodyJson,
    signal,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`AI API error ${response.status}: ${errorText}`);
  }

  return response.json();
}

export async function generateImage(
  request: AIGenerationRequest
): Promise<AIResponse> {
  const model = request.model || process.env.AI_API_DEFAULT_MODEL || "gemini-3.1-flash-image";

  // Build message content: images first, then text prompt
  const content: (AIImageContent | AITextContent)[] = [];

  if (request.images && request.images.length > 0) {
    for (const img of request.images) {
      content.push({
        type: "image",
        source: {
          type: "base64",
          media_type: img.mediaType,
          data: img.base64Data,
        },
      });
    }
  }

  content.push({
    type: "text",
    text: request.prompt,
  });

  const bodyJson = JSON.stringify({
    model,
    max_tokens: 8192,
    messages: [{ role: "user", content }],
  });

  console.log(`[AI] Calling ${AI_API_BASE} with model=${model}, images=${request.images?.length || 0}, bodySize=${(bodyJson.length / 1024 / 1024).toFixed(2)}MB`);

  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 300_000); // 5 minute timeout

    try {
      const data = await callAI(bodyJson, controller.signal);
      console.log(`[AI] Response received, content types: ${data.content?.map((c: { type: string }) => c.type).join(", ")}`);
      return data;
    } catch (error) {
      const isTimeout =
        error instanceof Error &&
        (error.message.includes("ETIMEDOUT") ||
          error.message === "fetch failed" ||
          error.message.includes("abort") ||
          (error.cause &&
            typeof error.cause === "object" &&
            "code" in error.cause &&
            (error.cause as { code: string }).code === "ETIMEDOUT"));

      if (isTimeout && attempt < maxRetries) {
        const delay = attempt * 2000;
        console.warn(`[AI] Attempt ${attempt}/${maxRetries} timed out, retrying in ${delay}ms...`);
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }

      if (error instanceof Error) {
        console.error(`[AI] Error (attempt ${attempt}/${maxRetries}): ${error.message}`);
        if (error.cause) console.error(`[AI] Cause:`, error.cause);
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw new Error("All retry attempts exhausted");
}

export function extractImages(response: AIResponse): AIImageContent[] {
  return response.content.filter(
    (item): item is AIImageContent => item.type === "image"
  );
}

export function extractBase64Image(response: AIResponse): string | null {
  const images = extractImages(response);
  if (images.length === 0) return null;
  return images[0].source.data;
}

export function extractText(response: AIResponse): string | null {
  const textItem = response.content.find(
    (item): item is AITextContent => item.type === "text"
  );
  return textItem?.text ?? null;
}
