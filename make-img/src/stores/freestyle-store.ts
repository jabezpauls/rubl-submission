import { create } from "zustand";
import type { FormatPreset } from "@/lib/format-presets";
import type { PromptBuildResult } from "@/lib/freestyle-prompt-builder";

export interface ReferenceImage {
  uploadId: string;
  url: string;
  filename: string;
  purpose: "product" | "style" | "brand-asset" | "background" | "other";
  description: string;
}

interface FreestyleState {
  // Step tracking
  currentStep: number;

  // Format selection
  selectedFormat: FormatPreset | null;

  // Description + images
  description: string;
  referenceImages: ReferenceImage[];

  // Prompt building
  craftedPrompt: string;
  promptMetadata: PromptBuildResult | null;
  buildingPrompt: boolean;
  buildError: string | null;

  // Style
  selectedStyle: string | null;

  // Generation
  generating: boolean;
  generationId: string | null;
  projectId: string | null;
  generationError: string | null;

  // Actions
  setStep: (step: number) => void;
  setSelectedStyle: (id: string | null) => void;
  setFormat: (format: FormatPreset) => void;
  setDescription: (desc: string) => void;
  addReferenceImage: (img: Omit<ReferenceImage, "purpose" | "description">) => void;
  removeReferenceImage: (uploadId: string) => void;
  setImagePurpose: (uploadId: string, purpose: ReferenceImage["purpose"]) => void;
  setImageDescription: (uploadId: string, desc: string) => void;
  setCraftedPrompt: (prompt: string) => void;
  setPromptMetadata: (meta: PromptBuildResult) => void;
  setBuildingPrompt: (val: boolean) => void;
  setBuildError: (error: string | null) => void;
  setGenerating: (val: boolean) => void;
  setGenerationId: (id: string | null) => void;
  setProjectId: (id: string | null) => void;
  setGenerationError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  currentStep: 0,
  selectedFormat: null,
  description: "",
  referenceImages: [],
  craftedPrompt: "",
  promptMetadata: null,
  buildingPrompt: false,
  buildError: null,
  generating: false,
  generationId: null,
  projectId: null,
  selectedStyle: null,
  generationError: null,
};

export const useFreestyleStore = create<FreestyleState>((set) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),

  setFormat: (format) => set({ selectedFormat: format, currentStep: 1 }),

  setSelectedStyle: (id) => set({ selectedStyle: id }),

  setDescription: (desc) => set({ description: desc }),

  addReferenceImage: (img) =>
    set((state) => ({
      referenceImages: [
        ...state.referenceImages,
        { ...img, purpose: "product" as const, description: "" },
      ],
    })),

  removeReferenceImage: (uploadId) =>
    set((state) => ({
      referenceImages: state.referenceImages.filter((r) => r.uploadId !== uploadId),
    })),

  setImagePurpose: (uploadId, purpose) =>
    set((state) => ({
      referenceImages: state.referenceImages.map((r) =>
        r.uploadId === uploadId ? { ...r, purpose } : r
      ),
    })),

  setImageDescription: (uploadId, desc) =>
    set((state) => ({
      referenceImages: state.referenceImages.map((r) =>
        r.uploadId === uploadId ? { ...r, description: desc } : r
      ),
    })),

  setCraftedPrompt: (prompt) => set({ craftedPrompt: prompt }),

  setPromptMetadata: (meta) =>
    set({ promptMetadata: meta, craftedPrompt: meta.prompt, buildingPrompt: false }),

  setBuildingPrompt: (val) => set({ buildingPrompt: val, buildError: null }),

  setBuildError: (error) => set({ buildError: error, buildingPrompt: false }),

  setGenerating: (val) => set({ generating: val, generationError: null }),

  setGenerationId: (id) => set({ generationId: id }),

  setProjectId: (id) => set({ projectId: id }),

  setGenerationError: (error) => set({ generationError: error, generating: false }),

  reset: () => set(initialState),
}));
