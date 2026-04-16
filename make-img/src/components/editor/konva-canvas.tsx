"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Stage, Layer, Image as KonvaImage, Text as KonvaText, Rect, Circle as KonvaCircle, Transformer } from "react-konva";
import { useEditorStore, CanvasPosition, FreestyleOverlay } from "@/stores/editor-store";
import { registerStageGetter, exportCanvasAsBlob, downloadBlob } from "@/lib/canvas-export";
import Konva from "konva";

function useKonvaImage(url: string | undefined | null) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!url) {
      setImage(null);
      return;
    }
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => setImage(img);
    img.onerror = () => setImage(null);
    img.src = url;
  }, [url]);

  return image;
}

interface DraggableSlotProps {
  slotId: string;
  name: string;
  type: "image" | "text" | "style_ref";
  imageUrl?: string;
  text?: string;
  fontFamily?: string;
  color?: string;
  fontSize?: number;
  pos: CanvasPosition;
  isSelected: boolean;
  onSelect: () => void;
  onDragEnd: (pos: CanvasPosition) => void;
  onTransformEnd: (pos: CanvasPosition) => void;
  scale: number;
}

function DraggableSlot({
  slotId,
  name,
  type,
  imageUrl,
  text,
  fontFamily,
  color,
  fontSize,
  pos,
  isSelected,
  onSelect,
  onDragEnd,
  onTransformEnd,
  scale,
}: DraggableSlotProps) {
  const shapeRef = useRef<Konva.Node>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const image = useKonvaImage(imageUrl);

  useEffect(() => {
    if (isSelected && transformerRef.current && shapeRef.current) {
      transformerRef.current.nodes([shapeRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const handleDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      onDragEnd({
        x: e.target.x() / scale,
        y: e.target.y() / scale,
        width: pos.width,
        height: pos.height,
      });
    },
    [onDragEnd, pos.width, pos.height, scale]
  );

  const handleTransformEnd = useCallback(() => {
    const node = shapeRef.current;
    if (!node) return;
    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);
    onTransformEnd({
      x: node.x() / scale,
      y: node.y() / scale,
      width: (node.width() * scaleX) / scale,
      height: (node.height() * scaleY) / scale,
    });
  }, [onTransformEnd, scale]);

  const x = pos.x * scale;
  const y = pos.y * scale;
  const w = pos.width * scale;
  const h = pos.height * scale;

  if ((type === "image" || type === "style_ref") && image) {
    return (
      <>
        <KonvaImage
          ref={shapeRef as React.RefObject<Konva.Image>}
          image={image}
          x={x}
          y={y}
          width={w}
          height={h}
          draggable
          onClick={onSelect}
          onTap={onSelect}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            keepRatio
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20 || newBox.height < 20) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  if (type === "text") {
    return (
      <>
        <KonvaText
          ref={shapeRef as React.RefObject<Konva.Text>}
          x={x}
          y={y}
          width={w}
          height={h}
          text={text || name}
          fontFamily={fontFamily || "sans-serif"}
          fontSize={(fontSize || 24) * scale * 0.6}
          fill={text ? color || "#000" : "#ccc"}
          fontStyle="bold"
          align="center"
          verticalAlign="middle"
          draggable
          onClick={onSelect}
          onTap={onSelect}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            enabledAnchors={["middle-left", "middle-right"]}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  // Placeholder rect for unfilled image slots
  return (
    <>
      <Rect
        ref={shapeRef as React.RefObject<Konva.Rect>}
        x={x}
        y={y}
        width={w}
        height={h}
        stroke={isSelected ? "#3b82f6" : "#d1d5db"}
        strokeWidth={2}
        dash={[6, 3]}
        fill={isSelected ? "rgba(59,130,246,0.05)" : "rgba(0,0,0,0.02)"}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />
      <KonvaText
        x={x}
        y={y}
        width={w}
        height={h}
        text={name}
        fontSize={11 * scale}
        fill="#9ca3af"
        align="center"
        verticalAlign="middle"
        listening={false}
      />
      {isSelected && (
        <Transformer
          ref={transformerRef as React.RefObject<Konva.Transformer>}
          keepRatio
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 20 || newBox.height < 20) return oldBox;
            return newBox;
          }}
        />
      )}
    </>
  );
}

interface DraggableOverlayProps {
  overlay: FreestyleOverlay;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<FreestyleOverlay>) => void;
  scale: number;
}

function DraggableOverlay({ overlay, isSelected, onSelect, onUpdate, scale }: DraggableOverlayProps) {
  const shapeRef = useRef<Konva.Node>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const overlayImage = useKonvaImage(overlay.type === "image" ? overlay.imageUrl : null);

  useEffect(() => {
    if (isSelected && transformerRef.current && shapeRef.current) {
      transformerRef.current.nodes([shapeRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  if (!overlay.visible) return null;

  const x = overlay.position.x * scale;
  const y = overlay.position.y * scale;
  const w = overlay.position.width * scale;
  const h = overlay.position.height * scale;

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    onUpdate({
      position: {
        ...overlay.position,
        x: e.target.x() / scale,
        y: e.target.y() / scale,
      },
    });
  };

  const handleTransformEnd = () => {
    const node = shapeRef.current;
    if (!node) return;
    const sx = node.scaleX();
    const sy = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);
    onUpdate({
      position: {
        x: node.x() / scale,
        y: node.y() / scale,
        width: (node.width() * sx) / scale,
        height: (node.height() * sy) / scale,
      },
    });
  };

  const commonProps = {
    x,
    y,
    draggable: true,
    opacity: overlay.opacity,
    onClick: onSelect,
    onTap: onSelect,
    onDragEnd: handleDragEnd,
    onTransformEnd: handleTransformEnd,
  };

  if (overlay.type === "text") {
    return (
      <>
        <KonvaText
          ref={shapeRef as React.RefObject<Konva.Text>}
          {...commonProps}
          width={w}
          text={overlay.text || "Text"}
          fontFamily={overlay.fontFamily || "Impact"}
          fontSize={(overlay.fontSize || 48) * scale}
          fontStyle={`${overlay.fontWeight || "bold"} ${overlay.fontStyle || "normal"}`}
          fill={overlay.fill || "#ffffff"}
          stroke={overlay.strokeWidth ? overlay.stroke : undefined}
          strokeWidth={(overlay.strokeWidth || 0) * scale}
          align={overlay.textAlign || "center"}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            enabledAnchors={["middle-left", "middle-right"]}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  if (overlay.type === "rect") {
    return (
      <>
        <Rect
          ref={shapeRef as React.RefObject<Konva.Rect>}
          {...commonProps}
          width={w}
          height={h}
          fill={overlay.fill}
          stroke={overlay.strokeWidth ? overlay.stroke : undefined}
          strokeWidth={(overlay.strokeWidth || 0) * scale}
          cornerRadius={4 * scale}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            keepRatio={false}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 10 || newBox.height < 10) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  if (overlay.type === "circle") {
    const radius = Math.min(w, h) / 2;
    return (
      <>
        <KonvaCircle
          ref={shapeRef as React.RefObject<Konva.Circle>}
          x={x + w / 2}
          y={y + h / 2}
          radius={radius}
          draggable
          opacity={overlay.opacity}
          fill={overlay.fill}
          stroke={overlay.strokeWidth ? overlay.stroke : undefined}
          strokeWidth={(overlay.strokeWidth || 0) * scale}
          onClick={onSelect}
          onTap={onSelect}
          onDragEnd={(e) => {
            onUpdate({
              position: {
                ...overlay.position,
                x: (e.target.x() - radius) / scale,
                y: (e.target.y() - radius) / scale,
              },
            });
          }}
          onTransformEnd={() => {
            const node = shapeRef.current;
            if (!node) return;
            const sx = node.scaleX();
            node.scaleX(1);
            node.scaleY(1);
            const newRadius = (radius * sx) / scale;
            onUpdate({
              position: {
                x: (node.x() - newRadius * scale) / scale,
                y: (node.y() - newRadius * scale) / scale,
                width: newRadius * 2,
                height: newRadius * 2,
              },
            });
          }}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            keepRatio
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 10 || newBox.height < 10) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  if (overlay.type === "image" && overlayImage) {
    return (
      <>
        <KonvaImage
          ref={shapeRef as React.RefObject<Konva.Image>}
          {...commonProps}
          image={overlayImage}
          width={w}
          height={h}
        />
        {isSelected && (
          <Transformer
            ref={transformerRef as React.RefObject<Konva.Transformer>}
            keepRatio
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20 || newBox.height < 20) return oldBox;
              return newBox;
            }}
          />
        )}
      </>
    );
  }

  return null;
}

export default function KonvaCanvas() {
  const {
    template,
    slotAssignments,
    canvasScale,
    setCanvasScale,
    selectedSlotId,
    selectSlot,
    setSlotCanvasPosition,
    selectedGeneratedImageUrl,
    setSelectedGeneratedImageUrl,
    freestyleOverlays,
    selectedOverlayId,
    selectOverlay,
    updateOverlay,
  } = useEditorStore();

  const bgImage = useKonvaImage(selectedGeneratedImageUrl);
  const stageRef = useRef<Konva.Stage>(null);

  useEffect(() => {
    registerStageGetter(() => stageRef.current);
    return () => registerStageGetter(null);
  }, []);

  if (!template) return null;

  const canvasW = template.canvas.width;
  const canvasH = template.canvas.height;
  const w = canvasW * canvasScale;
  const h = canvasH * canvasScale;

  function getInitialPosition(slot: {
    position: { x: number; y: number; width: number; height: number };
  }): CanvasPosition {
    return {
      x: (slot.position.x / 100) * canvasW,
      y: (slot.position.y / 100) * canvasH,
      width: (slot.position.width / 100) * canvasW,
      height: (slot.position.height / 100) * canvasH,
    };
  }

  return (
    <div className="flex-1 flex flex-col bg-muted overflow-auto">
      <div className="flex items-center justify-between px-4 py-2 bg-background border-b">
        <span className="text-sm text-muted-foreground">
          Canvas: {canvasW} x {canvasH}
        </span>
        <div className="flex items-center gap-2">
          <button
            className="text-xs px-2 py-1 rounded hover:bg-muted text-muted-foreground"
            onClick={async () => {
              const blob = await exportCanvasAsBlob(2);
              if (blob) downloadBlob(blob, `canvas-export-${Date.now()}.png`);
            }}
          >
            Export Canvas
          </button>
          {selectedGeneratedImageUrl && (
            <button
              className="text-xs px-2 py-1 rounded hover:bg-muted text-muted-foreground"
              onClick={() => setSelectedGeneratedImageUrl(null)}
            >
              Clear Image
            </button>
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
        <div className="shadow-lg">
          <Stage
            ref={stageRef}
            width={w}
            height={h}
            style={{ background: "#fff", border: "1px solid #e5e7eb" }}
            onClick={(e) => {
              if (e.target === e.target.getStage()) {
                selectSlot(null);
                selectOverlay(null);
              }
            }}
          >
            {/* Layer 1: Generated image background */}
            <Layer>
              {bgImage && (
                <KonvaImage
                  image={bgImage}
                  x={0}
                  y={0}
                  width={w}
                  height={h}
                  listening={false}
                />
              )}
            </Layer>

            {/* Layer 2: Draggable slot elements */}
            <Layer>
              {template.slots
                .filter((s) => s.position.width > 0)
                .map((slot) => {
                  const assignment = slotAssignments[slot.id];
                  const pos = assignment?.canvasPosition || getInitialPosition(slot);

                  return (
                    <DraggableSlot
                      key={slot.id}
                      slotId={slot.id}
                      name={slot.name}
                      type={slot.type}
                      imageUrl={assignment?.imageUrl}
                      text={assignment?.text}
                      fontFamily={
                        assignment?.fontFamilyOverride ||
                        slot.textDefaults?.fontFamily
                      }
                      color={
                        assignment?.colorOverride ||
                        slot.textDefaults?.color
                      }
                      fontSize={slot.textDefaults?.fontSize}
                      pos={pos}
                      isSelected={selectedSlotId === slot.id}
                      onSelect={() => selectSlot(slot.id)}
                      onDragEnd={(newPos) => setSlotCanvasPosition(slot.id, newPos)}
                      onTransformEnd={(newPos) => setSlotCanvasPosition(slot.id, newPos)}
                      scale={canvasScale}
                    />
                  );
                })}
            </Layer>

            {/* Layer 3: Freestyle overlays */}
            {freestyleOverlays.length > 0 && (
              <Layer>
                {[...freestyleOverlays]
                  .sort((a, b) => a.zIndex - b.zIndex)
                  .map((overlay) => (
                    <DraggableOverlay
                      key={overlay.id}
                      overlay={overlay}
                      isSelected={selectedOverlayId === overlay.id}
                      onSelect={() => {
                        selectOverlay(overlay.id);
                        selectSlot(null);
                      }}
                      onUpdate={(updates) => updateOverlay(overlay.id, updates)}
                      scale={canvasScale}
                    />
                  ))}
              </Layer>
            )}
          </Stage>
        </div>
      </div>
    </div>
  );
}
