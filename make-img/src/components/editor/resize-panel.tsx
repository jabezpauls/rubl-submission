"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FORMAT_PRESETS, type FormatPreset } from "@/lib/format-presets";
import { useEditorStore } from "@/stores/editor-store";
import { useResizeStore, type ResizeTarget } from "@/stores/resize-store";
import { Loader2, Check, X, Download, Maximize2 } from "lucide-react";
import { downloadUrl } from "@/lib/canvas-export";

export function ResizePanel({ projectId }: { projectId: string }) {
  const { selectedGeneratedImageUrl, template } = useEditorStore();
  const {
    targets,
    isResizing,
    setSourceImage,
    setTargets,
    updateTarget,
    setResizing,
    reset,
  } = useResizeStore();
  const [selectedFormats, setSelectedFormats] = useState<Set<string>>(new Set());
  const pollRefs = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  useEffect(() => {
    return () => {
      pollRefs.current.forEach((interval) => clearInterval(interval));
    };
  }, []);

  const currentFormatId = template
    ? FORMAT_PRESETS.find(
        (p) => p.width === template.canvas.width && p.height === template.canvas.height
      )?.id
    : null;

  const availableFormats = FORMAT_PRESETS.filter((p) => p.id !== currentFormatId);

  const toggleFormat = (id: string) => {
    const next = new Set(selectedFormats);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedFormats(next);
  };

  const handleResizeAll = useCallback(async () => {
    if (!selectedGeneratedImageUrl || selectedFormats.size === 0) return;

    setSourceImage(selectedGeneratedImageUrl);
    const newTargets: ResizeTarget[] = Array.from(selectedFormats).map((id) => {
      const preset = FORMAT_PRESETS.find((p) => p.id === id)!;
      return {
        formatId: id,
        name: preset.name,
        width: preset.width,
        height: preset.height,
        status: "pending",
      };
    });
    setTargets(newTargets);
    setResizing(true);

    // Fire off all resize requests
    for (const target of newTargets) {
      updateTarget(target.formatId, { status: "generating" });

      try {
        const res = await fetch("/api/resize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageUrl: selectedGeneratedImageUrl,
            targetWidth: target.width,
            targetHeight: target.height,
            targetName: target.name,
            projectId,
          }),
        });

        if (!res.ok) {
          updateTarget(target.formatId, { status: "error", error: "Request failed" });
          continue;
        }

        const { generationId } = await res.json();
        updateTarget(target.formatId, { generationId });

        // Poll for completion
        const interval = setInterval(async () => {
          try {
            const pollRes = await fetch(`/api/generations/${generationId}`);
            const data = await pollRes.json();

            if (data.status === "completed" && data.images?.length > 0) {
              clearInterval(interval);
              pollRefs.current.delete(target.formatId);
              updateTarget(target.formatId, {
                status: "completed",
                resultUrl: data.images[0].url,
              });
            } else if (data.status === "error") {
              clearInterval(interval);
              pollRefs.current.delete(target.formatId);
              updateTarget(target.formatId, {
                status: "error",
                error: data.errorMessage,
              });
            }
          } catch {
            // Keep polling
          }
        }, 3000);

        pollRefs.current.set(target.formatId, interval);
      } catch {
        updateTarget(target.formatId, { status: "error", error: "Network error" });
      }
    }

    setResizing(false);
  }, [selectedGeneratedImageUrl, selectedFormats, projectId, setSourceImage, setTargets, updateTarget, setResizing]);

  const completedCount = targets.filter((t) => t.status === "completed").length;
  const hasResults = targets.length > 0;

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b bg-background">
        <h3 className="text-sm font-semibold flex items-center gap-1.5">
          <Maximize2 className="size-4" />
          Multi-Platform Resize
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {!selectedGeneratedImageUrl ? (
          <p className="text-sm text-muted-foreground">
            Load an image to the canvas first, then resize it for multiple platforms.
          </p>
        ) : !hasResults ? (
          <>
            <p className="text-sm text-muted-foreground">
              Select target formats to resize your design:
            </p>
            <div className="space-y-1.5">
              {availableFormats.map((format) => (
                <label
                  key={format.id}
                  className="flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedFormats.has(format.id)}
                    onChange={() => toggleFormat(format.id)}
                    className="rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium">{format.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">
                      {format.width}x{format.height}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">
                    {format.aspectLabel}
                  </span>
                </label>
              ))}
            </div>
            <Button
              className="w-full gap-1.5"
              onClick={handleResizeAll}
              disabled={selectedFormats.size === 0 || isResizing}
            >
              {isResizing ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Starting...
                </>
              ) : (
                `Resize to ${selectedFormats.size} Format${selectedFormats.size !== 1 ? "s" : ""}`
              )}
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {completedCount}/{targets.length} complete
              </span>
              <Button variant="ghost" size="sm" className="text-xs h-7" onClick={reset}>
                Reset
              </Button>
            </div>
            <div className="grid gap-3">
              {targets.map((target) => (
                <div key={target.formatId} className="border rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{target.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {target.width}x{target.height}
                    </span>
                  </div>
                  {target.status === "generating" && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Loader2 className="size-3 animate-spin" />
                      Generating...
                    </div>
                  )}
                  {target.status === "completed" && target.resultUrl && (
                    <div className="space-y-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={target.resultUrl}
                        alt={target.name}
                        className="w-full rounded border"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-xs h-7 gap-1"
                        onClick={() => downloadUrl(target.resultUrl!, `${target.name.toLowerCase().replace(/\s+/g, "-")}.png`)}
                      >
                        <Download className="size-3" />
                        Download
                      </Button>
                    </div>
                  )}
                  {target.status === "error" && (
                    <div className="flex items-center gap-2 text-xs text-destructive">
                      <X className="size-3" />
                      {target.error || "Failed"}
                    </div>
                  )}
                  {target.status === "pending" && (
                    <div className="text-xs text-muted-foreground">Queued...</div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
