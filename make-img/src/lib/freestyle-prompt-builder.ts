import type { FormatPreset } from "./format-presets";
import { getStyleById } from "./style-library";

export interface PromptBuildResult {
  prompt: string;
  styleNotes: string;
  colorPalette: string[];
  compositionNotes: string;
  suggestedTextAreas: Array<{
    position: string;
    purpose: string;
    suggestedStyle?: string;
  }>;
}

export type ImagePurpose = "product" | "style" | "brand-asset" | "background" | "other";

export interface ReferenceImageInfo {
  url: string;
  purpose: ImagePurpose;
}

export function buildFreestyleMetaPrompt(
  description: string,
  format: FormatPreset,
  images: ReferenceImageInfo[],
  styleId?: string | null
): string {
  const style = styleId ? getStyleById(styleId) : null;
  const styleInstruction = style
    ? `\n\nAPPLY THIS VISUAL STYLE: "${style.name}" — ${style.promptModifier}. The entire design should embody this style.`
    : "";
  let imageSection = "";

  if (images.length > 0) {
    const productImages = images.filter((i) => i.purpose === "product");
    const brandImages = images.filter((i) => i.purpose === "brand-asset");
    const styleImages = images.filter((i) => i.purpose === "style");
    const bgImages = images.filter((i) => i.purpose === "background");
    const otherImages = images.filter((i) => i.purpose === "other");

    imageSection = `\n${images.length} reference image(s) are provided. They are labeled by purpose:\n`;

    if (productImages.length > 0) {
      imageSection += `\n**PRODUCT IMAGES (${productImages.length})** — Image(s) ${productImages.map((_, i) => i + 1).join(", ")} in the input:
These are the ACTUAL product photos. The generated design MUST feature this exact product prominently — the same shape, color, form factor, and visual identity. Do NOT create a different or generic version of the product. Describe the product as it appears in the photo and place it as the hero element of the design.\n`;
    }

    if (brandImages.length > 0) {
      const offset = productImages.length;
      imageSection += `\n**BRAND ASSETS (${brandImages.length})** — Image(s) ${brandImages.map((_, i) => offset + i + 1).join(", ")} in the input:
These are logos, brand marks, or typography assets. The generated design MUST incorporate these exact brand elements — same logo, same brand colors, same visual identity. Include the logo placement and styling in the prompt.\n`;
    }

    if (styleImages.length > 0) {
      const offset = productImages.length + brandImages.length;
      imageSection += `\n**STYLE REFERENCES (${styleImages.length})** — Image(s) ${styleImages.map((_, i) => offset + i + 1).join(", ")} in the input:
Use these as style/mood/aesthetic inspiration. Match the color palette, visual style, composition approach, and overall feel — but don't copy the exact content.\n`;
    }

    if (bgImages.length > 0) {
      const offset = productImages.length + brandImages.length + styleImages.length;
      imageSection += `\n**BACKGROUND IMAGES (${bgImages.length})** — Image(s) ${bgImages.map((_, i) => offset + i + 1).join(", ")} in the input:
Use these as the background or scene for the design. The generated image should incorporate this exact background/scene.\n`;
    }

    if (otherImages.length > 0) {
      const offset = productImages.length + brandImages.length + styleImages.length + bgImages.length;
      imageSection += `\n**OTHER REFERENCE IMAGES (${otherImages.length})** — Image(s) ${otherImages.map((_, i) => offset + i + 1).join(", ")} in the input:
General reference images. Analyze and incorporate relevant elements into the design.\n`;
    }
  }

  const hasAssetImages = images.some((i) => i.purpose === "product" || i.purpose === "brand-asset" || i.purpose === "background");

  return `You are an expert visual designer and AI prompt engineer specializing in marketing posters, social media graphics, and commercial design.

The user wants to create a ${format.name} (${format.width}x${format.height} pixels, ${format.aspectLabel} aspect ratio).

USER'S DESCRIPTION:
${description}
${imageSection}
Based on the user's description${images.length > 0 ? " and reference images" : ""}${style ? ` with "${style.name}" style` : ""}, create an optimized image generation prompt${styleInstruction} that produces a **complete, ready-to-use design** — NOT just a background image. The prompt should:

1. Describe a COMPLETE poster/graphic design with ALL visual elements composed together
2. INCLUDE any text, headlines, taglines, CTAs, or labels that the design needs — specify the exact words, font style, placement, and visual treatment (e.g. "bold white text reading 'LAUNCH DAY' at the top center")
3. Describe the full layout: where the hero image sits, where text goes, where decorative elements are
4. Specify the visual style, lighting, mood, and atmosphere
5. Include specific color palette guidance${images.length > 0 ? " derived from reference images" : ""}
6. Describe composition suited for ${format.aspectLabel} aspect ratio
7. Include quality boosters (resolution, detail level, professional graphic design quality)
8. Think of it as a complete social media post or marketing material — text and graphics are part of the design, not overlaid later
${hasAssetImages ? `
CRITICAL — ASSET FIDELITY: The user has uploaded product photos, logos, or brand assets. The generated prompt MUST describe these assets EXACTLY as they appear in the uploaded images — same product appearance, same logo design, same colors and shapes. The AI image generator will receive these same images alongside the prompt, so reference them directly (e.g. "featuring the exact product shown in the reference image", "with the brand logo from the reference placed at..."). Do NOT describe a generic or reimagined version of the product/brand.
` : ""}
If the user's description mentions a product launch, announcement, promotion, etc., make sure the prompt includes appropriate headline text, product name, and any relevant call-to-action text as part of the generated image.

IMPORTANT: Respond with ONLY valid JSON, no markdown formatting or code blocks:
{
  "prompt": "The full, detailed image generation prompt that creates a COMPLETE design with text and graphics",
  "styleNotes": "Brief description of the visual style",
  "colorPalette": ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5"],
  "compositionNotes": "Brief composition and layout description",
  "suggestedTextAreas": [
    { "position": "top-center", "purpose": "headline", "suggestedStyle": "bold sans-serif, white" }
  ]
}`;
}

export function parsePromptResponse(text: string): PromptBuildResult {
  // Strip markdown code fences if present
  let cleaned = text.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
  }

  try {
    const parsed = JSON.parse(cleaned);
    return {
      prompt: parsed.prompt || "",
      styleNotes: parsed.styleNotes || parsed.style_notes || "",
      colorPalette: Array.isArray(parsed.colorPalette || parsed.color_palette)
        ? (parsed.colorPalette || parsed.color_palette)
        : [],
      compositionNotes: parsed.compositionNotes || parsed.composition_notes || "",
      suggestedTextAreas: Array.isArray(parsed.suggestedTextAreas || parsed.suggested_text_areas)
        ? (parsed.suggestedTextAreas || parsed.suggested_text_areas)
        : [],
    };
  } catch {
    // If JSON parsing fails, treat the entire text as the prompt
    return {
      prompt: text.trim(),
      styleNotes: "",
      colorPalette: [],
      compositionNotes: "",
      suggestedTextAreas: [],
    };
  }
}
