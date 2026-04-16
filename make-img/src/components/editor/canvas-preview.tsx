"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";

export function CanvasPreview() {
  const {
    template,
    slotAssignments,
    regions,
    canvasScale,
    setCanvasScale,
    selectedSlotId,
    selectSlot,
    selectedGeneratedImageUrl,
    setSelectedGeneratedImageUrl,
  } = useEditorStore();

  if (!template) return null;

  const w = template.canvas.width * canvasScale;
  const h = template.canvas.height * canvasScale;

  return (
    <div className="flex-1 flex flex-col bg-muted overflow-auto">
      <div className="flex items-center justify-between px-4 py-2 bg-background border-b">
        <span className="text-sm text-muted-foreground">
          Canvas: {template.canvas.width} x {template.canvas.height}
        </span>
        <div className="flex items-center gap-2">
          {selectedGeneratedImageUrl && (
            <Button
              size="sm"
              variant="ghost"
              className="text-xs h-6 px-2"
              onClick={() => setSelectedGeneratedImageUrl(null)}
            >
              Clear Image
            </Button>
          )}
          <button
            className="text-xs px-2 py-1 rounded hover:bg-muted"
            onClick={() => setCanvasScale(Math.max(0.2, canvasScale - 0.1))}
          >
            -
          </button>
          <span className="text-xs w-12 text-center">
            {Math.round(canvasScale * 100)}%
          </span>
          <button
            className="text-xs px-2 py-1 rounded hover:bg-muted"
            onClick={() => setCanvasScale(Math.min(1, canvasScale + 0.1))}
          >
            +
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div
          className="relative bg-background shadow-lg border overflow-hidden"
          style={{ width: w, height: h }}
        >
          {/* Generated image background */}
          {selectedGeneratedImageUrl && (
            <img
              src={selectedGeneratedImageUrl}
              alt="Generated"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Render slot placeholders */}
          {template.slots
            .filter((s) => s.position.width > 0)
            .map((slot) => {
              const assignment = slotAssignments[slot.id];
              const isSelected = selectedSlotId === slot.id;
              const slotRegions = regions.filter((r) => r.slotId === slot.id);
              const hasGeneratedBg = !!selectedGeneratedImageUrl;

              return (
                <div
                  key={slot.id}
                  className={`absolute border-2 border-dashed transition-colors cursor-pointer ${
                    isSelected
                      ? "border-blue-500 bg-primary/10/30"
                      : hasGeneratedBg
                      ? "border-white/40 hover:border-white/60"
                      : "border-border hover:border-muted-foreground"
                  }`}
                  style={{
                    left: `${slot.position.x}%`,
                    top: `${slot.position.y}%`,
                    width: `${slot.position.width}%`,
                    height: `${slot.position.height}%`,
                  }}
                  onClick={() => selectSlot(slot.id)}
                >
                  {/* Image slots: show image or placeholder */}
                  {(slot.type === "image" || slot.type === "style_ref") && !hasGeneratedBg && (
                    <>
                      {assignment?.imageUrl ? (
                        <img
                          src={assignment.imageUrl}
                          alt={slot.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs text-muted-foreground text-center px-1">
                            {slot.name}
                          </span>
                        </div>
                      )}
                    </>
                  )}

                  {/* Text slots: show text with font/color overrides */}
                  {slot.type === "text" && !hasGeneratedBg && (
                    <div className="w-full h-full flex items-center justify-center overflow-hidden p-1">
                      <span
                        className="text-center leading-tight"
                        style={{
                          fontSize: `${(slot.textDefaults?.fontSize || 24) * canvasScale * 0.5}px`,
                          fontFamily: assignment?.fontFamilyOverride || slot.textDefaults?.fontFamily || "sans-serif",
                          color: assignment?.text
                            ? assignment?.colorOverride || slot.textDefaults?.color || "#000"
                            : "#ccc",
                          fontWeight: "bold",
                        }}
                      >
                        {assignment?.text || slot.textDefaults?.placeholder || slot.name}
                      </span>
                    </div>
                  )}

                  {/* Region markers */}
                  {slotRegions.map((region) => (
                    <div
                      key={region.id}
                      className="absolute border-2 border-green-500 bg-green-200/20"
                      style={{
                        left: `${region.bounds.x}%`,
                        top: `${region.bounds.y}%`,
                        width: `${region.bounds.width}%`,
                        height: `${region.bounds.height}%`,
                      }}
                    >
                      <span className="absolute -top-4 left-0 text-[9px] bg-green-500 text-white px-1 rounded">
                        {region.label}
                      </span>
                    </div>
                  ))}

                  {/* Slot label */}
                  {!hasGeneratedBg && (
                    <div className="absolute -top-5 left-0">
                      <span className="text-[9px] bg-foreground/80 text-white px-1 rounded">
                        {slot.name}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
