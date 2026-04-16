"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";

interface SlotDef {
  id: string;
  name: string;
  type: "image" | "text";
  role: string;
  required: boolean;
  position: { x: number; y: number; width: number; height: number };
}

const CANVAS_SIZES = [
  { label: "Instagram Post (1080x1080)", w: 1080, h: 1080 },
  { label: "Instagram Story (1080x1920)", w: 1080, h: 1920 },
  { label: "Facebook Post (1200x630)", w: 1200, h: 630 },
  { label: "YouTube Thumbnail (1280x720)", w: 1280, h: 720 },
  { label: "Marketing Poster (1200x1600)", w: 1200, h: 1600 },
  { label: "Custom", w: 0, h: 0 },
];

let slotCounter = 0;

export default function TemplateBuilderPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [canvasWidth, setCanvasWidth] = useState(1080);
  const [canvasHeight, setCanvasHeight] = useState(1080);
  const [slots, setSlots] = useState<SlotDef[]>([]);
  const [promptSkeleton, setPromptSkeleton] = useState("{{freestyle_prompt}}");
  const [saving, setSaving] = useState(false);

  const addSlot = useCallback((type: "image" | "text") => {
    const id = `slot_${++slotCounter}`;
    setSlots((prev) => [
      ...prev,
      {
        id,
        name: type === "image" ? `Image ${prev.filter((s) => s.type === "image").length + 1}` : `Text ${prev.filter((s) => s.type === "text").length + 1}`,
        type,
        role: type === "image" ? "subject" : "title",
        required: false,
        position: { x: 10, y: 10 + prev.length * 25, width: 80, height: 20 },
      },
    ]);
  }, []);

  const updateSlot = (id: string, updates: Partial<SlotDef>) => {
    setSlots((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const removeSlot = (id: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSave = useCallback(async () => {
    if (!name.trim()) return;
    setSaving(true);

    try {
      const res = await fetch("/api/templates/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim() || null,
          canvasWidth,
          canvasHeight,
          slots: slots.map((s) => ({
            ...s,
            textDefaults: s.type === "text" ? { fontSize: 48, fontFamily: "Impact", color: "#ffffff" } : undefined,
          })),
          promptRules: {
            skeleton: promptSkeleton,
            compositionHints: [],
            stylePrefix: "",
            styleSuffix: "",
            qualityBoost: "high resolution, sharp details, professional quality",
          },
        }),
      });

      if (res.ok) {
        const template = await res.json();
        router.push(`/templates`);
      }
    } finally {
      setSaving(false);
    }
  }, [name, description, canvasWidth, canvasHeight, slots, promptSkeleton, router]);

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Template Builder</h1>
        <p className="text-muted-foreground mt-1">
          Create custom templates with slot layouts and prompt rules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Settings */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Template Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Custom Template"
              className="text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this template for?"
              rows={2}
              className="text-sm resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Canvas Size</label>
            <div className="grid grid-cols-2 gap-2">
              {CANVAS_SIZES.filter((s) => s.w > 0).map((size) => (
                <button
                  key={size.label}
                  className={`text-xs p-2 rounded border text-left ${
                    canvasWidth === size.w && canvasHeight === size.h
                      ? "border-foreground bg-muted"
                      : "border-border"
                  }`}
                  onClick={() => {
                    setCanvasWidth(size.w);
                    setCanvasHeight(size.h);
                  }}
                >
                  {size.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2 items-center">
              <Input
                type="number"
                value={canvasWidth}
                onChange={(e) => setCanvasWidth(parseInt(e.target.value) || 0)}
                className="text-sm w-24"
              />
              <span className="text-sm text-muted-foreground">x</span>
              <Input
                type="number"
                value={canvasHeight}
                onChange={(e) => setCanvasHeight(parseInt(e.target.value) || 0)}
                className="text-sm w-24"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Prompt Template</label>
            <Textarea
              value={promptSkeleton}
              onChange={(e) => setPromptSkeleton(e.target.value)}
              placeholder="Use {{slot_name}} placeholders"
              rows={3}
              className="text-sm resize-none font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Use {"{{freestyle_prompt}}"} for freestyle or {"{{slot_id}}"} for slot values
            </p>
          </div>
        </div>

        {/* Right: Slots */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Slots</label>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => addSlot("image")}>
                <Plus className="size-3" /> Image Slot
              </Button>
              <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => addSlot("text")}>
                <Plus className="size-3" /> Text Slot
              </Button>
            </div>
          </div>

          {/* Canvas Preview */}
          <div
            className="border rounded-lg bg-muted relative"
            style={{
              aspectRatio: `${canvasWidth}/${canvasHeight}`,
              maxHeight: 400,
            }}
          >
            {slots.map((slot) => (
              <div
                key={slot.id}
                className={`absolute border-2 border-dashed rounded flex items-center justify-center text-xs ${
                  slot.type === "image" ? "border-blue-400 bg-blue-50/50" : "border-green-400 bg-green-50/50"
                }`}
                style={{
                  left: `${slot.position.x}%`,
                  top: `${slot.position.y}%`,
                  width: `${slot.position.width}%`,
                  height: `${slot.position.height}%`,
                }}
              >
                {slot.name}
              </div>
            ))}
            {slots.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                Add slots to define content areas
              </div>
            )}
          </div>

          {/* Slot List */}
          <div className="space-y-2">
            {slots.map((slot) => (
              <div key={slot.id} className="border rounded p-3 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Input
                    value={slot.name}
                    onChange={(e) => updateSlot(slot.id, { name: e.target.value })}
                    className="text-sm h-8 flex-1"
                  />
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    slot.type === "image" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                  }`}>
                    {slot.type}
                  </span>
                  <Button variant="ghost" size="sm" onClick={() => removeSlot(slot.id)}>
                    <Trash2 className="size-3" />
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["x", "y", "width", "height"] as const).map((key) => (
                    <div key={key}>
                      <label className="text-[10px] text-muted-foreground uppercase">{key}</label>
                      <Input
                        type="number"
                        value={slot.position[key]}
                        onChange={(e) =>
                          updateSlot(slot.id, {
                            position: { ...slot.position, [key]: parseInt(e.target.value) || 0 },
                          })
                        }
                        className="text-xs h-7"
                        min={0}
                        max={100}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Button
        className="w-full gap-2"
        onClick={handleSave}
        disabled={saving || !name.trim()}
      >
        {saving ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="size-4" />
            Save Template
          </>
        )}
      </Button>
    </div>
  );
}
