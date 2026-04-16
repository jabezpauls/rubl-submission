"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useGenerationHistory, GenerationHistoryImage } from "@/hooks/use-generation-history";
import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2, X, Download, Layers, Star, MessageSquare, Eraser } from "lucide-react";
import { downloadUrl } from "@/lib/canvas-export";
import { useEditStore } from "@/stores/edit-store";
import { ImageTools } from "@/components/editor/image-tools";

function RefinePanel({
  image,
  projectId,
  onComplete,
  onCancel,
}: {
  image: GenerationHistoryImage;
  projectId: string;
  onComplete: () => void;
  onCancel: () => void;
}) {
  const [editPrompt, setEditPrompt] = useState("");
  const [status, setStatus] = useState<"idle" | "generating" | "polling">("idle");
  const [error, setError] = useState("");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleRefine = useCallback(async () => {
    if (!editPrompt.trim()) return;
    setStatus("generating");
    setError("");

    try {
      const res = await fetch("/api/freestyle/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceImageUrl: image.s3Url,
          editPrompt: editPrompt.trim(),
          projectId,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Refine failed");
      }

      const { generationId } = await res.json();
      setStatus("polling");

      // Poll for completion
      pollRef.current = setInterval(async () => {
        try {
          const pollRes = await fetch(`/api/generations/${generationId}`);
          const data = await pollRes.json();

          if (data.status === "completed") {
            if (pollRef.current) clearInterval(pollRef.current);
            setStatus("idle");
            onComplete();
          } else if (data.status === "error") {
            if (pollRef.current) clearInterval(pollRef.current);
            setError(data.errorMessage || "Refinement failed");
            setStatus("idle");
          }
        } catch {
          // Keep polling on transient errors
        }
      }, 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Refine failed");
      setStatus("idle");
    }
  }, [editPrompt, image.s3Url, projectId, onComplete]);

  const isWorking = status === "generating" || status === "polling";

  return (
    <div className="mt-2 rounded-lg border border-blue-200 bg-primary/10/50 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-blue-700">Refine this image</span>
        <button onClick={onCancel} className="text-muted-foreground hover:text-muted-foreground">
          <X className="size-3.5" />
        </button>
      </div>
      <Textarea
        value={editPrompt}
        onChange={(e) => setEditPrompt(e.target.value)}
        placeholder="e.g. Make the background darker, change text to say 'SUMMER SALE', add more contrast..."
        rows={2}
        className="text-xs resize-none bg-background"
        disabled={isWorking}
      />
      {error && (
        <p className="text-[10px] text-destructive">{error}</p>
      )}
      <Button
        size="sm"
        className="w-full text-xs h-7 gap-1.5"
        onClick={handleRefine}
        disabled={isWorking || !editPrompt.trim()}
      >
        {isWorking ? (
          <>
            <Loader2 className="size-3 animate-spin" />
            {status === "generating" ? "Sending..." : "Generating..."}
          </>
        ) : (
          <>
            <Wand2 className="size-3" />
            Apply Changes
          </>
        )}
      </Button>
    </div>
  );
}

export function OutputsPanel({ projectId, onOpenEditChat }: { projectId: string; onOpenEditChat?: (imageUrl: string) => void }) {
  const { generations, loading, refresh } = useGenerationHistory(projectId);
  const { selectedGeneratedImageUrl, setSelectedGeneratedImageUrl, addOverlay, template } = useEditorStore();
  const { setSourceImage } = useEditStore();
  const [refiningImageId, setRefiningImageId] = useState<string | null>(null);
  const [bgToolsImageId, setBgToolsImageId] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const toggleFavorite = useCallback(async (imageId: string) => {
    const isFav = favoriteIds.has(imageId);
    const newFavs = new Set(favoriteIds);
    if (isFav) newFavs.delete(imageId); else newFavs.add(imageId);
    setFavoriteIds(newFavs);
    try {
      await fetch(`/api/generations/images/${imageId}/favorite`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFavorite: !isFav }),
      });
    } catch {
      // Revert on error
      if (isFav) newFavs.add(imageId); else newFavs.delete(imageId);
      setFavoriteIds(new Set(newFavs));
    }
  }, [favoriteIds]);

  // Initialize favorites from generation data
  useEffect(() => {
    const favs = new Set<string>();
    for (const gen of generations) {
      for (const img of gen.images) {
        if (img.isFavorite) favs.add(img.id);
      }
    }
    setFavoriteIds(favs);
  }, [generations]);

  return (
    <div className="flex-1 flex flex-col bg-muted min-h-0">
      <div className="flex items-center justify-between px-4 py-2 bg-background border-b shrink-0">
        <span className="text-sm font-medium">
          All Outputs ({generations.reduce((sum, g) => sum + g.images.length, 0)})
        </span>
        <Button
          size="sm"
          variant="ghost"
          className="text-xs h-7 px-2"
          onClick={refresh}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {generations.length === 0 && !loading && (
          <div className="flex items-center justify-center h-64">
            <p className="text-sm text-muted-foreground">No generations yet. Generate your first image!</p>
          </div>
        )}

        <div className="p-4 space-y-6">
          {generations.map((gen) => (
            <div key={gen.id}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">
                  {new Date(gen.createdAt).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    gen.status === "completed"
                      ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                      : gen.status === "error"
                      ? "bg-red-100 text-destructive"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {gen.status}
                </span>
              </div>

              {gen.images.length > 0 && (
                <div
                  className={`grid gap-3 ${
                    gen.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {gen.images.map((img) => {
                    const isOnCanvas = selectedGeneratedImageUrl === img.s3Url;
                    const isRefining = refiningImageId === img.id;
                    return (
                      <div key={img.id} className="space-y-1.5">
                        <div
                          className={`relative rounded-lg border overflow-hidden cursor-pointer ${
                            isOnCanvas ? "ring-2 ring-blue-500" : "border-border"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.s3Url}
                            alt={`Generation ${img.variationIdx + 1}`}
                            className="w-full object-contain"
                          />
                          {isOnCanvas && (
                            <div className="absolute top-2 right-2">
                              <span className="text-[10px] bg-primary/100 text-white px-2 py-0.5 rounded-full">
                                On Canvas
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-1.5">
                          <Button
                            size="sm"
                            variant={isOnCanvas ? "secondary" : "default"}
                            className="flex-1 text-xs h-7"
                            onClick={() =>
                              setSelectedGeneratedImageUrl(isOnCanvas ? null : img.s3Url)
                            }
                          >
                            {isOnCanvas ? "Remove" : "Set as Background"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 px-2"
                            title="Add as Layer"
                            onClick={() => {
                              if (!template) return;
                              addOverlay({
                                type: "image",
                                imageUrl: img.s3Url,
                                opacity: 1,
                                position: {
                                  x: template.canvas.width * 0.1,
                                  y: template.canvas.height * 0.1,
                                  width: template.canvas.width * 0.8,
                                  height: template.canvas.height * 0.8,
                                },
                                visible: true,
                              });
                            }}
                          >
                            <Layers className="size-3" />
                          </Button>
                        </div>
                        <div className="flex gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 text-xs h-7 gap-1"
                            onClick={() =>
                              setRefiningImageId(isRefining ? null : img.id)
                            }
                          >
                            <Wand2 className="size-3" />
                            Refine
                          </Button>
                          {onOpenEditChat && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs h-7 px-2 gap-1"
                              title="Edit Chat"
                              onClick={() => {
                                setSourceImage(img.s3Url);
                                onOpenEditChat(img.s3Url);
                              }}
                            >
                              <MessageSquare className="size-3" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            className={`text-xs h-7 px-2 ${bgToolsImageId === img.id ? "bg-muted" : ""}`}
                            title="Background Tools"
                            onClick={() => setBgToolsImageId(bgToolsImageId === img.id ? null : img.id)}
                          >
                            <Eraser className="size-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 px-2"
                            title="Download"
                            onClick={() => downloadUrl(img.s3Url, `generation-${img.variationIdx + 1}.png`)}
                          >
                            <Download className="size-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className={`text-xs h-7 px-2 ${favoriteIds.has(img.id) ? "text-yellow-500" : ""}`}
                            title={favoriteIds.has(img.id) ? "Unfavorite" : "Favorite"}
                            onClick={() => toggleFavorite(img.id)}
                          >
                            <Star className={`size-3 ${favoriteIds.has(img.id) ? "fill-current" : ""}`} />
                          </Button>
                        </div>
                        {isRefining && (
                          <RefinePanel
                            image={img}
                            projectId={projectId}
                            onComplete={() => {
                              setRefiningImageId(null);
                              refresh();
                            }}
                            onCancel={() => setRefiningImageId(null)}
                          />
                        )}
                        {bgToolsImageId === img.id && (
                          <ImageTools imageUrl={img.s3Url} />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
