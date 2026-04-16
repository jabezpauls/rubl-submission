"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/stores/editor-store";
import { Loader2, Copy, Plus, Sparkles } from "lucide-react";

const TONES = ["Professional", "Casual", "Bold", "Playful", "Luxury", "Urgent"];

interface CopyResult {
  headlines: string[];
  caption: string;
  hashtags: string[];
  ctas: string[];
}

function CopyItem({ text, onAddToCanvas }: { text: string; onAddToCanvas: (text: string) => void }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex items-start gap-1.5 group">
      <span className="flex-1 text-sm">{text}</span>
      <button
        className="shrink-0 p-1 rounded text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
        title="Copy to clipboard"
        onClick={() => {
          navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        <Copy className="size-3.5" />
        {copied && <span className="sr-only">Copied</span>}
      </button>
      <button
        className="shrink-0 p-1 rounded text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
        title="Add to canvas as text overlay"
        onClick={() => onAddToCanvas(text)}
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}

export function CopyPanel() {
  const [description, setDescription] = useState("");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CopyResult | null>(null);
  const [error, setError] = useState("");
  const { addOverlay, template } = useEditorStore();

  const addTextToCanvas = useCallback((text: string) => {
    if (!template) return;
    addOverlay({
      type: "text",
      text,
      fontFamily: "Impact",
      fontSize: 36,
      fontWeight: "bold",
      fontStyle: "normal",
      textAlign: "center",
      fill: "#ffffff",
      stroke: "#000000",
      strokeWidth: 0,
      opacity: 1,
      position: {
        x: template.canvas.width * 0.1,
        y: template.canvas.height * 0.4,
        width: template.canvas.width * 0.8,
        height: 60,
      },
      visible: true,
    });
  }, [addOverlay, template]);

  const generate = useCallback(async () => {
    if (!description.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/ai-copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: description.trim(), tone }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate copy");
    } finally {
      setLoading(false);
    }
  }, [description, tone]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b bg-background">
        <h3 className="text-sm font-semibold flex items-center gap-1.5">
          <Sparkles className="size-4" />
          AI Copy Generator
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="space-y-2">
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what you're promoting (e.g. 'Summer sale on sneakers, 50% off, limited time')"
            rows={3}
            className="text-sm resize-none"
          />

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-muted-foreground">Tone</span>
            <div className="flex flex-wrap gap-1.5">
              {TONES.map((t) => (
                <button
                  key={t}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    tone === t
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setTone(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full text-sm gap-1.5"
            onClick={generate}
            disabled={loading || !description.trim()}
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="size-4" />
                Generate Copy
              </>
            )}
          </Button>
        </div>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        {result && (
          <div className="space-y-4">
            {result.headlines.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Headlines
                </h4>
                <div className="space-y-1.5 bg-muted/50 rounded-lg p-3">
                  {result.headlines.map((h, i) => (
                    <CopyItem key={i} text={h} onAddToCanvas={addTextToCanvas} />
                  ))}
                </div>
              </div>
            )}

            {result.caption && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Caption
                </h4>
                <div className="bg-muted/50 rounded-lg p-3">
                  <CopyItem text={result.caption} onAddToCanvas={addTextToCanvas} />
                </div>
              </div>
            )}

            {result.hashtags.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Hashtags
                </h4>
                <div className="bg-muted/50 rounded-lg p-3">
                  <CopyItem
                    text={result.hashtags.join(" ")}
                    onAddToCanvas={addTextToCanvas}
                  />
                </div>
              </div>
            )}

            {result.ctas.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Call to Action
                </h4>
                <div className="space-y-1.5 bg-muted/50 rounded-lg p-3">
                  {result.ctas.map((c, i) => (
                    <CopyItem key={i} text={c} onAddToCanvas={addTextToCanvas} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
