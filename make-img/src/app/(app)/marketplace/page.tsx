"use client";

import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, LayoutGrid } from "lucide-react";

interface MarketplaceTemplate {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category: string;
  thumbnail: string | null;
  tags: string[];
  canvasWidth: number;
  canvasHeight: number;
  usageCount: number;
  creatorId: string | null;
}

const CATEGORIES = [
  { id: "", label: "All" },
  { id: "social", label: "Social Media" },
  { id: "marketing", label: "Marketing" },
  { id: "print", label: "Print" },
  { id: "custom", label: "Community" },
];

const SORT_OPTIONS = [
  { id: "popular", label: "Most Popular" },
  { id: "newest", label: "Newest" },
  { id: "name", label: "A-Z" },
];

export default function MarketplacePage() {
  const [templates, setTemplates] = useState<MarketplaceTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("popular");
  const [total, setTotal] = useState(0);

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    params.set("sort", sort);

    const res = await fetch(`/api/marketplace?${params}`);
    if (res.ok) {
      const data = await res.json();
      setTemplates(data.templates);
      setTotal(data.total);
    }
    setLoading(false);
  }, [query, category, sort]);

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold">Template Marketplace</h1>
        <p className="text-muted-foreground mt-1">
          Browse and use templates created by the community
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates..."
            className="pl-9 text-sm"
          />
        </div>
        <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              size="sm"
              variant={category === cat.id ? "default" : "outline"}
              className="text-xs"
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="text-sm border rounded px-2 py-1 bg-background"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-muted-foreground">{total} templates found</p>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : templates.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <LayoutGrid className="size-10 mx-auto mb-3 opacity-50" />
          <p>No templates found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {templates.map((t) => (
            <div
              key={t.id}
              className="border rounded-lg overflow-hidden hover:border-foreground transition-colors group"
            >
              <div
                className="bg-muted flex items-center justify-center"
                style={{ aspectRatio: `${t.canvasWidth}/${t.canvasHeight}`, maxHeight: 200 }}
              >
                {t.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.thumbnail} alt={t.name} className="w-full h-full object-cover" />
                ) : (
                  <LayoutGrid className="size-8 text-muted-foreground" />
                )}
              </div>
              <div className="p-3 space-y-1">
                <h3 className="font-medium text-sm truncate">{t.name}</h3>
                {t.description && (
                  <p className="text-xs text-muted-foreground line-clamp-2">{t.description}</p>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-muted-foreground">
                    {t.canvasWidth}x{t.canvasHeight}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t.usageCount} uses
                  </span>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {t.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
