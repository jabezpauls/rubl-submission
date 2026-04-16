import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { generateImage, extractText, AIImageInput } from "@/lib/ai-client";
import { fetchAndCompressImage } from "@/lib/image-utils";
import { capturePageScreenshots } from "@/lib/playwright-colors";

const AVAILABLE_FONTS = [
  "Inter", "Roboto", "Open Sans", "Montserrat", "Lato", "Poppins",
  "Playfair Display", "Merriweather", "Oswald", "Raleway",
  "Impact", "Arial Black", "Georgia", "Helvetica",
];

// ---------------------------------------------------------------------------
// Hex normalization
// ---------------------------------------------------------------------------

function normalizeHex(raw: string): string | null {
  const hex = raw.replace(/^#/, "").toLowerCase();
  if (hex.length === 3) return "#" + hex.split("").map((c) => c + c).join("");
  if (hex.length === 6) return "#" + hex;
  if (hex.length === 8) return "#" + hex.slice(0, 6);
  return null;
}

const NOISE_COLORS = new Set([
  "#000000", "#111111", "#222222", "#333333", "#444444",
  "#555555", "#666666", "#777777", "#888888", "#999999",
  "#aaaaaa", "#bbbbbb", "#cccccc", "#dddddd",
  "#eeeeee", "#f0f0f0", "#f5f5f5", "#fafafa",
  "#fefefe", "#fdfdfd", "#ffffff",
]);

// ---------------------------------------------------------------------------
// Meta signal extraction
// ---------------------------------------------------------------------------

interface MetaSignals {
  themeColors: string[];
  appleTouchIconUrl: string | null;
  ogImageUrl: string | null;
  faviconUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  title: string;
}

function extractMetaSignals(html: string, baseUrl: string): MetaSignals {
  const origin = new URL(baseUrl).origin;

  const resolve = (href: string | null | undefined): string | null => {
    if (!href) return null;
    try {
      return new URL(href, baseUrl).href;
    } catch {
      return null;
    }
  };

  const themeColors: string[] = [];
  const themeColorRegex =
    /<meta[^>]+(?:name=["'](?:theme-color|msapplication-TileColor)["'][^>]*content=["']([^"']+)["']|content=["']([^"']+)["'][^>]*name=["'](?:theme-color|msapplication-TileColor)["'])/gi;
  let m: RegExpExecArray | null;
  while ((m = themeColorRegex.exec(html)) !== null) {
    const val = m[1] || m[2];
    if (val) {
      const n = normalizeHex(val.trim());
      if (n && !NOISE_COLORS.has(n)) themeColors.push(n);
    }
  }

  const atiMatch = html.match(
    /<link[^>]+rel=["']apple-touch-icon[^"']*["'][^>]+href=["']([^"']+)["']/i
  ) || html.match(
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']apple-touch-icon[^"']*["']/i
  );
  const appleTouchIconUrl = resolve(atiMatch?.[1]);

  const ogImgMatch = html.match(
    /<meta[^>]+property=["']og:image["'][^>]*content=["']([^"']+)["']/i
  ) || html.match(
    /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:image["']/i
  );
  const ogImageUrl = resolve(ogImgMatch?.[1]);

  const faviconMatch = html.match(
    /<link[^>]+rel=["'](?:icon|shortcut icon)["'][^>]+href=["']([^"']+)["']/i
  ) || html.match(
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:icon|shortcut icon)["']/i
  );
  const faviconUrl = resolve(faviconMatch?.[1]) || `${origin}/favicon.ico`;

  const ogTitleMatch = html.match(
    /<meta[^>]+property=["']og:title["'][^>]*content=["']([^"']+)["']/i
  ) || html.match(
    /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:title["']/i
  );
  const ogTitle = ogTitleMatch?.[1]?.trim() || null;

  const ogDescMatch = html.match(
    /<meta[^>]+property=["']og:description["'][^>]*content=["']([^"']+)["']/i
  ) || html.match(
    /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:description["']/i
  );
  const ogDescription = ogDescMatch?.[1]?.trim() || null;

  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const title = titleMatch?.[1]?.trim() || new URL(baseUrl).hostname;

  return { themeColors, appleTouchIconUrl, ogImageUrl, faviconUrl, ogTitle, ogDescription, title };
}

// ---------------------------------------------------------------------------
// HTML fetching
// ---------------------------------------------------------------------------

async function fetchHtml(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; BrandKitBot/1.0)" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  }
}

// ---------------------------------------------------------------------------
// CSS collection (for font extraction only)
// ---------------------------------------------------------------------------

async function collectCss(html: string, baseUrl: string): Promise<string> {
  const blocks: string[] = [];

  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let sm: RegExpExecArray | null;
  while ((sm = styleRegex.exec(html)) !== null) {
    blocks.push(sm[1]);
  }

  const linkUrls: string[] = [];
  const linkRegex = /<link([^>]+)>/gi;
  while ((sm = linkRegex.exec(html)) !== null && linkUrls.length < 10) {
    const tag = sm[1];
    if (!tag.includes("stylesheet")) continue;
    const hrefMatch = tag.match(/href=["']([^"']+)["']/);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];
    if (href.includes("fonts.googleapis.com")) continue;
    try {
      linkUrls.push(new URL(href, baseUrl).href);
    } catch {
      // skip
    }
  }

  if (linkUrls.length > 0) {
    const results = await Promise.allSettled(
      linkUrls.map((url) =>
        fetch(url, { signal: AbortSignal.timeout(5_000) }).then((r) =>
          r.ok ? r.text() : ""
        )
      )
    );
    for (const r of results) {
      if (r.status === "fulfilled" && r.value) blocks.push(r.value);
    }
  }

  return blocks.join("\n");
}

// ---------------------------------------------------------------------------
// Font extraction
// ---------------------------------------------------------------------------

function extractFonts(html: string, allCss: string): string[] {
  const found = new Set<string>();

  const gfRegex = /fonts\.googleapis\.com\/css[^"'\s>]*[?&]family=([^&"'\s>]+)/gi;
  let m: RegExpExecArray | null;
  while ((m = gfRegex.exec(html)) !== null) {
    const families = decodeURIComponent(m[1]).split(/[|&]/);
    for (const fam of families) {
      const name = fam.split(":")[0].replace(/\+/g, " ").trim();
      if (name) found.add(name);
    }
  }

  const fontFaceRegex = /@font-face\s*\{[^}]*font-family\s*:\s*["']?([^;"'\n}]+)["']?/gi;
  while ((m = fontFaceRegex.exec(allCss)) !== null) {
    const name = m[1].trim();
    if (name && !name.toLowerCase().includes("icon") && name.length <= 50) {
      found.add(name);
    }
  }

  const ffRegex = /font-family\s*:\s*([^;{}\n]+)/gi;
  while ((m = ffRegex.exec(allCss)) !== null) {
    const raw = m[1].split(",")[0].replace(/['"]/g, "").trim();
    if (raw && !raw.includes("var(") && !raw.toLowerCase().includes("icon") && raw.length <= 50) {
      found.add(raw);
    }
  }

  return [...found].slice(0, 10);
}

// ---------------------------------------------------------------------------
// Brand image fetching (logo, favicon, og:image)
// ---------------------------------------------------------------------------

async function fetchBrandImages(
  meta: MetaSignals,
  logoUrl?: string
): Promise<AIImageInput[]> {
  const tasks: { url: string; slotName: string; role: string; maxDim: number }[] = [];

  if (logoUrl) {
    tasks.push({ url: logoUrl, slotName: "user-logo", role: "brand-asset", maxDim: 512 });
  }

  const iconUrl = meta.appleTouchIconUrl || meta.faviconUrl;
  if (iconUrl) {
    tasks.push({ url: iconUrl, slotName: "brand-icon", role: "brand-icon", maxDim: 512 });
  }

  if (meta.ogImageUrl) {
    tasks.push({ url: meta.ogImageUrl, slotName: "og-image", role: "brand-context", maxDim: 1024 });
  }

  if (tasks.length === 0) return [];

  const results = await Promise.allSettled(
    tasks.map(async (t) => {
      const data = await fetchAndCompressImage(t.url, t.maxDim, 80);
      if (!data) return null;
      return {
        mediaType: data.mediaType,
        base64Data: data.base64,
        slotName: t.slotName,
        role: t.role,
      } as AIImageInput;
    })
  );

  return results
    .filter(
      (r): r is PromiseFulfilledResult<AIImageInput> =>
        r.status === "fulfilled" && r.value !== null
    )
    .map((r) => r.value);
}

// ---------------------------------------------------------------------------
// AI prompt builder
// ---------------------------------------------------------------------------

function buildPrompt(
  websiteUrl: string,
  metaSignals: MetaSignals,
  fonts: string[],
  images: AIImageInput[],
  hasScreenshots: boolean
): string {
  const hostname = new URL(websiteUrl).hostname;
  const brandName = metaSignals.ogTitle || metaSignals.title || hostname;

  const metaColorList = metaSignals.themeColors.length > 0
    ? metaSignals.themeColors.join(", ")
    : "(none found)";

  return `You are a brand identity expert. Analyze the website screenshots provided and generate a complete brand kit.

WEBSITE URL: ${websiteUrl}
BRAND NAME CONTEXT: ${brandName}
${metaSignals.ogDescription ? `BRAND DESCRIPTION: ${metaSignals.ogDescription}` : ""}

IMAGES PROVIDED ABOVE:
${images.map((i) => `- ${i.slotName} (${i.role})`).join("\n")}
${hasScreenshots ? `- website-above-fold (screenshot of the website hero/above-the-fold area)
- website-full-page (screenshot of the entire website page)` : ""}

OFFICIAL BRAND COLORS (from HTML meta tags):
${metaColorList}

FONTS DETECTED IN CSS:
${fonts.length > 0 ? fonts.join(", ") : "(none detected)"}

INSTRUCTIONS:
- Look at the website screenshots carefully. Identify the ACTUAL brand colors visible on the page.
- Brand colors are: button colors, logo colors, accent/highlight colors, colored headings.
- Do NOT pick body text color (dark gray/black used for paragraphs) as a brand color.
- Do NOT pick white or near-white backgrounds as brand colors.
- Do NOT pick subtle gradient background tints as distinct brand colors — only pick colors that are visually prominent and intentional.
- If the brand is essentially monochromatic (one main color + neutrals), that's fine — use shades/tints of that color.
- primaryColor: the single most dominant brand color (buttons, logo, CTAs).
- secondaryColor: a supporting brand color. If the site only uses one color, pick a complementary shade or a warm/cool neutral that matches the site's feel.
- accentColor: a highlight or contrast color used sparingly.
- colorPalette: 3-5 colors that represent the brand's visual identity. Include the primary, secondary, and accent colors plus any other prominent brand colors from the screenshots.
- primaryFont/secondaryFont: choose ONLY from: ${AVAILABLE_FONTS.join(", ")}.
- voiceTone: 1-2 sentences describing the brand's communication style.
- brandKeywords: exactly 5 words that capture the brand's identity.
- name: the brand name from the website.

Return ONLY a valid JSON object. Start with { and end with }.
{"name":"...","primaryColor":"#RRGGBB","secondaryColor":"#RRGGBB","accentColor":"#RRGGBB","colorPalette":["#RRGGBB"],"primaryFont":"...","secondaryFont":"...","voiceTone":"...","brandKeywords":["..."]}`;
}

// ---------------------------------------------------------------------------
// Sanitization
// ---------------------------------------------------------------------------

interface RawBrandKit {
  name?: unknown;
  primaryColor?: unknown;
  secondaryColor?: unknown;
  accentColor?: unknown;
  colorPalette?: unknown;
  primaryFont?: unknown;
  secondaryFont?: unknown;
  voiceTone?: unknown;
  brandKeywords?: unknown;
}

function sanitize(raw: RawBrandKit) {
  const isHex6 = (v: unknown): v is string =>
    typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v);
  const isFont = (v: unknown): v is string =>
    typeof v === "string" && AVAILABLE_FONTS.includes(v);

  return {
    name:
      typeof raw.name === "string" && raw.name.trim()
        ? raw.name.trim().slice(0, 100)
        : "Generated Brand Kit",
    primaryColor: isHex6(raw.primaryColor) ? raw.primaryColor : null,
    secondaryColor: isHex6(raw.secondaryColor) ? raw.secondaryColor : null,
    accentColor: isHex6(raw.accentColor) ? raw.accentColor : null,
    colorPalette: Array.isArray(raw.colorPalette)
      ? raw.colorPalette.filter(isHex6).slice(0, 8)
      : [],
    primaryFont: isFont(raw.primaryFont) ? raw.primaryFont : null,
    secondaryFont: isFont(raw.secondaryFont) ? raw.secondaryFont : null,
    voiceTone:
      typeof raw.voiceTone === "string"
        ? raw.voiceTone.trim().slice(0, 500)
        : null,
    brandKeywords: Array.isArray(raw.brandKeywords)
      ? raw.brandKeywords
          .filter((k): k is string => typeof k === "string" && k.trim().length > 0)
          .map((k) => k.trim())
          .slice(0, 10)
      : [],
  };
}

// ---------------------------------------------------------------------------
// POST handler
// ---------------------------------------------------------------------------

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let websiteUrl: string;
  let logoUrl: string | undefined;

  try {
    const body = await req.json();
    websiteUrl = body.websiteUrl;
    logoUrl = body.logoUrl;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!websiteUrl || typeof websiteUrl !== "string") {
    return NextResponse.json({ error: "websiteUrl is required" }, { status: 400 });
  }
  if (!/^https?:\/\//i.test(websiteUrl)) {
    return NextResponse.json(
      { error: "websiteUrl must start with http:// or https://" },
      { status: 400 }
    );
  }
  try {
    new URL(websiteUrl);
  } catch {
    return NextResponse.json({ error: "Invalid websiteUrl" }, { status: 400 });
  }

  // 1. Fetch HTML (for meta signals and font extraction)
  const html = await fetchHtml(websiteUrl);
  if (!html) {
    console.warn("[brand-kit] Could not fetch HTML, proceeding with URL-only context");
  }

  // 2. Extract meta signals
  const metaSignals = extractMetaSignals(html, websiteUrl);

  // 3. Capture page screenshots + fetch CSS for fonts + fetch brand images — all in parallel
  const [screenshots, allCss, brandImages] = await Promise.all([
    capturePageScreenshots(websiteUrl, { timeout: 20_000 }),
    collectCss(html, websiteUrl),
    fetchBrandImages(metaSignals, logoUrl),
  ]);

  // 4. Extract fonts from CSS
  const fonts = extractFonts(html, allCss);

  // 5. Build image inputs for AI: brand images + screenshots
  const allImages: AIImageInput[] = [...brandImages];

  if (screenshots) {
    allImages.push({
      mediaType: "image/jpeg",
      base64Data: screenshots.aboveTheFold,
      slotName: "website-above-fold",
      role: "website-screenshot",
    });
    allImages.push({
      mediaType: "image/jpeg",
      base64Data: screenshots.fullPage,
      slotName: "website-full-page",
      role: "website-screenshot",
    });
  }

  console.log(
    `[brand-kit] Screenshots: ${screenshots ? "captured" : "failed"}, fonts: ${fonts.length}, brand images: ${brandImages.length}, total images: ${allImages.length}`
  );

  // 6. Build prompt and call AI
  const prompt = buildPrompt(websiteUrl, metaSignals, fonts, allImages, !!screenshots);

  let aiText: string | null = null;
  try {
    const response = await generateImage({
      prompt,
      images: allImages.length > 0 ? allImages : undefined,
      model: "gemini-2.5-flash",
    });
    aiText = extractText(response);
  } catch (err) {
    console.error("[brand-kit/generate] AI call failed:", err);
    return NextResponse.json(
      { error: "AI generation failed. Please try again." },
      { status: 500 }
    );
  }

  if (!aiText) {
    return NextResponse.json({ error: "AI returned no response" }, { status: 500 });
  }

  // 7. Parse JSON
  let parsed: RawBrandKit;
  try {
    const fenceMatch = aiText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    const jsonStr = fenceMatch
      ? fenceMatch[1]
      : aiText.slice(aiText.indexOf("{"), aiText.lastIndexOf("}") + 1);
    parsed = JSON.parse(jsonStr);
  } catch {
    console.error("[brand-kit/generate] Failed to parse AI JSON:", aiText.slice(0, 500));
    return NextResponse.json(
      { error: "Failed to parse AI response. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(sanitize(parsed));
}
