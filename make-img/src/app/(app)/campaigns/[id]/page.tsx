"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FORMAT_PRESETS } from "@/lib/format-presets";
import { Plus, Check, Minus } from "lucide-react";

interface CampaignProject {
  id: string;
  name: string;
  template: { name: string; canvasWidth: number; canvasHeight: number };
  generations: Array<{
    images: Array<{ s3Url: string }>;
  }>;
}

interface CampaignDetail {
  id: string;
  name: string;
  description: string | null;
  status: string;
  projects: CampaignProject[];
}

export default function CampaignDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [campaign, setCampaign] = useState<CampaignDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/campaigns/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setCampaign(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!campaign) {
    return <div className="p-6">Campaign not found.</div>;
  }

  // Coverage checker: which formats are covered?
  const coveredFormats = new Set<string>();
  for (const project of campaign.projects) {
    const match = FORMAT_PRESETS.find(
      (p) =>
        p.width === project.template.canvasWidth &&
        p.height === project.template.canvasHeight
    );
    if (match) coveredFormats.add(match.id);
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">{campaign.name}</h1>
        {campaign.description && (
          <p className="text-muted-foreground mt-1">{campaign.description}</p>
        )}
      </div>

      {/* Coverage Checker */}
      <div className="border rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-semibold">Platform Coverage</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {FORMAT_PRESETS.map((format) => {
            const covered = coveredFormats.has(format.id);
            return (
              <div
                key={format.id}
                className={`flex items-center gap-2 p-2.5 rounded-lg border text-sm ${
                  covered
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-muted/50 border-border text-muted-foreground"
                }`}
              >
                {covered ? (
                  <Check className="size-4 shrink-0" />
                ) : (
                  <Minus className="size-4 shrink-0" />
                )}
                <span className="truncate">{format.name}</span>
              </div>
            );
          })}
        </div>
        {coveredFormats.size < FORMAT_PRESETS.length && (
          <Link href="/create">
            <Button size="sm" variant="outline" className="gap-1.5 text-xs">
              <Plus className="size-3" />
              Create Missing Formats
            </Button>
          </Link>
        )}
      </div>

      {/* Projects */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold">Campaign Projects</h2>
        {campaign.projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No projects in this campaign yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {campaign.projects.map((project) => {
              const thumbnail = project.generations[0]?.images[0]?.s3Url;
              return (
                <Link
                  key={project.id}
                  href={`/editor/${project.id}`}
                  className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  {thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnail}
                      alt={project.name}
                      className="w-full aspect-video object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-video bg-muted flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">No preview</span>
                    </div>
                  )}
                  <div className="p-2">
                    <span className="text-sm font-medium truncate block">{project.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {project.template.canvasWidth}x{project.template.canvasHeight}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
