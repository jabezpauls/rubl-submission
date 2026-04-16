"use client";

import { useEditorStore, FreestyleOverlay, CanvasPosition } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Type,
  Square,
  Circle,
  ImagePlus,
  ChevronUp,
  ChevronDown,
  Copy,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";
import { useUpload } from "@/hooks/use-upload";
import { useRef } from "react";

const FONT_OPTIONS = [
  "Impact",
  "Arial Black",
  "Helvetica Neue",
  "Georgia",
  "Montserrat",
  "Oswald",
  "Playfair Display",
  "Bebas Neue",
  "Roboto Condensed",
  "Futura",
];

function AddToolbar() {
  const { template, projectId, addOverlay } = useEditorStore();
  const { upload, uploading } = useUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!template) return null;

  const cw = template.canvas.width;
  const ch = template.canvas.height;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const result = await upload(file, projectId || undefined, undefined, "freestyle-overlay");
      const size = Math.min(cw, ch) * 0.4;
      addOverlay({
        type: "image",
        imageUrl: result.s3Url,
        uploadId: result.uploadId,
        opacity: 1,
        position: { x: (cw - size) / 2, y: (ch - size) / 2, width: size, height: size },
        visible: true,
      });
    } catch (err) {
      console.error("Image upload failed:", err);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const addText = () => {
    addOverlay({
      type: "text",
      text: "Your Text",
      fontFamily: "Impact",
      fontSize: 48,
      fontWeight: "bold",
      fontStyle: "normal",
      textAlign: "center",
      fill: "#ffffff",
      stroke: "#000000",
      strokeWidth: 0,
      opacity: 1,
      position: { x: cw * 0.1, y: ch * 0.1, width: cw * 0.8, height: 80 },
      visible: true,
    });
  };

  const addRect = () => {
    addOverlay({
      type: "rect",
      fill: "rgba(0,0,0,0.5)",
      stroke: undefined,
      strokeWidth: 0,
      opacity: 1,
      position: { x: cw * 0.15, y: ch * 0.4, width: cw * 0.7, height: ch * 0.2 },
      visible: true,
    });
  };

  const addCircle = () => {
    const size = Math.min(cw, ch) * 0.2;
    addOverlay({
      type: "circle",
      fill: "rgba(255,255,255,0.3)",
      stroke: "#ffffff",
      strokeWidth: 2,
      opacity: 1,
      position: { x: cw * 0.5 - size / 2, y: ch * 0.5 - size / 2, width: size, height: size },
      visible: true,
    });
  };

  return (
    <div className="p-3 border-b space-y-2">
      <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Add Element</p>
      <div className="flex gap-1.5">
        <Button size="sm" variant="outline" className="flex-1 gap-1.5 text-xs h-8" onClick={addText}>
          <Type className="size-3.5" />
          Text
        </Button>
        <Button size="sm" variant="outline" className="flex-1 gap-1.5 text-xs h-8" onClick={addRect}>
          <Square className="size-3.5" />
          Rect
        </Button>
        <Button size="sm" variant="outline" className="flex-1 gap-1.5 text-xs h-8" onClick={addCircle}>
          <Circle className="size-3.5" />
          Circle
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1 gap-1.5 text-xs h-8"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          <ImagePlus className="size-3.5" />
          {uploading ? "..." : "Image"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />
      </div>
    </div>
  );
}

function LayerItem({ overlay }: { overlay: FreestyleOverlay }) {
  const {
    selectedOverlayId,
    selectOverlay,
    updateOverlay,
    removeOverlay,
    reorderOverlay,
    duplicateOverlay,
  } = useEditorStore();

  const isSelected = selectedOverlayId === overlay.id;
  const label =
    overlay.type === "text"
      ? overlay.text?.slice(0, 20) || "Text"
      : overlay.type === "rect"
        ? "Rectangle"
        : overlay.type === "circle"
          ? "Circle"
          : "Image";

  const Icon = overlay.type === "text" ? Type : overlay.type === "rect" ? Square : overlay.type === "circle" ? Circle : ImagePlus;

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors ${
        isSelected ? "bg-primary/10 border-l-2 border-l-primary" : "hover:bg-muted border-l-2 border-l-transparent"
      }`}
      onClick={() => selectOverlay(overlay.id)}
    >
      <Icon className="size-3.5 text-muted-foreground shrink-0" />
      <span className="text-xs truncate flex-1">{label}</span>
      <div className="flex items-center gap-0.5">
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); updateOverlay(overlay.id, { visible: !overlay.visible }); }}
        >
          {overlay.visible ? (
            <Eye className="size-3 text-muted-foreground" />
          ) : (
            <EyeOff className="size-3 text-muted-foreground/50" />
          )}
        </button>
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); reorderOverlay(overlay.id, "up"); }}
        >
          <ChevronUp className="size-3 text-muted-foreground" />
        </button>
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); reorderOverlay(overlay.id, "down"); }}
        >
          <ChevronDown className="size-3 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}

function OverlayProperties() {
  const { freestyleOverlays, selectedOverlayId, updateOverlay, removeOverlay, duplicateOverlay } =
    useEditorStore();

  const overlay = freestyleOverlays.find((o) => o.id === selectedOverlayId);
  if (!overlay) {
    return (
      <div className="p-4 text-xs text-muted-foreground text-center">
        Select an element to edit its properties
      </div>
    );
  }

  const update = (updates: Partial<FreestyleOverlay>) => updateOverlay(overlay.id, updates);

  return (
    <div className="p-3 space-y-4">
      {/* Text-specific controls */}
      {overlay.type === "text" && (
        <>
          <div>
            <Label className="text-[10px] text-muted-foreground">Text Content</Label>
            <Input
              className="mt-1 text-xs h-8"
              value={overlay.text || ""}
              onChange={(e) => update({ text: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-[10px] text-muted-foreground">Font</Label>
              <Select
                value={overlay.fontFamily || "Impact"}
                onValueChange={(v) => update({ fontFamily: v })}
              >
                <SelectTrigger className="h-7 text-[10px] mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font} value={font}>
                      <span style={{ fontFamily: font }}>{font}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[10px] text-muted-foreground">Size</Label>
              <Input
                className="mt-1 text-xs h-7"
                type="number"
                min={8}
                max={200}
                value={overlay.fontSize || 48}
                onChange={(e) => update({ fontSize: Number(e.target.value) })}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label className="text-[10px] text-muted-foreground">Weight</Label>
              <Select
                value={overlay.fontWeight || "bold"}
                onValueChange={(v) => update({ fontWeight: v })}
              >
                <SelectTrigger className="h-7 text-[10px] mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Regular</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[10px] text-muted-foreground">Style</Label>
              <Select
                value={overlay.fontStyle || "normal"}
                onValueChange={(v) => update({ fontStyle: v })}
              >
                <SelectTrigger className="h-7 text-[10px] mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="italic">Italic</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[10px] text-muted-foreground">Align</Label>
              <Select
                value={overlay.textAlign || "center"}
                onValueChange={(v) => update({ textAlign: v as "left" | "center" | "right" })}
              >
                <SelectTrigger className="h-7 text-[10px] mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </>
      )}

      {/* Image preview */}
      {overlay.type === "image" && overlay.imageUrl && (
        <div>
          <Label className="text-[10px] text-muted-foreground">Preview</Label>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={overlay.imageUrl}
            alt="Layer preview"
            className="mt-1 w-full h-auto rounded border"
          />
        </div>
      )}

      {/* Color controls */}
      {overlay.type !== "image" && <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-[10px] text-muted-foreground">
            {overlay.type === "text" ? "Color" : "Fill"}
          </Label>
          <div className="flex gap-1 mt-1">
            <input
              type="color"
              className="w-7 h-7 rounded border cursor-pointer"
              value={overlay.fill || "#ffffff"}
              onChange={(e) => update({ fill: e.target.value })}
            />
            <Input
              className="text-[10px] h-7 flex-1"
              value={overlay.fill || ""}
              onChange={(e) => update({ fill: e.target.value })}
            />
          </div>
        </div>
        {overlay.type === "text" ? (
          <div>
            <Label className="text-[10px] text-muted-foreground">Stroke</Label>
            <div className="flex gap-1 mt-1">
              <input
                type="color"
                className="w-7 h-7 rounded border cursor-pointer"
                value={overlay.stroke || "#000000"}
                onChange={(e) => update({ stroke: e.target.value })}
              />
              <Input
                className="text-[10px] h-7 w-12"
                type="number"
                min={0}
                max={10}
                value={overlay.strokeWidth || 0}
                onChange={(e) => update({ strokeWidth: Number(e.target.value) })}
              />
            </div>
          </div>
        ) : (
          <div>
            <Label className="text-[10px] text-muted-foreground">Border</Label>
            <div className="flex gap-1 mt-1">
              <input
                type="color"
                className="w-7 h-7 rounded border cursor-pointer"
                value={overlay.stroke || "#000000"}
                onChange={(e) => update({ stroke: e.target.value })}
              />
              <Input
                className="text-[10px] h-7 w-12"
                type="number"
                min={0}
                max={20}
                value={overlay.strokeWidth || 0}
                onChange={(e) => update({ strokeWidth: Number(e.target.value) })}
              />
            </div>
          </div>
        )}
      </div>}

      {/* Opacity */}
      <div>
        <div className="flex items-center justify-between">
          <Label className="text-[10px] text-muted-foreground">Opacity</Label>
          <span className="text-[10px] text-muted-foreground">{Math.round(overlay.opacity * 100)}%</span>
        </div>
        <Slider
          className="mt-1"
          min={0}
          max={1}
          step={0.05}
          value={[overlay.opacity]}
          onValueChange={([v]) => update({ opacity: v })}
        />
      </div>

      {/* Actions */}
      <div className="flex gap-1.5 pt-2 border-t">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 gap-1 text-xs h-7"
          onClick={() => duplicateOverlay(overlay.id)}
        >
          <Copy className="size-3" />
          Duplicate
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="gap-1 text-xs h-7 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => removeOverlay(overlay.id)}
        >
          <Trash2 className="size-3" />
          Delete
        </Button>
      </div>
    </div>
  );
}

export function FreestylePanel() {
  const { template, freestyleOverlays } = useEditorStore();

  if (!template) return null;

  const sorted = [...freestyleOverlays].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <aside className="w-72 border-r bg-background flex flex-col">
      <div className="p-3 border-b">
        <h2 className="font-semibold text-sm">{template.name}</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {template.canvas.width} x {template.canvas.height}
        </p>
      </div>

      <AddToolbar />

      {/* Layers list */}
      <div className="border-b">
        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider px-3 pt-2 pb-1">
          Layers ({sorted.length})
        </p>
        {sorted.length === 0 ? (
          <p className="text-xs text-muted-foreground px-3 pb-3">
            Add text or shapes to get started
          </p>
        ) : (
          <div className="max-h-40 overflow-y-auto">
            {sorted.map((o) => (
              <LayerItem key={o.id} overlay={o} />
            ))}
          </div>
        )}
      </div>

      {/* Properties */}
      <ScrollArea className="flex-1">
        <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider px-3 pt-2 pb-1">
          Properties
        </p>
        <OverlayProperties />
      </ScrollArea>
    </aside>
  );
}
