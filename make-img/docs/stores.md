# Stores & State Management

Client-side state is managed with Zustand 5. All stores are in `src/stores/`.

## freestyle-store.ts

Manages the 4-step freestyle creation wizard.

```typescript
interface FreestyleStore {
  // Wizard navigation
  currentStep: number;          // 0: format, 1: references+style, 2: prompt preview, 3: generating

  // Step 0: Format selection
  selectedFormat: FormatPreset | null;

  // Step 1: Description & references
  description: string;
  referenceImages: ReferenceImage[];  // { id, url, file, purpose }
  selectedStyle: string | null;       // Style preset ID

  // Step 2: AI-crafted prompt
  craftedPrompt: string;
  promptMetadata: PromptBuildResult | null;  // colorPalette, compositionNotes, etc.
  buildingPrompt: boolean;
  buildError: string | null;

  // Step 3: Generation
  generating: boolean;
  generationId: string | null;
  projectId: string | null;
  generationError: string | null;

  // Actions
  setStep(step: number): void;
  setFormat(format: FormatPreset): void;
  setDescription(desc: string): void;
  addReferenceImage(image: ReferenceImage): void;
  removeReferenceImage(id: string): void;
  setSelectedStyle(id: string | null): void;
  setCraftedPrompt(prompt: string): void;
  setPromptMetadata(metadata: PromptBuildResult | null): void;
  setBuildingPrompt(building: boolean): void;
  setBuildError(error: string | null): void;
  setGenerating(generating: boolean): void;
  setGenerationId(id: string | null): void;
  setProjectId(id: string | null): void;
  setGenerationError(error: string | null): void;
  reset(): void;
}
```

**Usage**: `src/app/(app)/create/page.tsx` and all create/* components.

## editor-store.ts

Manages the canvas editor state including template, slot assignments, and freestyle overlays.

```typescript
interface EditorStore {
  // Project context
  template: TemplateDefinition | null;
  projectId: string | null;

  // Slot assignments (template-based mode)
  slotAssignments: Record<string, SlotAssignment>;
  // SlotAssignment: { imageUrl?, text?, fontFamily?, colorOverride?, canvasPosition?, regions? }

  // Region drawing for image cropping
  regions: Region[];
  isDrawingRegion: boolean;
  activeRegionSlotId: string | null;

  // Selection
  selectedSlotId: string | null;
  selectedOverlayId: string | null;
  selectedGeneratedImageUrl: string | null;

  // Canvas
  canvasScale: number;

  // Style
  selectedStylePreset: string | null;
  userPromptAddition: string;

  // Freestyle overlays (text, shapes, images added to canvas)
  freestyleOverlays: FreestyleOverlay[];
  // FreestyleOverlay: { id, type: "text"|"rect"|"circle"|"image", x, y, width, height, ... }

  // Actions
  assignImageToSlot(slotId: string, imageUrl: string): void;
  setSlotText(slotId: string, text: string): void;
  addOverlay(overlay: FreestyleOverlay): void;
  updateOverlay(id: string, updates: Partial<FreestyleOverlay>): void;
  removeOverlay(id: string): void;
  reorderOverlay(id: string, direction: "up" | "down"): void;
  duplicateOverlay(id: string): void;
  loadEditorState(state: any): void;
  // ... more actions
}
```

**Usage**: `src/app/(app)/editor/[projectId]/page.tsx` and all editor/* components.

## batch-store.ts

Manages batch generation parametric matrix configuration.

```typescript
interface BatchStore {
  name: string;
  basePrompt: string;
  headlines: string[];        // List of headline variations
  colorSchemes: string[];     // List of color scheme descriptions
  formatIds: string[];        // List of format preset IDs
  variations: BatchVariation[];  // Computed matrix
  batchJobId: string | null;
  isRunning: boolean;

  // Actions
  setName(name: string): void;
  setBasePrompt(prompt: string): void;
  setHeadlines(headlines: string[]): void;
  setColorSchemes(schemes: string[]): void;
  setFormatIds(ids: string[]): void;
  updateVariation(index: number, updates: Partial<BatchVariation>): void;
  setBatchJobId(id: string | null): void;
  setIsRunning(running: boolean): void;
  reset(): void;
}
```

**Usage**: `src/app/(app)/batch/page.tsx`

## resize-store.ts

Manages multi-format resize operations.

```typescript
interface ResizeStore {
  sourceImageUrl: string | null;
  targets: ResizeTarget[];  // { formatId, name, width, height, status, resultUrl }
  batchId: string | null;
  isResizing: boolean;

  // Actions
  setSourceImage(url: string): void;
  setTargets(targets: ResizeTarget[]): void;
  updateTarget(formatId: string, updates: Partial<ResizeTarget>): void;
  setBatchId(id: string | null): void;
  setIsResizing(resizing: boolean): void;
  reset(): void;
}
```

**Usage**: `src/components/editor/resize-panel.tsx`

## edit-store.ts

Manages conversational image editing state.

```typescript
interface EditStore {
  sourceImageUrl: string | null;
  conversation: Array<{ role: "user" | "assistant"; message: string; imageUrl?: string }>;

  // Actions
  setSourceImage(url: string): void;
  addMessage(message: { role: string; message: string; imageUrl?: string }): void;
  reset(): void;
}
```

**Usage**: `src/components/editor/edit-chat.tsx`

## State Flow

```
FreestyleStore (create page)
    │ generates projectId + generationId
    ▼
EditorStore (editor page)
    │ loads project state, manages canvas
    │ triggers new generations
    ▼
ResizeStore (resize panel within editor)
    │ takes generated image, produces resized versions
    ▼
EditStore (edit chat within editor)
    │ takes generated image, iterates with conversation
```

All stores are independent Zustand stores (no cross-store dependencies). They communicate through URL navigation (e.g., freestyle store sets projectId, then redirects to `/editor/[projectId]`).
