"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/stores/editor-store";
import { Save, RotateCcw, Clock } from "lucide-react";

interface VersionItem {
  id: string;
  version: number;
  label: string;
  thumbnailUrl: string | null;
  createdAt: string;
}

export function VersionTimeline({ projectId }: { projectId: string }) {
  const [versions, setVersions] = useState<VersionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [label, setLabel] = useState("");
  const { getEditorState, loadEditorState } = useEditorStore();

  const fetchVersions = useCallback(async () => {
    const res = await fetch(`/api/projects/${projectId}/versions`);
    if (res.ok) setVersions(await res.json());
    setLoading(false);
  }, [projectId]);

  useEffect(() => { fetchVersions(); }, [fetchVersions]);

  const saveVersion = useCallback(async () => {
    setSaving(true);
    const editorState = getEditorState();
    await fetch(`/api/projects/${projectId}/versions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: label.trim() || undefined,
        editorState,
      }),
    });
    setLabel("");
    setSaving(false);
    fetchVersions();
  }, [projectId, label, getEditorState, fetchVersions]);

  const restoreVersion = useCallback(async (version: VersionItem) => {
    const res = await fetch(`/api/projects/${projectId}/versions`);
    if (!res.ok) return;
    const allVersions = await res.json();
    const target = allVersions.find((v: { id: string }) => v.id === version.id);
    if (target?.editorState) {
      loadEditorState(target.editorState);
    }
  }, [projectId, loadEditorState]);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Version label (optional)"
          className="text-xs h-8 flex-1"
        />
        <Button
          size="sm"
          className="text-xs h-8 gap-1 shrink-0"
          onClick={saveVersion}
          disabled={saving}
        >
          <Save className="size-3" />
          {saving ? "Saving..." : "Save"}
        </Button>
      </div>

      {loading ? (
        <p className="text-xs text-muted-foreground">Loading versions...</p>
      ) : versions.length === 0 ? (
        <p className="text-xs text-muted-foreground">No versions saved yet.</p>
      ) : (
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {versions.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between p-2 rounded border text-xs hover:bg-muted/50"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Clock className="size-3 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <span className="font-medium truncate block">{v.label}</span>
                  <span className="text-muted-foreground">
                    {new Date(v.createdAt).toLocaleString(undefined, {
                      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-xs h-6 px-2"
                onClick={() => restoreVersion(v)}
              >
                <RotateCcw className="size-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
