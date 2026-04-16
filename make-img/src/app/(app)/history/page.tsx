"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface GenerationItem {
  id: string;
  prompt: string;
  model: string;
  status: string;
  variationCount: number;
  completedCount: number;
  createdAt: string;
  images: { id: string; s3Url: string; variationIdx: number }[];
}

export default function HistoryPage() {
  const [generations, setGenerations] = useState<GenerationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/generations")
      .then((r) => r.json())
      .then((data) => {
        setGenerations(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <h1 className="text-2xl font-bold">Generation History</h1>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Generation History</h1>

      {generations.length === 0 ? (
        <p className="text-muted-foreground">No generations yet. Create one from the editor.</p>
      ) : (
        <div className="space-y-4">
          {generations.map((gen) => (
            <Card key={gen.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">
                    {new Date(gen.createdAt).toLocaleDateString()} -{" "}
                    {new Date(gen.createdAt).toLocaleTimeString()}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Badge variant={gen.status === "completed" ? "default" : "secondary"}>
                      {gen.status}
                    </Badge>
                    <Badge variant="outline">{gen.model}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {gen.prompt}
                </p>
                {gen.images.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {gen.images.map((img) => (
                      <a
                        key={img.id}
                        href={img.s3Url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={img.s3Url}
                          alt={`Variation ${img.variationIdx + 1}`}
                          className="h-24 w-auto rounded border hover:shadow-md transition-shadow"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
