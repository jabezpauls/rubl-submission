export interface StylePresetItem {
  id: string;
  name: string;
  description: string;
  category: "clean" | "artistic" | "bold" | "retro" | "photo";
  promptModifier: string;
  thumbnail: string; // emoji as placeholder
}

export const STYLE_CATEGORIES = [
  { id: "clean" as const, label: "Clean & Modern" },
  { id: "bold" as const, label: "Bold & Expressive" },
  { id: "artistic" as const, label: "Artistic" },
  { id: "retro" as const, label: "Retro & Vintage" },
  { id: "photo" as const, label: "Photographic" },
];

export const STYLE_LIBRARY: StylePresetItem[] = [
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Clean lines, whitespace, simplicity",
    category: "clean",
    promptModifier: "minimalist design, clean lines, ample whitespace, simple geometry, modern aesthetic, less is more",
    thumbnail: "◻️",
  },
  {
    id: "corporate-clean",
    name: "Corporate Clean",
    description: "Professional business aesthetic",
    category: "clean",
    promptModifier: "professional corporate design, clean layout, business-grade quality, structured grid, sophisticated typography",
    thumbnail: "🏢",
  },
  {
    id: "flat-design",
    name: "Flat Design",
    description: "Flat colors, no gradients or shadows",
    category: "clean",
    promptModifier: "flat design, solid colors, no gradients, no shadows, clean vector style, geometric shapes",
    thumbnail: "🎨",
  },
  {
    id: "bold-typography",
    name: "Bold Typography",
    description: "Text-forward, impactful headlines",
    category: "bold",
    promptModifier: "bold typography-focused design, large impactful text, strong visual hierarchy, headline-driven layout, high contrast text",
    thumbnail: "🔤",
  },
  {
    id: "neon-glow",
    name: "Neon Glow",
    description: "Bright neon colors on dark backgrounds",
    category: "bold",
    promptModifier: "neon glow effect, bright neon colors, dark background, glowing edges, cyberpunk aesthetic, electric atmosphere",
    thumbnail: "💡",
  },
  {
    id: "pop-art",
    name: "Pop Art",
    description: "Andy Warhol-inspired bold colors",
    category: "bold",
    promptModifier: "pop art style, bold primary colors, halftone dots, comic book aesthetic, high contrast, Andy Warhol inspired",
    thumbnail: "🎭",
  },
  {
    id: "grunge",
    name: "Grunge",
    description: "Distressed textures, raw energy",
    category: "bold",
    promptModifier: "grunge aesthetic, distressed textures, rough edges, gritty atmosphere, worn paper effect, urban raw energy",
    thumbnail: "🎸",
  },
  {
    id: "watercolor",
    name: "Watercolor",
    description: "Soft watercolor painting style",
    category: "artistic",
    promptModifier: "watercolor painting style, soft washes of color, organic blending, delicate brushstrokes, artistic painted feel",
    thumbnail: "🖌️",
  },
  {
    id: "isometric-3d",
    name: "Isometric 3D",
    description: "Isometric perspective, 3D objects",
    category: "artistic",
    promptModifier: "isometric 3D illustration, 30-degree angle view, clean geometric shapes, toy-like proportions, colorful 3D objects",
    thumbnail: "📐",
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Magazine-quality layout",
    category: "artistic",
    promptModifier: "editorial design, magazine quality, sophisticated layout, refined typography, elegant spacing, high-end publication style",
    thumbnail: "📰",
  },
  {
    id: "pastel",
    name: "Pastel",
    description: "Soft pastel color palette",
    category: "artistic",
    promptModifier: "soft pastel color palette, gentle gradients, muted tones, dreamy atmosphere, light and airy feel",
    thumbnail: "🌸",
  },
  {
    id: "retro-80s",
    name: "Retro 80s",
    description: "Synthwave, retrowave aesthetic",
    category: "retro",
    promptModifier: "80s retro aesthetic, synthwave style, neon pink and purple, grid lines, sunset gradient, chrome text, retrowave",
    thumbnail: "🕹️",
  },
  {
    id: "vintage",
    name: "Vintage",
    description: "Aged paper, warm tones, classic",
    category: "retro",
    promptModifier: "vintage aesthetic, aged paper texture, warm sepia tones, classic typography, retro illustration style, nostalgic feel",
    thumbnail: "📷",
  },
  {
    id: "photorealistic",
    name: "Photorealistic",
    description: "Realistic photography look",
    category: "photo",
    promptModifier: "photorealistic, professional photography, natural lighting, DSLR quality, sharp focus, realistic textures",
    thumbnail: "📸",
  },
  {
    id: "cinematic",
    name: "Cinematic",
    description: "Movie-poster dramatic lighting",
    category: "photo",
    promptModifier: "cinematic composition, dramatic lighting, movie poster quality, anamorphic lens, depth of field, film grain",
    thumbnail: "🎬",
  },
];

export function getStyleById(id: string): StylePresetItem | undefined {
  return STYLE_LIBRARY.find((s) => s.id === id);
}
