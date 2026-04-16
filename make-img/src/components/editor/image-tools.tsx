"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/stores/editor-store";
import { Loader2, Eraser, Image as ImageIcon, Eye } from "lucide-react";

type BgAction = "remove" | "replace" | "blur";

export function ImageTools({ imageUrl }: { imageUrl: string }) {
  const [action, setAction] = useState<BgAction>("remove");
  const [replacePrompt, setReplacePrompt] = useState("");
  const [replaceColor, setReplaceColor] = useState("#ffffff");
  const [replaceMode, setReplaceMode] = useState<"scene" | "color">("scene");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setSelectedGeneratedImageUrl, addOverlay, template } = useEditorStore();

  const handleApply = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const body: Record<string, string> = { imageUrl, action };
      if (action === "replace") {
        if (replaceMode === "scene") {
          body.replacementPrompt = replacePrompt;
        } else {
          body.replacementColor = replaceColor;
        }
      }

      const res = await fetch("/api/edit/background", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed");
      }

      const data = await res.json();
      setSelectedGeneratedImageUrl(data.imageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }, [imageUrl, action, replacePrompt, replaceColor, replaceMode, setSelectedGeneratedImageUrl]);

  return (
    <div className="space-y-3 p-3 bg-muted/50 rounded-lg border">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        Background Tools
      </h4>

      <div className="flex gap-1.5">
        {[
          { id: "remove" as BgAction, label: "Remove", icon: Eraser },
          { id: "replace" as BgAction, label: "Replace", icon: ImageIcon },
          { id: "blur" as BgAction, label: "Blur", icon: Eye },
        ].map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            size="sm"
            variant={action === id ? "default" : "outline"}
            className="flex-1 text-xs h-8 gap-1"
            onClick={() => setAction(id)}
          >
            <Icon className="size-3" />
            {label}
          </Button>
        ))}
      </div>

      {action === "replace" && (
        <div className="space-y-2">
          <div className="flex gap-1.5">
            <button
              className={`text-xs px-2 py-1 rounded border ${
                replaceMode === "scene" ? "bg-foreground text-background" : "text-muted-foreground"
              }`}
              onClick={() => setReplaceMode("scene")}
            >
              Scene
            </button>
            <button
              className={`text-xs px-2 py-1 rounded border ${
                replaceMode === "color" ? "bg-foreground text-background" : "text-muted-foreground"
              }`}
              onClick={() => setReplaceMode("color")}
            >
              Solid Color
            </button>
          </div>
          {replaceMode === "scene" ? (
            <Textarea
              value={replacePrompt}
              onChange={(e) => setReplacePrompt(e.target.value)}
              placeholder="e.g. a tropical beach at sunset, a modern office, a gradient background..."
              rows={2}
              className="text-xs resize-none"
            />
          ) : (
            <Input
              type="color"
              value={replaceColor}
              onChange={(e) => setReplaceColor(e.target.value)}
              className="h-10 w-20"
            />
          )}
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}

      <Button
        size="sm"
        className="w-full text-xs h-8 gap-1.5"
        onClick={handleApply}
        disabled={loading || (action === "replace" && replaceMode === "scene" && !replacePrompt.trim())}
      >
        {loading ? (
          <>
            <Loader2 className="size-3 animate-spin" />
            Processing...
          </>
        ) : (
          `Apply ${action === "remove" ? "Removal" : action === "replace" ? "Replacement" : "Blur"}`
        )}
      </Button>
    </div>
  );
}
