import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { generateImage, extractText } from "@/lib/ai-client";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { description, tone, platform } = await req.json();

  if (!description?.trim()) {
    return NextResponse.json({ error: "Description is required" }, { status: 400 });
  }

  const toneInstruction = tone ? `Tone: ${tone}.` : "Tone: professional and engaging.";
  const platformInstruction = platform ? `Platform: ${platform}.` : "";

  const prompt = `You are an expert marketing copywriter. Generate creative copy for a marketing visual based on this description:

"${description.trim()}"

${toneInstruction}
${platformInstruction}

Return ONLY valid JSON (no markdown, no code blocks):
{
  "headlines": ["headline1", "headline2", "headline3"],
  "caption": "A social media caption (2-3 sentences with emojis where appropriate)",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
  "ctas": ["CTA 1", "CTA 2", "CTA 3"]
}

Headlines should be punchy, 3-8 words each. CTAs should be action-oriented button text.`;

  try {
    const response = await generateImage({ prompt });
    const text = extractText(response);

    if (!text) {
      return NextResponse.json({ error: "No response from AI" }, { status: 500 });
    }

    let cleaned = text.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
    }

    const parsed = JSON.parse(cleaned);

    return NextResponse.json({
      headlines: parsed.headlines || [],
      caption: parsed.caption || "",
      hashtags: parsed.hashtags || [],
      ctas: parsed.ctas || [],
    });
  } catch (error) {
    console.error("[AI Copy] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate copy" },
      { status: 500 }
    );
  }
}
