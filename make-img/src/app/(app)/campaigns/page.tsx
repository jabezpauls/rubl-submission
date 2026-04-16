"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, FolderOpen, Trash2 } from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  description: string | null;
  status: string;
  createdAt: string;
  _count: { projects: number };
}

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchCampaigns = useCallback(async () => {
    const res = await fetch("/api/campaigns");
    if (res.ok) setCampaigns(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchCampaigns(); }, [fetchCampaigns]);

  const handleCreate = async () => {
    if (!name.trim()) return;
    await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), description: description.trim() || null }),
    });
    setName("");
    setDescription("");
    setShowCreate(false);
    fetchCampaigns();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/campaigns/${id}`, { method: "DELETE" });
    fetchCampaigns();
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Campaigns</h1>
          <p className="text-muted-foreground mt-1">
            Organize your projects into marketing campaigns
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="gap-1.5">
          <Plus className="size-4" />
          New Campaign
        </Button>
      </div>

      {showCreate && (
        <div className="border rounded-lg p-4 space-y-3 bg-background">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Campaign name"
            className="text-sm"
          />
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            rows={2}
            className="text-sm resize-none"
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleCreate} disabled={!name.trim()}>
              Create
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="border rounded-lg p-12 text-center space-y-4">
          <FolderOpen className="size-12 text-muted-foreground mx-auto" />
          <p className="text-muted-foreground">
            No campaigns yet. Create one to organize your design projects.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((c) => (
            <Link
              key={c.id}
              href={`/campaigns/${c.id}`}
              className="flex items-center justify-between border rounded-lg p-4 hover:shadow-md transition-shadow bg-background"
            >
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                {c.description && (
                  <p className="text-sm text-muted-foreground mt-0.5">{c.description}</p>
                )}
                <div className="flex gap-3 mt-2">
                  <span className="text-xs text-muted-foreground">
                    {c._count.projects} project{c._count.projects !== 1 ? "s" : ""}
                  </span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    c.status === "active" ? "bg-emerald-100 text-emerald-700" :
                    c.status === "completed" ? "bg-blue-100 text-blue-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {c.status}
                  </span>
                </div>
              </div>
              <button
                className="p-2 text-muted-foreground hover:text-destructive"
                onClick={(e) => {
                  e.preventDefault();
                  handleDelete(c.id);
                }}
              >
                <Trash2 className="size-4" />
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
