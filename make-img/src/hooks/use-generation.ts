"use client";

import { useState, useCallback, useRef } from "react";

interface GenerationImage {
  id: string;
  url: string;
  variationIdx: number;
  isSelected: boolean;
}

export function useGeneration() {
  const [status, setStatus] = useState<"idle" | "generating" | "completed" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<GenerationImage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const generate = useCallback(
    async (params: {
      projectId: string;
      templateId: string;
      slotAssignments: Record<string, unknown>;
      stylePreset?: string;
      userPromptAddition?: string;
      variationCount?: number;
      model?: string;
      canvasScreenshot?: string;
      canvasDescription?: string;
      isFreestyle?: boolean;
    }) => {
      setStatus("generating");
      setProgress(10);
      setImages([]);
      setError("");

      try {
        const res = await fetch("/api/generations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Generation failed");
        }

        const { generationId, prompt: compiledPrompt } = await res.json();
        setPrompt(compiledPrompt);
        setProgress(20);

        // Poll for completion
        pollRef.current = setInterval(async () => {
          try {
            const pollRes = await fetch(`/api/generations/${generationId}`);
            const data = await pollRes.json();

            if (data.status === "completed") {
              if (pollRef.current) clearInterval(pollRef.current);
              setImages(data.images);
              setProgress(100);
              setStatus("completed");
            } else if (data.status === "error") {
              if (pollRef.current) clearInterval(pollRef.current);
              setError(data.errorMessage || "Generation failed");
              setStatus("error");
            } else {
              const pct =
                20 +
                (data.completedCount / data.variationCount) * 80;
              setProgress(Math.round(pct));
              if (data.images?.length > 0) {
                setImages(data.images);
              }
            }
          } catch {
            // Keep polling on transient errors
          }
        }, 2000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Generation failed");
        setStatus("error");
      }
    },
    []
  );

  const reset = useCallback(() => {
    if (pollRef.current) clearInterval(pollRef.current);
    setStatus("idle");
    setProgress(0);
    setImages([]);
    setPrompt("");
    setError("");
  }, []);

  return { status, progress, images, prompt, error, generate, reset };
}
