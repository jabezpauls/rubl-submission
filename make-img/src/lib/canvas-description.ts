import type { FreestyleOverlay } from "@/stores/editor-store";

function describePosition(
  pos: { x: number; y: number; width: number; height: number },
  canvasWidth: number,
  canvasHeight: number
): string {
  const centerX = pos.x + pos.width / 2;
  const centerY = pos.y + pos.height / 2;

  let hPos: string;
  if (centerX < canvasWidth * 0.33) hPos = "left";
  else if (centerX > canvasWidth * 0.67) hPos = "right";
  else hPos = "center";

  let vPos: string;
  if (centerY < canvasHeight * 0.33) vPos = "top";
  else if (centerY > canvasHeight * 0.67) vPos = "bottom";
  else vPos = "middle";

  if (vPos === "middle" && hPos === "center") return "center";
  if (vPos === "middle") return `${hPos} side`;
  if (hPos === "center") return `${vPos}-center`;
  return `${vPos}-${hPos}`;
}

function describeSize(
  pos: { width: number; height: number },
  canvasWidth: number,
  canvasHeight: number
): string {
  const ratio = (pos.width * pos.height) / (canvasWidth * canvasHeight);
  if (ratio > 0.3) return "large";
  if (ratio > 0.1) return "medium";
  return "small";
}

function describeColor(color: string | undefined): string {
  if (!color) return "";
  if (color.startsWith("rgba")) {
    const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) {
      const [, r, g, b] = match.map(Number);
      if (r === 0 && g === 0 && b === 0) return "black";
      if (r === 255 && g === 255 && b === 255) return "white";
    }
    return color;
  }
  return color;
}

export function buildCanvasDescription(
  overlays: FreestyleOverlay[],
  canvasWidth: number,
  canvasHeight: number
): string {
  const visible = overlays
    .filter((o) => o.visible)
    .sort((a, b) => a.zIndex - b.zIndex);

  if (visible.length === 0) {
    return `Empty ${canvasWidth}x${canvasHeight} canvas with no design elements.`;
  }

  const parts: string[] = [];
  parts.push(
    `Design layout on a ${canvasWidth}x${canvasHeight} canvas with ${visible.length} element(s):`
  );

  for (const overlay of visible) {
    const pos = describePosition(overlay.position, canvasWidth, canvasHeight);
    const size = describeSize(overlay.position, canvasWidth, canvasHeight);

    if (overlay.type === "text" && overlay.text) {
      const font = overlay.fontFamily || "sans-serif";
      const weight = overlay.fontWeight === "bold" ? "bold " : "";
      const style = overlay.fontStyle === "italic" ? "italic " : "";
      const color = describeColor(overlay.fill);
      const strokeInfo =
        overlay.stroke && overlay.strokeWidth && overlay.strokeWidth > 0
          ? ` with ${describeColor(overlay.stroke)} outline`
          : "";
      parts.push(
        `- ${size} ${weight}${style}text "${overlay.text}" in ${font} font, ${color}${strokeInfo}, at ${pos}`
      );
    } else if (overlay.type === "rect") {
      const color = describeColor(overlay.fill);
      const opacity =
        overlay.opacity < 1
          ? ` at ${Math.round(overlay.opacity * 100)}% opacity`
          : "";
      parts.push(`- ${size} ${color} rectangle${opacity} at ${pos}`);
    } else if (overlay.type === "circle") {
      const color = describeColor(overlay.fill);
      const opacity =
        overlay.opacity < 1
          ? ` at ${Math.round(overlay.opacity * 100)}% opacity`
          : "";
      const border =
        overlay.stroke && overlay.strokeWidth && overlay.strokeWidth > 0
          ? ` with ${describeColor(overlay.stroke)} border`
          : "";
      parts.push(`- ${size} ${color} circle${border}${opacity} at ${pos}`);
    } else if (overlay.type === "image") {
      const opacity =
        overlay.opacity < 1
          ? ` at ${Math.round(overlay.opacity * 100)}% opacity`
          : "";
      parts.push(`- ${size} imported image${opacity} at ${pos}`);
    }
  }

  return parts.join("\n");
}
