export interface BrandKitData {
  name: string;
  logoUrl?: string | null;
  primaryColor?: string | null;
  secondaryColor?: string | null;
  accentColor?: string | null;
  colorPalette?: string[];
  primaryFont?: string | null;
  secondaryFont?: string | null;
  voiceTone?: string | null;
  brandKeywords?: string[];
}

export function injectBrandKit(prompt: string, brandKit: BrandKitData): string {
  const constraints: string[] = [];

  const colors = [
    brandKit.primaryColor,
    brandKit.secondaryColor,
    brandKit.accentColor,
    ...(brandKit.colorPalette || []),
  ].filter(Boolean);

  if (colors.length > 0) {
    constraints.push(`BRAND COLORS: Use these colors as the primary palette: ${colors.join(", ")}`);
  }

  if (brandKit.primaryFont || brandKit.secondaryFont) {
    const fonts = [brandKit.primaryFont, brandKit.secondaryFont].filter(Boolean);
    constraints.push(`BRAND FONTS: Use ${fonts.join(" for headings and ")} for text elements`);
  }

  if (brandKit.voiceTone) {
    constraints.push(`BRAND VOICE: The design should convey a ${brandKit.voiceTone} tone`);
  }

  if (brandKit.brandKeywords && brandKit.brandKeywords.length > 0) {
    constraints.push(`BRAND IDENTITY: Key brand attributes — ${brandKit.brandKeywords.join(", ")}`);
  }

  if (brandKit.logoUrl) {
    constraints.push(`BRAND LOGO: Include the brand logo prominently in the design`);
  }

  if (constraints.length === 0) return prompt;

  return `${prompt}\n\n--- BRAND GUIDELINES ---\n${constraints.join("\n")}`;
}
