"use client";

import { FORMAT_PRESETS, FORMAT_CATEGORIES, type FormatPreset } from "@/lib/format-presets";
import { useFreestyleStore } from "@/stores/freestyle-store";
import { cn } from "@/lib/utils";
import {
  Square,
  Smartphone,
  FileText,
  Monitor,
  Hash,
  Briefcase,
  Pin,
  Play,
  Mail,
  Printer,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  square: Square,
  smartphone: Smartphone,
  "file-text": FileText,
  monitor: Monitor,
  hash: Hash,
  briefcase: Briefcase,
  pin: Pin,
  play: Play,
  mail: Mail,
  printer: Printer,
};

function AspectPreview({ width, height }: { width: number; height: number }) {
  const maxH = 64;
  const maxW = 80;
  const ratio = width / height;

  let w: number, h: number;
  if (ratio >= 1) {
    w = maxW;
    h = maxW / ratio;
  } else {
    h = maxH;
    w = maxH * ratio;
  }

  return (
    <div className="flex items-center justify-center h-20">
      <div
        className="rounded-sm border-2 border-dashed border-current opacity-30 transition-all duration-300 group-data-[selected=true]:opacity-60 group-data-[selected=true]:border-solid"
        style={{ width: `${w}px`, height: `${h}px` }}
      />
    </div>
  );
}

function FormatCard({
  preset,
  selected,
  onSelect,
}: {
  preset: FormatPreset;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = iconMap[preset.icon] || Square;

  return (
    <button
      data-selected={selected}
      className={cn(
        "group relative flex flex-col items-center gap-3 rounded-xl border-2 bg-background p-5 text-center transition-all duration-200 hover:shadow-md cursor-pointer",
        selected
          ? "border-foreground shadow-md ring-1 ring-foreground/5"
          : "border-border hover:border-border"
      )}
      onClick={onSelect}
    >
      {selected && (
        <div className="absolute top-2.5 right-2.5 size-5 rounded-full bg-foreground flex items-center justify-center">
          <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      <AspectPreview width={preset.width} height={preset.height} />

      <div className="space-y-1">
        <div className="flex items-center justify-center gap-1.5">
          <Icon className="size-3.5 text-muted-foreground" />
          <span className="text-sm font-semibold text-foreground">{preset.name}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {preset.width} x {preset.height}
        </p>
        <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground tracking-wide uppercase">
          {preset.aspectLabel}
        </span>
      </div>
    </button>
  );
}

export function FormatPicker() {
  const { selectedFormat, setFormat } = useFreestyleStore();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-foreground tracking-tight">
          Choose a format
        </h2>
        <p className="text-sm text-muted-foreground">
          Select the canvas size for your creation
        </p>
      </div>

      {FORMAT_CATEGORIES.map((cat) => {
        const presets = FORMAT_PRESETS.filter((p) => p.category === cat.id);
        if (presets.length === 0) return null;
        return (
          <div key={cat.id} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {cat.label}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {presets.map((preset) => (
                <FormatCard
                  key={preset.id}
                  preset={preset}
                  selected={selectedFormat?.id === preset.id}
                  onSelect={() => setFormat(preset)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
