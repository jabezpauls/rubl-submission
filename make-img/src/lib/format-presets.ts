export interface FormatPreset {
  id: string;
  name: string;
  description: string;
  width: number;
  height: number;
  category: "social" | "marketing" | "print";
  icon: string;
  aspectLabel: string;
  templateSlug: string;
}

export const FORMAT_CATEGORIES = [
  { id: "social" as const, label: "Social Media" },
  { id: "marketing" as const, label: "Marketing" },
  { id: "print" as const, label: "Print" },
];

export const FORMAT_PRESETS: FormatPreset[] = [
  // Social Media
  {
    id: "ig-post",
    name: "Instagram Post",
    description: "Square format for feed posts",
    width: 1080,
    height: 1080,
    category: "social",
    icon: "square",
    aspectLabel: "1:1",
    templateSlug: "freestyle-ig-post-v1",
  },
  {
    id: "ig-story",
    name: "Instagram Story",
    description: "Vertical format for stories & reels",
    width: 1080,
    height: 1920,
    category: "social",
    icon: "smartphone",
    aspectLabel: "9:16",
    templateSlug: "freestyle-ig-story-v1",
  },
  {
    id: "fb-post",
    name: "Facebook Post",
    description: "Landscape for Facebook feed",
    width: 1200,
    height: 630,
    category: "social",
    icon: "monitor",
    aspectLabel: "1.91:1",
    templateSlug: "freestyle-fb-post-v1",
  },
  {
    id: "x-post",
    name: "X / Twitter Post",
    description: "Landscape for X feed",
    width: 1200,
    height: 675,
    category: "social",
    icon: "hash",
    aspectLabel: "16:9",
    templateSlug: "freestyle-x-post-v1",
  },
  {
    id: "linkedin-post",
    name: "LinkedIn Post",
    description: "Square format for LinkedIn feed",
    width: 1200,
    height: 1200,
    category: "social",
    icon: "briefcase",
    aspectLabel: "1:1",
    templateSlug: "freestyle-linkedin-post-v1",
  },
  {
    id: "linkedin-banner",
    name: "LinkedIn Banner",
    description: "Wide banner for LinkedIn profile",
    width: 1584,
    height: 396,
    category: "social",
    icon: "briefcase",
    aspectLabel: "4:1",
    templateSlug: "freestyle-linkedin-banner-v1",
  },
  {
    id: "pinterest-pin",
    name: "Pinterest Pin",
    description: "Tall vertical pin format",
    width: 1000,
    height: 1500,
    category: "social",
    icon: "pin",
    aspectLabel: "2:3",
    templateSlug: "freestyle-pinterest-pin-v1",
  },
  {
    id: "yt-thumbnail",
    name: "YouTube Thumbnail",
    description: "Standard YouTube video thumbnail",
    width: 1280,
    height: 720,
    category: "social",
    icon: "play",
    aspectLabel: "16:9",
    templateSlug: "freestyle-yt-thumbnail-v1",
  },
  // Marketing
  {
    id: "marketing-poster",
    name: "Marketing Poster",
    description: "Vertical poster for campaigns",
    width: 1200,
    height: 1600,
    category: "marketing",
    icon: "file-text",
    aspectLabel: "3:4",
    templateSlug: "freestyle-marketing-poster-v1",
  },
  {
    id: "email-header",
    name: "Email Header",
    description: "Wide banner for email campaigns",
    width: 600,
    height: 200,
    category: "marketing",
    icon: "mail",
    aspectLabel: "3:1",
    templateSlug: "freestyle-email-header-v1",
  },
  // Print
  {
    id: "a4-print",
    name: "A4 Print",
    description: "Standard A4 paper size at 150 DPI",
    width: 1240,
    height: 1754,
    category: "print",
    icon: "printer",
    aspectLabel: "1:1.41",
    templateSlug: "freestyle-a4-print-v1",
  },
];

export function getFormatPreset(id: string): FormatPreset | undefined {
  return FORMAT_PRESETS.find((p) => p.id === id);
}

export function getPresetsByCategory(category: FormatPreset["category"]): FormatPreset[] {
  return FORMAT_PRESETS.filter((p) => p.category === category);
}
