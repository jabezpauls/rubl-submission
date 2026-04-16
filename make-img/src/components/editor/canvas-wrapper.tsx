"use client";

import dynamic from "next/dynamic";

const KonvaCanvas = dynamic(() => import("./konva-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-muted">
      <div className="text-sm text-muted-foreground">Loading canvas...</div>
    </div>
  ),
});

export function CanvasWrapper() {
  return <KonvaCanvas />;
}
