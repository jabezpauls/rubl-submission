"use client";

import { STYLE_LIBRARY, STYLE_CATEGORIES, type StylePresetItem } from "@/lib/style-library";
import { useFreestyleStore } from "@/stores/freestyle-store";
import { cn } from "@/lib/utils";

function StyleCard({
  style,
  selected,
  onSelect,
}: {
  style: StylePresetItem;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      className={cn(
        "flex items-start gap-3 rounded-lg border-2 bg-background p-3 text-left transition-all duration-200 hover:shadow-md cursor-pointer",
        selected
          ? "border-foreground shadow-md ring-1 ring-foreground/5"
          : "border-border hover:border-border"
      )}
      onClick={onSelect}
    >
      <span className="text-2xl shrink-0 mt-0.5">{style.thumbnail}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">{style.name}</span>
          {selected && (
            <svg className="size-4 text-foreground shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{style.description}</p>
      </div>
    </button>
  );
}

export function StylePicker() {
  const { selectedStyle, setSelectedStyle } = useFreestyleStore();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-foreground tracking-tight">
          Choose a style
          <span className="text-sm font-normal text-muted-foreground ml-2">(optional)</span>
        </h2>
        <p className="text-sm text-muted-foreground">
          Select a visual style to guide the AI generation
        </p>
      </div>

      {selectedStyle && (
        <button
          className="text-xs text-muted-foreground hover:text-foreground underline"
          onClick={() => setSelectedStyle(null)}
        >
          Clear selection
        </button>
      )}

      {STYLE_CATEGORIES.map((cat) => {
        const styles = STYLE_LIBRARY.filter((s) => s.category === cat.id);
        if (styles.length === 0) return null;
        return (
          <div key={cat.id} className="space-y-2">
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {cat.label}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {styles.map((style) => (
                <StyleCard
                  key={style.id}
                  style={style}
                  selected={selectedStyle === style.id}
                  onSelect={() => setSelectedStyle(selectedStyle === style.id ? null : style.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
