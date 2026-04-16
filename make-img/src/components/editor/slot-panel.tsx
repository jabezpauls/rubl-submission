"use client";

import { useCallback, useRef } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { useUpload } from "@/hooks/use-upload";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FONT_OPTIONS = [
  "Impact",
  "Arial Black",
  "Roboto",
  "Montserrat",
  "Bebas Neue",
  "Georgia",
  "Comic Sans MS",
  "Oswald",
  "Playfair Display",
  "Inter",
];

export function SlotPanel({ projectId }: { projectId: string }) {
  const {
    template,
    slotAssignments,
    assignImageToSlot,
    setSlotText,
    setSlotImageDescription,
    setSlotFontFamily,
    setSlotColor,
    selectedSlotId,
    selectSlot,
  } = useEditorStore();
  const { upload, uploading, progress } = useUpload();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeSlotForUpload = useRef<string | null>(null);

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !activeSlotForUpload.current) return;

      const slotId = activeSlotForUpload.current;
      const slot = template?.slots.find((s) => s.id === slotId);

      try {
        const result = await upload(file, projectId, slotId, slot?.role);
        assignImageToSlot(slotId, result.s3Url, result.uploadId);
      } catch (err) {
        console.error("Upload failed:", err);
      }

      if (fileInputRef.current) fileInputRef.current.value = "";
      activeSlotForUpload.current = null;
    },
    [template, projectId, upload, assignImageToSlot]
  );

  if (!template) return null;

  return (
    <aside className="w-72 border-r bg-background flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-sm">{template.name}</h2>
        <p className="text-xs text-muted-foreground mt-1">
          {template.canvas.width} x {template.canvas.height}
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        tabIndex={-1}
        onChange={handleFileSelect}
        style={{ position: "fixed", top: "-100px", left: "-100px", opacity: 0, pointerEvents: "none" }}
      />

      {uploading && (
        <div className="px-4 py-2 border-b">
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">Uploading...</p>
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {template.slots.map((slot) => {
            const assignment = slotAssignments[slot.id];
            const isSelected = selectedSlotId === slot.id;

            return (
              <div
                key={slot.id}
                className={`rounded-lg border p-3 cursor-pointer transition-colors ${
                  isSelected ? "border-blue-500 bg-primary/10" : "border-border hover:border-border"
                }`}
                onClick={() => selectSlot(slot.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{slot.name}</span>
                  <div className="flex gap-1">
                    <Badge variant="outline" className="text-[10px]">
                      {slot.type}
                    </Badge>
                    {slot.required && (
                      <Badge variant="destructive" className="text-[10px]">
                        required
                      </Badge>
                    )}
                  </div>
                </div>

                {slot.type === "image" || slot.type === "style_ref" ? (
                  <div className="space-y-2">
                    {assignment?.imageUrl ? (
                      <div className="relative">
                        <img
                          src={assignment.imageUrl}
                          alt={slot.name}
                          className="w-full h-24 object-cover rounded border"
                        />
                        <Button
                          size="sm"
                          variant="secondary"
                          className="absolute bottom-1 right-1 text-xs h-6 px-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            activeSlotForUpload.current = slot.id;
                            fileInputRef.current?.click();
                          }}
                        >
                          Replace
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          activeSlotForUpload.current = slot.id;
                          fileInputRef.current?.click();
                        }}
                      >
                        Upload Image
                      </Button>
                    )}
                    <div>
                      <Label className="text-xs">Describe this image</Label>
                      <Input
                        placeholder={slot.placeholder || "e.g., a person smiling"}
                        className="text-xs h-8 mt-1"
                        value={assignment?.imageDescription || ""}
                        onChange={(e) =>
                          setSlotImageDescription(slot.id, e.target.value)
                        }
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {slot.textDefaults?.maxLength && slot.textDefaults.maxLength > 60 ? (
                      <Textarea
                        placeholder={slot.textDefaults?.placeholder || slot.placeholder}
                        className="text-xs resize-none"
                        rows={3}
                        maxLength={slot.textDefaults?.maxLength}
                        value={assignment?.text || ""}
                        onChange={(e) => setSlotText(slot.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <Input
                        placeholder={slot.textDefaults?.placeholder || slot.placeholder}
                        className="text-xs h-8"
                        maxLength={slot.textDefaults?.maxLength}
                        value={assignment?.text || ""}
                        onChange={(e) => setSlotText(slot.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                    <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                      <div className="flex-1">
                        <Label className="text-[10px] text-muted-foreground">Font</Label>
                        <Select
                          value={assignment?.fontFamilyOverride || slot.textDefaults?.fontFamily || "Impact"}
                          onValueChange={(v) => setSlotFontFamily(slot.id, v)}
                        >
                          <SelectTrigger className="h-7 text-[10px] mt-0.5">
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
                      <div className="w-14">
                        <Label className="text-[10px] text-muted-foreground">Color</Label>
                        <input
                          type="color"
                          className="w-full h-7 mt-0.5 rounded border cursor-pointer"
                          value={assignment?.colorOverride || slot.textDefaults?.color || "#ffffff"}
                          onChange={(e) => setSlotColor(slot.id, e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
