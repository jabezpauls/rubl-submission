"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Star, Sparkles, TrendingUp, Calendar, Zap } from "lucide-react";
import { useAgentStore } from "@/stores/agent-store";

interface DashboardImage {
  id: string;
  s3Url: string;
  variationIdx: number;
  isFavorite: boolean;
}

interface DashboardGeneration {
  id: string;
  status: string;
  createdAt: string;
  images: DashboardImage[];
  project: { id: string; name: string } | null;
}

interface PendingActionSummary {
  id: string;
  toolName: string;
  estimatedCredits: number;
  createdAt: string;
}

function ImageGrid({ images, emptyText }: { images: DashboardImage[]; emptyText: string }) {
  if (images.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyText}</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {images.map((img) => (
        <div key={img.id} className="relative rounded-sm border overflow-hidden group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.s3Url}
            alt="Generation"
            className="w-full aspect-square object-cover"
          />
          {img.isFavorite && (
            <div className="absolute top-1.5 right-1.5">
              <Star className="size-4 text-yellow-500 fill-yellow-500" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const [generations, setGenerations] = useState<DashboardGeneration[]>([]);
  const [favorites, setFavorites] = useState<DashboardImage[]>([]);
  const [pendingActions, setPendingActions] = useState<PendingActionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const { open: openAgent, sendMessage } = useAgentStore();

  useEffect(() => {
    Promise.all([
      fetch("/api/generations?limit=12").then((r) => r.json()),
      fetch("/api/generations?favorites=true&limit=20").then((r) => r.json()),
      fetch("/api/agent/actions").then((r) => r.ok ? r.json() : []),
    ])
      .then(([gens, favGens, actions]) => {
        setGenerations(gens);
        const favImages = (favGens as DashboardGeneration[]).flatMap((g) =>
          g.images.filter((img) => img.isFavorite)
        );
        setFavorites(favImages);
        setPendingActions(actions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const recentImages = generations
    .filter((g) => g.status === "completed")
    .flatMap((g) => g.images)
    .slice(0, 12);

  const handleQuickAction = (message: string) => {
    openAgent();
    sendMessage(message);
  };

  return (
    <div className="p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Your AI marketing command center
          </p>
        </div>
        <Button onClick={() => openAgent()} className="gap-2">
          <Sparkles size={16} />
          Talk to Agent
        </Button>
      </div>

      {/* Agent Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => handleQuickAction("Suggest 3 content ideas for my brand")}
          className="text-left p-4 rounded-sm border border-border bg-card hover:bg-sidebar-accent transition-colors"
        >
          <Sparkles size={18} className="text-primary mb-2" />
          <p className="text-sm font-medium">Get Content Ideas</p>
          <p className="text-xs text-muted-foreground mt-1">AI suggests ideas based on your brand</p>
        </button>

        <button
          onClick={() => handleQuickAction("Help me plan a new marketing campaign")}
          className="text-left p-4 rounded-sm border border-border bg-card hover:bg-sidebar-accent transition-colors"
        >
          <Calendar size={18} className="text-primary mb-2" />
          <p className="text-sm font-medium">Plan a Campaign</p>
          <p className="text-xs text-muted-foreground mt-1">Create a content calendar with AI</p>
        </button>

        <button
          onClick={() => handleQuickAction("What's my content performance looking like?")}
          className="text-left p-4 rounded-sm border border-border bg-card hover:bg-sidebar-accent transition-colors"
        >
          <TrendingUp size={18} className="text-primary mb-2" />
          <p className="text-sm font-medium">Performance Report</p>
          <p className="text-xs text-muted-foreground mt-1">See how your content is doing</p>
        </button>

        <Link href="/create" className="block">
          <div className="text-left p-4 rounded-sm border border-border bg-card hover:bg-sidebar-accent transition-colors h-full">
            <Zap size={18} className="text-primary mb-2" />
            <p className="text-sm font-medium">Quick Create</p>
            <p className="text-xs text-muted-foreground mt-1">Jump into freestyle image creation</p>
          </div>
        </Link>
      </div>

      {/* Pending Actions */}
      {pendingActions.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Badge variant="default" className="text-xs">
              {pendingActions.length}
            </Badge>
            Pending Approvals
          </h2>
          <div className="space-y-2">
            {pendingActions.slice(0, 3).map((action) => (
              <div
                key={action.id}
                className="flex items-center justify-between p-3 rounded-sm border bg-card"
              >
                <div>
                  <p className="text-sm font-medium">{action.toolName.replace(/_/g, " ")}</p>
                  <p className="text-xs text-muted-foreground">
                    {action.estimatedCredits > 0 && `${action.estimatedCredits} credits · `}
                    {new Date(action.createdAt).toLocaleString()}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openAgent()}
                >
                  Review
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Favorites */}
      {!loading && favorites.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Star className="size-5 text-yellow-500 fill-yellow-500" />
              Favorites
            </h2>
          </div>
          <ImageGrid images={favorites.slice(0, 6)} emptyText="" />
        </div>
      )}

      {/* Recent Creations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Creations</h2>
          <Link href="/history">
            <Button variant="ghost" size="sm" className="text-xs">
              View All
            </Button>
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="aspect-square rounded-sm" />
            ))}
          </div>
        ) : (
          <ImageGrid
            images={recentImages}
            emptyText="No creations yet. Ask the agent to create your first image!"
          />
        )}
      </div>

      {/* Quick Start Templates */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Start — Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">YouTube Thumbnail</CardTitle>
              <CardDescription>1280 x 720</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/templates">
                <Button variant="outline" size="sm" className="w-full">
                  Create
                </Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">Instagram Post</CardTitle>
              <CardDescription>1080 x 1080</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/templates">
                <Button variant="outline" size="sm" className="w-full">
                  Create
                </Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">Marketing Poster</CardTitle>
              <CardDescription>1200 x 1628</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/templates">
                <Button variant="outline" size="sm" className="w-full">
                  Create
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
