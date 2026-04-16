"use client";

import { useEffect } from "react";
import { useFreestyleStore } from "@/stores/freestyle-store";
import { FormatPicker } from "@/components/create/format-picker";
import { StylePicker } from "@/components/create/style-picker";
import { ReferenceUpload } from "@/components/create/reference-upload";
import { PromptPreview } from "@/components/create/prompt-preview";
import { GenerationProgress } from "@/components/create/generation-progress";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Wand2,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { label: "Format", icon: "01" },
  { label: "Describe", icon: "02" },
  { label: "Prompt", icon: "03" },
  { label: "Generate", icon: "04" },
];

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center gap-1">
      {STEPS.map((step, idx) => (
        <div key={idx} className="flex items-center">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300",
              idx === currentStep
                ? "bg-foreground text-white"
                : idx < currentStep
                  ? "bg-accent text-foreground"
                  : "bg-muted text-muted-foreground"
            )}
          >
            <span className="font-mono text-[10px]">{step.icon}</span>
            <span className="hidden sm:inline">{step.label}</span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={cn(
                "w-6 h-px mx-1 transition-colors duration-300",
                idx < currentStep ? "bg-muted-foreground" : "bg-accent"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function CreatePage() {
  const store = useFreestyleStore();
  const {
    currentStep,
    setStep,
    selectedFormat,
    description,
    referenceImages,
    craftedPrompt,
    selectedStyle,
    buildingPrompt,
    buildError,
    generating,
    generationId,
    setBuildingPrompt,
    setBuildError,
    setPromptMetadata,
    setCraftedPrompt,
    setGenerating,
    setGenerationId,
    setProjectId,
    setGenerationError,
    reset,
  } = store;

  // Reset on mount
  useEffect(() => {
    reset();
  }, [reset]);

  const handleBuildPrompt = async () => {
    if (!selectedFormat || !description.trim()) return;

    setBuildingPrompt(true);
    setStep(2);

    try {
      const res = await fetch("/api/freestyle/build-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formatPresetId: selectedFormat.id,
          description: description.trim(),
          referenceImagesWithPurpose: referenceImages.map((r) => ({
            url: r.url,
            purpose: r.purpose,
          })),
          styleId: selectedStyle,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        setBuildError(err.error || "Failed to build prompt");
        return;
      }

      const data = await res.json();
      setPromptMetadata(data);
    } catch (err) {
      setBuildError(err instanceof Error ? err.message : "Network error");
    }
  };

  const handleGenerate = async () => {
    if (!selectedFormat || !craftedPrompt.trim()) return;

    setGenerating(true);
    setStep(3);

    try {
      const res = await fetch("/api/freestyle/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formatPresetId: selectedFormat.id,
          prompt: craftedPrompt.trim(),
          referenceImagesWithPurpose: referenceImages.map((r) => ({
            url: r.url,
            purpose: r.purpose,
          })),
          variationCount: 1,
          model: "gemini-3.1-flash-image",
          projectName: description.trim().slice(0, 60),
          description: description.trim(),
          promptMetadata: store.promptMetadata,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        setGenerationError(err.error || "Generation failed");
        return;
      }

      const data = await res.json();
      setGenerationId(data.generationId);
      setProjectId(data.projectId);
    } catch (err) {
      setGenerationError(err instanceof Error ? err.message : "Network error");
    }
  };

  const canProceedFromDescribe = description.trim().length > 10;
  const canGenerate = craftedPrompt.trim().length > 0 && !buildingPrompt;

  return (
    <div className="min-h-full bg-muted">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-foreground flex items-center justify-center">
              <Wand2 className="size-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-foreground">Freestyle Create</h1>
              {selectedFormat && (
                <p className="text-[11px] text-muted-foreground">
                  {selectedFormat.name} &middot; {selectedFormat.width}x{selectedFormat.height}
                </p>
              )}
            </div>
          </div>

          <StepIndicator currentStep={currentStep} />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* Step 0: Format Selection */}
          <div
            className={cn(
              "transition-all duration-300",
              currentStep === 0
                ? "opacity-100"
                : currentStep > 0
                  ? "opacity-50 pointer-events-none"
                  : "hidden"
            )}
          >
            <FormatPicker />
          </div>

          {/* Step 1: Describe + Upload */}
          {currentStep >= 1 && (
            <div
              className={cn(
                "transition-all duration-300",
                currentStep === 1
                  ? "opacity-100"
                  : currentStep > 1
                    ? "opacity-50 pointer-events-none"
                    : "hidden"
              )}
            >
              <ReferenceUpload />

              <div className="mt-6 pt-6 border-t border-border">
                <StylePicker />
              </div>

              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setStep(0)}
                  className="gap-1.5"
                >
                  <ArrowLeft className="size-3.5" />
                  Back
                </Button>
                <Button
                  onClick={handleBuildPrompt}
                  disabled={!canProceedFromDescribe || buildingPrompt}
                  className="gap-2"
                >
                  {buildingPrompt ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Sparkles className="size-4" />
                  )}
                  {buildingPrompt ? "Building..." : "Build Prompt with AI"}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Prompt Review */}
          {currentStep >= 2 && (
            <div
              className={cn(
                "transition-all duration-300",
                currentStep === 2
                  ? "opacity-100"
                  : currentStep > 2
                    ? "opacity-50 pointer-events-none"
                    : "hidden"
              )}
            >
              <PromptPreview />

              {!buildingPrompt && !buildError && (
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(1)}
                    className="gap-1.5"
                  >
                    <ArrowLeft className="size-3.5" />
                    Edit description
                  </Button>
                  <Button
                    onClick={handleGenerate}
                    disabled={!canGenerate}
                    className="gap-2"
                  >
                    <Sparkles className="size-4" />
                    Generate Image
                  </Button>
                </div>
              )}

              {buildError && (
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(1)}
                    className="gap-1.5"
                  >
                    <ArrowLeft className="size-3.5" />
                    Go back
                  </Button>
                  <Button onClick={handleBuildPrompt} className="gap-2">
                    <Sparkles className="size-4" />
                    Try Again
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Generation */}
          {currentStep >= 3 && (
            <div className="transition-all duration-300">
              <GenerationProgress />

              {!generating && !generationId && (
                <div className="mt-6 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setStep(2)}
                    className="gap-1.5"
                  >
                    <ArrowLeft className="size-3.5" />
                    Edit prompt
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
