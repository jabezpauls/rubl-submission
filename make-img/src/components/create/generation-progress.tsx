"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useFreestyleStore } from "@/stores/freestyle-store";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, XCircle, ExternalLink } from "lucide-react";

export function GenerationProgress() {
  const router = useRouter();
  const {
    generationId,
    projectId,
    generating,
    generationError,
    setGenerating,
    setGenerationError,
  } = useFreestyleStore();

  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"generating" | "completed" | "error">("generating");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!generationId) return;

    const poll = async () => {
      try {
        const res = await fetch(`/api/generations/${generationId}`);
        if (!res.ok) return;

        const data = await res.json();
        const completed = data.completedCount || 0;
        const total = data.variationCount || 1;
        const pct = Math.round((completed / total) * 100);
        setProgress(pct);

        if (data.status === "completed") {
          setStatus("completed");
          setProgress(100);
          setGenerating(false);

          if (pollRef.current) {
            clearInterval(pollRef.current);
            pollRef.current = null;
          }

          // Auto-redirect after short delay
          setTimeout(() => {
            if (projectId) {
              router.push(`/editor/${projectId}`);
            }
          }, 1200);
        } else if (data.status === "error") {
          setStatus("error");
          setGenerationError(data.errorMessage || "Generation failed");
          if (pollRef.current) {
            clearInterval(pollRef.current);
            pollRef.current = null;
          }
        }
      } catch {
        // Silent retry
      }
    };

    poll();
    pollRef.current = setInterval(poll, 2000);

    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, [generationId, projectId, router, setGenerating, setGenerationError]);

  return (
    <div className="space-y-6">
      {/* Status Card */}
      <div className="rounded-xl border border-border bg-background p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          {status === "generating" && (
            <div className="size-10 rounded-full bg-muted flex items-center justify-center">
              <Loader2 className="size-5 text-muted-foreground animate-spin" />
            </div>
          )}
          {status === "completed" && (
            <div className="size-10 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="size-5 text-emerald-600" />
            </div>
          )}
          {status === "error" && (
            <div className="size-10 rounded-full bg-red-100 flex items-center justify-center">
              <XCircle className="size-5 text-destructive" />
            </div>
          )}

          <div>
            <p className="text-sm font-semibold text-foreground">
              {status === "generating" && "Generating your image..."}
              {status === "completed" && "Generation complete!"}
              {status === "error" && "Generation failed"}
            </p>
            <p className="text-xs text-muted-foreground">
              {status === "generating" && "This usually takes 15-30 seconds"}
              {status === "completed" && "Redirecting to editor..."}
              {status === "error" && (generationError || "Something went wrong")}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{progress}%</span>
            {status === "generating" && <span>Processing...</span>}
          </div>
        </div>

        {/* Actions */}
        {status === "completed" && projectId && (
          <Button
            onClick={() => router.push(`/editor/${projectId}`)}
            className="w-full gap-2"
          >
            Open in Editor
            <ExternalLink className="size-3.5" />
          </Button>
        )}

        {status === "error" && (
          <p className="text-xs text-muted-foreground text-center">
            Go back to edit your prompt and try again.
          </p>
        )}
      </div>
    </div>
  );
}
