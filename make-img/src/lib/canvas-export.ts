import type Konva from "konva";

let stageGetter: (() => Konva.Stage | null) | null = null;

export function registerStageGetter(fn: (() => Konva.Stage | null) | null) {
  stageGetter = fn;
}

export function getCanvasDataUrl(pixelRatio: number = 1): string | null {
  if (!stageGetter) return null;
  const stage = stageGetter();
  if (!stage) return null;
  return stage.toDataURL({ pixelRatio });
}

export async function exportCanvasAsBlob(pixelRatio: number = 2): Promise<Blob | null> {
  if (!stageGetter) return null;
  const stage = stageGetter();
  if (!stage) return null;
  return new Promise((resolve) => {
    stage.toBlob({
      pixelRatio,
      callback: (blob: Blob | null) => resolve(blob),
    });
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadUrl(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
