"use client";

import { useState, useCallback, useEffect } from "react";

export interface GenerationHistoryImage {
  id: string;
  s3Url: string;
  variationIdx: number;
  isFavorite?: boolean;
}

export interface GenerationHistoryItem {
  id: string;
  status: string;
  prompt: string;
  model: string;
  stylePreset: string | null;
  variationCount: number;
  completedCount: number;
  createdAt: string;
  images: GenerationHistoryImage[];
}

export function useGenerationHistory(projectId: string) {
  const [generations, setGenerations] = useState<GenerationHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/generations?projectId=${projectId}`);
      if (res.ok) {
        const data = await res.json();
        setGenerations(data);
      }
    } catch (err) {
      console.error("Failed to fetch generation history:", err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { generations, loading, refresh };
}
