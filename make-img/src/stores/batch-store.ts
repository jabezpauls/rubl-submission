import { create } from "zustand";

export interface BatchVariation {
  id: string;
  headline: string;
  colorScheme: string;
  formatId: string;
  status: "pending" | "generating" | "completed" | "error";
  resultUrl?: string;
  generationId?: string;
}

interface BatchStore {
  name: string;
  basePrompt: string;
  headlines: string[];
  colorSchemes: string[];
  formatIds: string[];
  variations: BatchVariation[];
  batchJobId: string | null;
  isRunning: boolean;

  setName: (name: string) => void;
  setBasePrompt: (prompt: string) => void;
  setHeadlines: (headlines: string[]) => void;
  setColorSchemes: (schemes: string[]) => void;
  setFormatIds: (ids: string[]) => void;
  setVariations: (variations: BatchVariation[]) => void;
  updateVariation: (id: string, updates: Partial<BatchVariation>) => void;
  setBatchJobId: (id: string) => void;
  setRunning: (running: boolean) => void;
  reset: () => void;
}

export const useBatchStore = create<BatchStore>((set) => ({
  name: "",
  basePrompt: "",
  headlines: [""],
  colorSchemes: [""],
  formatIds: [],
  variations: [],
  batchJobId: null,
  isRunning: false,

  setName: (name) => set({ name }),
  setBasePrompt: (basePrompt) => set({ basePrompt }),
  setHeadlines: (headlines) => set({ headlines }),
  setColorSchemes: (colorSchemes) => set({ colorSchemes }),
  setFormatIds: (formatIds) => set({ formatIds }),
  setVariations: (variations) => set({ variations }),
  updateVariation: (id, updates) =>
    set((state) => ({
      variations: state.variations.map((v) =>
        v.id === id ? { ...v, ...updates } : v
      ),
    })),
  setBatchJobId: (id) => set({ batchJobId: id }),
  setRunning: (running) => set({ isRunning: running }),
  reset: () =>
    set({
      name: "",
      basePrompt: "",
      headlines: [""],
      colorSchemes: [""],
      formatIds: [],
      variations: [],
      batchJobId: null,
      isRunning: false,
    }),
}));
