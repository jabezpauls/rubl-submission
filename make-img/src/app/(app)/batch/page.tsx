"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FORMAT_PRESETS } from "@/lib/format-presets";
import { Loader2, Plus, Trash2, Sparkles, Download } from "lucide-react";
import { downloadUrl } from "@/lib/canvas-export";

interface BatchGeneration {
  id: string;
  status: string;
  promptDebug: { headline?: string; colorScheme?: string; format?: string };
  images: Array<{ s3Url: string }>;
}

interface BatchJobResult {
  id: string;
  name: string;
  status: string;
  totalVariations: number;
  completedCount: number;
  generations: BatchGeneration[];
}

export default function BatchPage() {
  const [basePrompt, setBasePrompt] = useState("");
  const [headlines, setHeadlines] = useState<string[]>([""]);
  const [colorSchemes, setColorSchemes] = useState<string[]>([""]);
  const [selectedFormats, setSelectedFormats] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [jobResult, setJobResult] = useState<BatchJobResult | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, []);

  const headlineCount = headlines.filter((h) => h.trim()).length || 1;
  const colorCount = colorSchemes.filter((c) => c.trim()).length || 1;
  const totalVariations = headlineCount * colorCount * selectedFormats.size;

  const toggleFormat = (id: string) => {
    const next = new Set(selectedFormats);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedFormats(next);
  };

  const handleGenerate = useCallback(async () => {
    if (!basePrompt.trim() || selectedFormats.size === 0) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          basePrompt: basePrompt.trim(),
          headlines: headlines.filter((h) => h.trim()),
          colorSchemes: colorSchemes.filter((c) => c.trim()),
          formatIds: Array.from(selectedFormats),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to start batch");
        setSubmitting(false);
        return;
      }

      const { batchJobId } = await res.json();

      // Poll for results
      pollRef.current = setInterval(async () => {
        const pollRes = await fetch(`/api/batch?jobId=${batchJobId}`);
        if (pollRes.ok) {
          const data = await pollRes.json();
          setJobResult(data);
          if (data.status === "completed" || data.completedCount >= data.totalVariations) {
            if (pollRef.current) clearInterval(pollRef.current);
            setSubmitting(false);
          }
        }
      }, 3000);
    } catch {
      setSubmitting(false);
    }
  }, [basePrompt, headlines, colorSchemes, selectedFormats]);

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Batch Generation</h1>
        <p className="text-muted-foreground mt-1">
          Generate variations across headlines, color schemes, and formats for A/B testing
        </p>
      </div>

      {!jobResult ? (
        <div className="space-y-6">
          {/* Base Prompt */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Base Prompt</label>
            <Textarea
              value={basePrompt}
              onChange={(e) => setBasePrompt(e.target.value)}
              placeholder="Describe the base design (e.g. 'A modern product launch poster for wireless earbuds with a dark gradient background')"
              rows={3}
              className="text-sm resize-none"
            />
          </div>

          {/* Headlines */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Headlines (variations)</label>
            {headlines.map((h, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  value={h}
                  onChange={(e) => {
                    const next = [...headlines];
                    next[i] = e.target.value;
                    setHeadlines(next);
                  }}
                  placeholder={`Headline ${i + 1}`}
                  className="text-sm"
                />
                {headlines.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setHeadlines(headlines.filter((_, j) => j !== i))}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="gap-1 text-xs"
              onClick={() => setHeadlines([...headlines, ""])}
            >
              <Plus className="size-3" /> Add Headline
            </Button>
          </div>

          {/* Color Schemes */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Color Schemes (variations)</label>
            {colorSchemes.map((c, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  value={c}
                  onChange={(e) => {
                    const next = [...colorSchemes];
                    next[i] = e.target.value;
                    setColorSchemes(next);
                  }}
                  placeholder={`e.g. "blue and white", "dark theme with gold accents"`}
                  className="text-sm"
                />
                {colorSchemes.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setColorSchemes(colorSchemes.filter((_, j) => j !== i))}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="gap-1 text-xs"
              onClick={() => setColorSchemes([...colorSchemes, ""])}
            >
              <Plus className="size-3" /> Add Color Scheme
            </Button>
          </div>

          {/* Formats */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Target Formats</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FORMAT_PRESETS.map((f) => (
                <label
                  key={f.id}
                  className={`flex items-center gap-2 p-2 rounded border cursor-pointer text-sm ${
                    selectedFormats.has(f.id) ? "border-foreground bg-muted" : "border-border"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedFormats.has(f.id)}
                    onChange={() => toggleFormat(f.id)}
                    className="rounded"
                  />
                  {f.name}
                  <span className="text-xs text-muted-foreground ml-auto">{f.aspectLabel}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Summary & Generate */}
          <div className="border rounded-lg p-4 bg-muted/50">
            <p className="text-sm">
              <strong>{totalVariations}</strong> total variation{totalVariations !== 1 ? "s" : ""} will be generated
              ({headlineCount} headline{headlineCount !== 1 ? "s" : ""} x {colorCount} color{colorCount !== 1 ? "s" : ""} x {selectedFormats.size} format{selectedFormats.size !== 1 ? "s" : ""})
            </p>
          </div>

          <Button
            className="w-full gap-2"
            onClick={handleGenerate}
            disabled={submitting || !basePrompt.trim() || selectedFormats.size === 0 || totalVariations > 50}
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="size-4" />
                Generate {totalVariations} Variation{totalVariations !== 1 ? "s" : ""}
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {jobResult.name} — {jobResult.completedCount}/{jobResult.totalVariations}
            </h2>
            <Button variant="outline" size="sm" onClick={() => setJobResult(null)}>
              New Batch
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {jobResult.generations.map((gen) => (
              <div key={gen.id} className="border rounded-lg overflow-hidden">
                {gen.status === "completed" && gen.images[0] ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={gen.images[0].s3Url}
                      alt=""
                      className="w-full aspect-square object-cover"
                    />
                    <div className="p-2 space-y-1">
                      {gen.promptDebug?.headline && (
                        <p className="text-xs font-medium truncate">{gen.promptDebug.headline}</p>
                      )}
                      <div className="flex gap-1 text-[10px] text-muted-foreground">
                        {gen.promptDebug?.format && <span>{gen.promptDebug.format}</span>}
                        {gen.promptDebug?.colorScheme && <span>| {gen.promptDebug.colorScheme}</span>}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-xs h-6 gap-1"
                        onClick={() => downloadUrl(gen.images[0].s3Url, `batch-${gen.id}.png`)}
                      >
                        <Download className="size-3" />
                        Download
                      </Button>
                    </div>
                  </>
                ) : gen.status === "error" ? (
                  <div className="p-4 text-center text-xs text-destructive">Failed</div>
                ) : (
                  <div className="p-4 flex items-center justify-center aspect-square">
                    <Loader2 className="size-6 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
