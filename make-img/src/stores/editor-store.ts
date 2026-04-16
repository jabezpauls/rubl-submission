import { create } from "zustand";
import { TemplateDefinition } from "@/types/template";

export interface Region {
  id: string;
  slotId: string;
  label: string;
  bounds: { x: number; y: number; width: number; height: number };
}

export interface CanvasPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SlotAssignment {
  slotId: string;
  imageUrl?: string;
  imageDescription?: string;
  text?: string;
  uploadId?: string;
  fontFamilyOverride?: string;
  colorOverride?: string;
  canvasPosition?: CanvasPosition;
}

export interface FreestyleOverlay {
  id: string;
  type: "text" | "rect" | "circle" | "image";
  text?: string;
  imageUrl?: string;
  uploadId?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  fontStyle?: string;
  textAlign?: "left" | "center" | "right";
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity: number;
  position: CanvasPosition;
  zIndex: number;
  visible: boolean;
}

interface EditorState {
  template: TemplateDefinition | null;
  projectId: string | null;
  slotAssignments: Record<string, SlotAssignment>;
  regions: Region[];
  isDrawingRegion: boolean;
  activeRegionSlotId: string | null;
  selectedSlotId: string | null;
  canvasScale: number;
  selectedStylePreset: string | null;
  userPromptAddition: string;
  selectedGeneratedImageUrl: string | null;

  // Freestyle overlays
  freestyleOverlays: FreestyleOverlay[];
  selectedOverlayId: string | null;

  setTemplate: (template: TemplateDefinition) => void;
  setProjectId: (id: string) => void;
  assignImageToSlot: (slotId: string, imageUrl: string, uploadId?: string) => void;
  setSlotText: (slotId: string, text: string) => void;
  setSlotImageDescription: (slotId: string, description: string) => void;
  addRegion: (region: Omit<Region, "id">) => void;
  removeRegion: (regionId: string) => void;
  setDrawingMode: (active: boolean, slotId?: string) => void;
  selectSlot: (slotId: string | null) => void;
  setCanvasScale: (scale: number) => void;
  setSlotFontFamily: (slotId: string, fontFamily: string) => void;
  setSlotColor: (slotId: string, color: string) => void;
  setSlotCanvasPosition: (slotId: string, position: CanvasPosition) => void;
  setStylePreset: (presetId: string | null) => void;
  setUserPromptAddition: (text: string) => void;
  setSelectedGeneratedImageUrl: (url: string | null) => void;
  loadEditorState: (state: Record<string, unknown>) => void;
  getEditorState: () => Record<string, unknown>;
  resetEditor: () => void;

  // Freestyle overlay actions
  addOverlay: (overlay: Omit<FreestyleOverlay, "id" | "zIndex">) => void;
  updateOverlay: (id: string, updates: Partial<FreestyleOverlay>) => void;
  removeOverlay: (id: string) => void;
  reorderOverlay: (id: string, direction: "up" | "down") => void;
  selectOverlay: (id: string | null) => void;
  duplicateOverlay: (id: string) => void;
}

let regionCounter = 0;
let overlayCounter = 0;

