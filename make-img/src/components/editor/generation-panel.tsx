"use client";

import { useState, useEffect, useRef } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { useGeneration } from "@/hooks/use-generation";
import { getCanvasDataUrl } from "@/lib/canvas-export";
import { buildCanvasDescription } from "@/lib/canvas-description";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function GenerationPanel({
  projectId,
  templateId,
  onGenerationComplete,
}: {
  projectId: string;
  templateId: string;
  onGenerationComplete?: () => void;
}) {
  const {
    template,
    slotAssignments,
    selectedStylePreset,
    setStylePreset,
    userPromptAddition,
    setUserPromptAddition,
    getEditorState,
    freestyleOverlays,
    canvasScale,
  } = useEditorStore();

  const {
    status,
    progress,
    images,
    prompt: compiledPrompt,
    error,
    generate,
    reset,
  } = useGeneration();

  const prevStatusRef = useRef(status);
  const [variationCount, setVariationCount] = useState(1);
  const [model, setModel] = useState("gemini-3.1-flash-image");
  const [previewPrompt, setPreviewPrompt] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // Auto-switch to outputs tab when generation completes
  useEffect(() => {
    if (prevStatusRef.current === "generating" && status === "completed" && images.length > 0) {
      onGenerationComplete?.();
    }
    prevStatusRef.current = status;
  }, [status, images, onGenerationComplete]);

  if (!template) return null;

  const isFreestyle = template.category === "freestyle";

  function buildFreestylePreview(): string {
    const description = buildCanvasDescription(
      freestyleOverlays,
      template!.canvas.width,
      template!.canvas.height
    );

    const stylePreset = selectedStylePreset
      ? template!.stylePresets.find((p) => p.id === selectedStylePreset)
      : null;

    const parts = [
      "Generate a professional, polished final version of this design prototype.",
      "",
      "DESIGN LAYOUT:",
      description,
    ];

    if (stylePreset) {
      parts.push("", `STYLE: ${stylePreset.promptModifier}`);
    }

    if (userPromptAddition) {
      parts.push("", `ADDITIONAL INSTRUCTIONS: ${userPromptAddition}`);
    }

    parts.push(
      "",
      "The attached image shows the exact layout prototype. Follow this composition closely but produce a polished, high-quality final design. Render all text exactly as shown.",
      "",
      template!.promptRules.qualityBoost || ""
    );

    return parts.filter(Boolean).join("\n");
  }

  async function handlePreviewPrompt() {
    if (isFreestyle) {
      setPreviewPrompt(buildFreestylePreview());
      setShowPreview(true);
      return;
    }

    const res = await fetch("/api/prompt-compiler", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        templateId,
        slotAssignments,
        stylePreset: selectedStylePreset,
        userPromptAddition,
      }),
    });
    const data = await res.json();
    setPreviewPrompt(data.prompt);
    setShowPreview(true);
  }

  function handleGenerate() {
    // Save editor state first
    fetch(`/api/projects/${projectId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ editorState: getEditorState() }),
    });

    if (isFreestyle) {
      // Export canvas as image at native resolution
      const pixelRatio = canvasScale > 0 ? 1 / canvasScale : 1;
      const dataUrl = getCanvasDataUrl(pixelRatio);
      let canvasScreenshot: string | undefined;
      if (dataUrl) {
        // Strip data:image/png;base64, prefix
        canvasScreenshot = dataUrl.replace(/^data:image\/\w+;base64,/, "");
      }

      const canvasDescription = buildCanvasDescription(
        freestyleOverlays,
        template!.canvas.width,
        template!.canvas.height
      );

      generate({
        projectId,
        templateId,
        slotAssignments,
        stylePreset: selectedStylePreset || undefined,
        userPromptAddition: userPromptAddition || undefined,
        variationCount,
        model,
        canvasScreenshot,
        canvasDescription,
        isFreestyle: true,
      });
    } else {
      generate({
        projectId,
        templateId,
        slotAssignments,
        stylePreset: selectedStylePreset || undefined,
        userPromptAddition: userPromptAddition || undefined,
        variationCount,
        model,
      });
    }
  }

  return (
    <aside className="w-80 border-l bg-background flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-sm">Generate</h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-5">
          {/* Style Presets */}
          <div>
            <Label className="text-xs font-medium">Style Preset</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {template.stylePresets.map((preset) => (
                <button
                  key={preset.id}
                  className={`p-2 rounded border text-left transition-colors ${
                    selectedStylePreset === preset.id
                      ? "border-blue-500 bg-primary/10"
                      : "border-border hover:border-border"
                  }`}
                  onClick={() =>
                    setStylePreset(
                      selectedStylePreset === preset.id ? null : preset.id
                    )
                  }
                >
                  <span className="text-xs font-medium block">{preset.name}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {preset.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Model Selection */}
          <div>
            <Label className="text-xs font-medium">AI Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="mt-1 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gemini-3.1-flash-image">
                  Image Generation (Standard)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Variations */}
          <div>
            <Label className="text-xs font-medium">Variations</Label>
            <Select
              value={String(variationCount)}
              onValueChange={(v) => setVariationCount(Number(v))}
            >
              <SelectTrigger className="mt-1 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 image</SelectItem>
                <SelectItem value="2">2 images</SelectItem>
                <SelectItem value="3">3 images</SelectItem>
                <SelectItem value="4">4 images</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Custom Prompt Addition */}
          <div>
            <Label className="text-xs font-medium">
              Additional Instructions (optional)
            </Label>
            <Textarea
              placeholder="Add any extra instructions for the AI..."
              className="mt-1 text-xs resize-none"
              rows={3}
              value={userPromptAddition}
              onChange={(e) => setUserPromptAddition(e.target.value)}
            />
          </div>

          {/* Preview Prompt */}
          <Dialog open={showPreview} onOpenChange={setShowPreview}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs"
                onClick={handlePreviewPrompt}
              >
                Preview Prompt
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Compiled Prompt</DialogTitle>
              </DialogHeader>
              <div className="bg-muted rounded p-3 text-xs whitespace-pre-wrap max-h-80 overflow-auto">
                {previewPrompt}
              </div>
            </DialogContent>
          </Dialog>

          {/* Generate Button */}
          <Button
            className="w-full"
            onClick={handleGenerate}
            disabled={status === "generating"}
          >
            {status === "generating" ? "Generating..." : "Generate Image"}
          </Button>

          {/* Progress */}
          {status === "generating" && (
            <div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1 text-center">
                {progress < 20
                  ? "Preparing..."
                  : progress < 100
                  ? "Generating..."
                  : "Done!"}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded p-3">
              <p className="text-xs text-destructive">{error}</p>
              <Button
                size="sm"
                variant="outline"
                className="mt-2 text-xs"
                onClick={reset}
              >
                Try Again
              </Button>
            </div>
          )}

          {/* Show compiled prompt after generation */}
          {compiledPrompt && status !== "idle" && (
            <div>
              <Label className="text-xs font-medium">Prompt Used</Label>
              <div className="bg-muted rounded p-2 mt-1 text-[10px] text-muted-foreground max-h-32 overflow-auto">
                {compiledPrompt}
              </div>
            </div>
          )}

        </div>
      </ScrollArea>
    </aside>
  );
}
