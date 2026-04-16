"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Trash2, Star, Wand2 } from "lucide-react";
import { GenerateBrandKitModal } from "@/components/brand-kit/generate-modal";

interface BrandKit {
  id: string;
  name: string;
  isDefault: boolean;
  logoUrl: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  accentColor: string | null;
  colorPalette: string[];
  primaryFont: string | null;
  secondaryFont: string | null;
  voiceTone: string | null;
  brandKeywords: string[];
}

const FONT_OPTIONS = [
  "Inter", "Roboto", "Open Sans", "Montserrat", "Lato", "Poppins",
  "Playfair Display", "Merriweather", "Oswald", "Raleway",
  "Impact", "Arial Black", "Georgia", "Helvetica",
];

function ColorSwatch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded border cursor-pointer"
        />
        <Input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="text-sm h-10 font-mono w-28"
        />
      </div>
    </div>
  );
}

function BrandKitEditor({
  kit,
  onSave,
  onDelete,
}: {
  kit: BrandKit;
  onSave: (id: string, data: Partial<BrandKit>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [form, setForm] = useState<BrandKit>(kit);
  const [saving, setSaving] = useState(false);
  const [keywordInput, setKeywordInput] = useState("");

  const handleSave = useCallback(async () => {
    setSaving(true);
    await onSave(form.id, form);
    setSaving(false);
  }, [form, onSave]);

  return (
    <div className="border rounded-lg p-6 space-y-6 bg-background">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="text-lg font-semibold h-10 w-64"
          />
          {form.isDefault && (
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Star className="size-3 fill-current" /> Default
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {!form.isDefault && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setForm({ ...form, isDefault: true });
                onSave(form.id, { isDefault: true });
              }}
            >
              Set as Default
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={() => onDelete(form.id)}>
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Brand Colors</h3>
        <div className="flex flex-wrap gap-4">
          <ColorSwatch
            label="Primary"
            value={form.primaryColor}
            onChange={(v) => setForm({ ...form, primaryColor: v })}
          />
          <ColorSwatch
            label="Secondary"
            value={form.secondaryColor}
            onChange={(v) => setForm({ ...form, secondaryColor: v })}
          />
          <ColorSwatch
            label="Accent"
            value={form.accentColor}
            onChange={(v) => setForm({ ...form, accentColor: v })}
          />
        </div>
      </div>

      {/* Fonts */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Fonts</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Primary Font</label>
            <select
              value={form.primaryFont || ""}
              onChange={(e) => setForm({ ...form, primaryFont: e.target.value || null })}
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Select font...</option>
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Secondary Font</label>
            <select
              value={form.secondaryFont || ""}
              onChange={(e) => setForm({ ...form, secondaryFont: e.target.value || null })}
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Select font...</option>
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Voice & Keywords */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Brand Voice</h3>
        <Textarea
          value={form.voiceTone || ""}
          onChange={(e) => setForm({ ...form, voiceTone: e.target.value })}
          placeholder="e.g. Professional yet approachable, modern and innovative, warm and friendly"
          rows={2}
          className="text-sm resize-none"
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Brand Keywords</h3>
        <div className="flex flex-wrap gap-2 mb-2">
          {form.brandKeywords.map((kw, i) => (
            <span
              key={i}
              className="text-xs bg-muted px-2.5 py-1 rounded-full flex items-center gap-1"
            >
              {kw}
              <button
                className="text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setForm({
                    ...form,
                    brandKeywords: form.brandKeywords.filter((_, j) => j !== i),
                  })
                }
              >
                &times;
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            placeholder="Add keyword..."
            className="text-sm h-9"
            onKeyDown={(e) => {
              if (e.key === "Enter" && keywordInput.trim()) {
                setForm({
                  ...form,
                  brandKeywords: [...form.brandKeywords, keywordInput.trim()],
                });
                setKeywordInput("");
              }
            }}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (keywordInput.trim()) {
                setForm({
                  ...form,
                  brandKeywords: [...form.brandKeywords, keywordInput.trim()],
                });
                setKeywordInput("");
              }
            }}
          >
            Add
          </Button>
        </div>
      </div>

      <Button onClick={handleSave} disabled={saving} className="w-full">
        {saving ? "Saving..." : "Save Brand Kit"}
      </Button>
    </div>
  );
}

export default function BrandKitPage() {
  const [kits, setKits] = useState<BrandKit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  const fetchKits = useCallback(async () => {
    const res = await fetch("/api/brand-kit");
    if (res.ok) setKits(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchKits();
  }, [fetchKits]);

  const createKit = useCallback(async () => {
    const res = await fetch("/api/brand-kit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New Brand Kit", isDefault: kits.length === 0 }),
    });
    if (res.ok) fetchKits();
  }, [kits.length, fetchKits]);

  const saveKit = useCallback(
    async (id: string, data: Partial<BrandKit>) => {
      await fetch(`/api/brand-kit/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      fetchKits();
    },
    [fetchKits]
  );

  const deleteKit = useCallback(
    async (id: string) => {
      await fetch(`/api/brand-kit/${id}`, { method: "DELETE" });
      fetchKits();
    },
    [fetchKits]
  );

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Brand Kit</h1>
          <p className="text-muted-foreground mt-1">
            Define your brand identity to auto-inject into every generation
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowGenerateModal(true)}
            className="gap-1.5"
          >
            <Wand2 className="size-4" />
            Generate from website
          </Button>
          <Button onClick={createKit} className="gap-1.5">
            <Plus className="size-4" />
            New Brand Kit
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : kits.length === 0 ? (
        <div className="border rounded-lg p-12 text-center space-y-4">
          <p className="text-muted-foreground">
            No brand kits yet. Create one to maintain brand consistency across all your designs.
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            <Button
              variant="outline"
              onClick={() => setShowGenerateModal(true)}
              className="gap-1.5"
            >
              <Wand2 className="size-4" />
              Generate from website
            </Button>
            <Button onClick={createKit} className="gap-1.5">
              <Plus className="size-4" />
              Create Your First Brand Kit
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {kits.map((kit) => (
            <BrandKitEditor
              key={kit.id}
              kit={kit}
              onSave={saveKit}
              onDelete={deleteKit}
            />
          ))}
        </div>
      )}

      <GenerateBrandKitModal
        open={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        onSaved={fetchKits}
      />
    </div>
  );
}