export const useEditorStore = create<EditorState>((set, get) => ({
  template: null,
  projectId: null,
  slotAssignments: {},
  regions: [],
  isDrawingRegion: false,
  activeRegionSlotId: null,
  selectedSlotId: null,
  canvasScale: 0.5,
  selectedStylePreset: null,
  userPromptAddition: "",
  selectedGeneratedImageUrl: null,
  freestyleOverlays: [],
  selectedOverlayId: null,

  setTemplate: (template) => set({ template }),
  setProjectId: (id) => set({ projectId: id }),

  assignImageToSlot: (slotId, imageUrl, uploadId) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, imageUrl, uploadId },
      },
    })),

  setSlotText: (slotId, text) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, text },
      },
    })),

  setSlotImageDescription: (slotId, description) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, imageDescription: description },
      },
    })),

  addRegion: (region) =>
    set((state) => ({
      regions: [
        ...state.regions,
        { ...region, id: `region-${++regionCounter}` },
      ],
    })),

  removeRegion: (regionId) =>
    set((state) => ({
      regions: state.regions.filter((r) => r.id !== regionId),
    })),

  setDrawingMode: (active, slotId) =>
    set({ isDrawingRegion: active, activeRegionSlotId: slotId || null }),

  selectSlot: (slotId) => set({ selectedSlotId: slotId }),

  setCanvasScale: (scale) => set({ canvasScale: scale }),

  setSlotFontFamily: (slotId, fontFamily) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, fontFamilyOverride: fontFamily },
      },
    })),

  setSlotColor: (slotId, color) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, colorOverride: color },
      },
    })),

  setSlotCanvasPosition: (slotId, position) =>
    set((state) => ({
      slotAssignments: {
        ...state.slotAssignments,
        [slotId]: { ...state.slotAssignments[slotId], slotId, canvasPosition: position },
      },
    })),

  setStylePreset: (presetId) => set({ selectedStylePreset: presetId }),

  setUserPromptAddition: (text) => set({ userPromptAddition: text }),

  setSelectedGeneratedImageUrl: (url) => set({ selectedGeneratedImageUrl: url }),

  // Freestyle overlay actions
  addOverlay: (overlay) =>
    set((state) => {
      const maxZ = state.freestyleOverlays.reduce((max, o) => Math.max(max, o.zIndex), 0);
      const newOverlay: FreestyleOverlay = {
        ...overlay,
        id: `overlay-${++overlayCounter}`,
        zIndex: maxZ + 1,
      };
      return {
        freestyleOverlays: [...state.freestyleOverlays, newOverlay],
        selectedOverlayId: newOverlay.id,
      };
    }),

  updateOverlay: (id, updates) =>
    set((state) => ({
      freestyleOverlays: state.freestyleOverlays.map((o) =>
        o.id === id ? { ...o, ...updates } : o
      ),
    })),

  removeOverlay: (id) =>
    set((state) => ({
      freestyleOverlays: state.freestyleOverlays.filter((o) => o.id !== id),
      selectedOverlayId: state.selectedOverlayId === id ? null : state.selectedOverlayId,
    })),

  reorderOverlay: (id, direction) =>
    set((state) => {
      const sorted = [...state.freestyleOverlays].sort((a, b) => a.zIndex - b.zIndex);
      const idx = sorted.findIndex((o) => o.id === id);
      if (idx === -1) return {};
      const swapIdx = direction === "up" ? idx + 1 : idx - 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return {};
      const tempZ = sorted[idx].zIndex;
      sorted[idx] = { ...sorted[idx], zIndex: sorted[swapIdx].zIndex };
      sorted[swapIdx] = { ...sorted[swapIdx], zIndex: tempZ };
      return { freestyleOverlays: sorted };
    }),

  selectOverlay: (id) => set({ selectedOverlayId: id }),

  duplicateOverlay: (id) =>
    set((state) => {
      const source = state.freestyleOverlays.find((o) => o.id === id);
      if (!source) return {};
      const maxZ = state.freestyleOverlays.reduce((max, o) => Math.max(max, o.zIndex), 0);
      const dup: FreestyleOverlay = {
        ...source,
        id: `overlay-${++overlayCounter}`,
        zIndex: maxZ + 1,
        position: { ...source.position, x: source.position.x + 20, y: source.position.y + 20 },
      };
      return {
        freestyleOverlays: [...state.freestyleOverlays, dup],
        selectedOverlayId: dup.id,
      };
    }),

  loadEditorState: (state) => {
    if (state.slotAssignments) set({ slotAssignments: state.slotAssignments as Record<string, SlotAssignment> });
    if (state.regions) set({ regions: state.regions as Region[] });
    if (state.selectedStylePreset) set({ selectedStylePreset: state.selectedStylePreset as string });
    if (state.userPromptAddition) set({ userPromptAddition: state.userPromptAddition as string });
    if (state.selectedGeneratedImageUrl) set({ selectedGeneratedImageUrl: state.selectedGeneratedImageUrl as string });
    if (state.freestyleOverlays) set({ freestyleOverlays: state.freestyleOverlays as FreestyleOverlay[] });
  },

  getEditorState: () => {
    const s = get();
    return {
      slotAssignments: s.slotAssignments,
      regions: s.regions,
      selectedStylePreset: s.selectedStylePreset,
      userPromptAddition: s.userPromptAddition,
      selectedGeneratedImageUrl: s.selectedGeneratedImageUrl,
      freestyleOverlays: s.freestyleOverlays,
    };
  },

  resetEditor: () =>
    set({
      template: null,
      projectId: null,
      slotAssignments: {},
      regions: [],
      isDrawingRegion: false,
      activeRegionSlotId: null,
      selectedSlotId: null,
      canvasScale: 0.5,
      selectedStylePreset: null,
      userPromptAddition: "",
      selectedGeneratedImageUrl: null,
      freestyleOverlays: [],
      selectedOverlayId: null,
    }),
}));
