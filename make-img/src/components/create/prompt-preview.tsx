"use client";

import { useFreestyleStore } from "@/stores/freestyle-store";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Palette, Layout, Type } from "lucide-react";

function ColorSwatch({ color }: { color: string }) {
  return (
    <div
      className="size-7 rounded-full border border-border shadow-sm"
      style={{ backgroundColor: color }}
      title={color}
    />
  );
}

function LoadingState() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-8 rounded-lg bg-muted flex items-center justify-center">
          <Sparkles className="size-4 text-muted-foreground animate-pulse" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            AI is crafting your prompt...
          </p>
          <p className="text-xs text-muted-foreground">
            Analyzing your description and reference images
          </p>
        </div>
      </div>
      <div className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[75%]" />
        <Skeleton className="h-4 w-[85%]" />
        <Skeleton className="h-4 w-[60%]" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-7 w-7 rounded-full" />
        <Skeleton className="h-7 w-7 rounded-full" />
        <Skeleton className="h-7 w-7 rounded-full" />
        <Skeleton className="h-7 w-7 rounded-full" />
      </div>
    </div>
  );
}

export function PromptPreview() {
  const {
    craftedPrompt,
    setCraftedPrompt,
    promptMetadata,
    buildingPrompt,
    buildError,
  } = useFreestyleStore();

  if (buildingPrompt) {
    return <LoadingState />;
  }

  if (buildError) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4">
        <p className="text-sm font-medium text-red-900">Failed to build prompt</p>
        <p className="text-xs text-destructive mt-1">{buildError}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Prompt Editor */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Generation prompt
          </label>
          <Badge variant="secondary" className="text-[10px] gap-1">
            <Sparkles className="size-3" />
            AI-crafted
          </Badge>
        </div>
        <Textarea
          value={craftedPrompt}
          onChange={(e) => setCraftedPrompt(e.target.value)}
          rows={8}
          className="resize-none text-sm font-mono bg-background leading-relaxed"
        />
        <p className="text-xs text-muted-foreground">
          Feel free to edit — this is the exact prompt that will generate your image
        </p>
      </div>

      {/* Metadata Cards */}
      {promptMetadata && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Style Notes */}
          {promptMetadata.styleNotes && (
            <div className="rounded-lg border border-border bg-muted/50 p-3 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Palette className="size-3.5 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground uppercase tracking-wider">
                  Style
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {promptMetadata.styleNotes}
              </p>
            </div>
          )}

          {/* Composition */}
          {promptMetadata.compositionNotes && (
            <div className="rounded-lg border border-border bg-muted/50 p-3 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Layout className="size-3.5 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground uppercase tracking-wider">
                  Composition
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {promptMetadata.compositionNotes}
              </p>
            </div>
          )}

          {/* Color Palette */}
          {promptMetadata.colorPalette.length > 0 && (
            <div className="rounded-lg border border-border bg-muted/50 p-3 space-y-2">
              <div className="flex items-center gap-1.5">
                <Palette className="size-3.5 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground uppercase tracking-wider">
                  Color Palette
                </span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {promptMetadata.colorPalette.map((color, i) => (
                  <ColorSwatch key={i} color={color} />
                ))}
              </div>
            </div>
          )}

          {/* Text Areas */}
          {promptMetadata.suggestedTextAreas.length > 0 && (
            <div className="rounded-lg border border-border bg-muted/50 p-3 space-y-2">
              <div className="flex items-center gap-1.5">
                <Type className="size-3.5 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground uppercase tracking-wider">
                  Text Areas
                </span>
              </div>
              <div className="space-y-1">
                {promptMetadata.suggestedTextAreas.map((area, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {area.purpose}
                      <span className="text-muted-foreground ml-1">({area.position})</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
