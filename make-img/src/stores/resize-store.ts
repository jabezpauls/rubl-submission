import { create } from "zustand";

export interface ResizeTarget {
  formatId: string;
  name: string;
  width: number;
  height: number;
  status: "pending" | "generating" | "completed" | "error";
  resultUrl?: string;
  generationId?: string;
  error?: string;
}

interface ResizeStore {
  sourceImageUrl: string | null;
  targets: ResizeTarget[];
  batchId: string | null;
  isResizing: boolean;

  setSourceImage: (url: string) => void;
  setTargets: (targets: ResizeTarget[]) => void;
  updateTarget: (formatId: string, updates: Partial<ResizeTarget>) => void;
  setBatchId: (id: string) => void;
  setResizing: (resizing: boolean) => void;
  reset: () => void;
}

export const useResizeStore = create<ResizeStore>((set) => ({
  sourceImageUrl: null,
  targets: [],
  batchId: null,
  isResizing: false,

  setSourceImage: (url) => set({ sourceImageUrl: url }),

  setTargets: (targets) => set({ targets }),

  updateTarget: (formatId, updates) =>
    set((state) => ({
      targets: state.targets.map((t) =>
        t.formatId === formatId ? { ...t, ...updates } : t
      ),
    })),

  setBatchId: (id) => set({ batchId: id }),

  setResizing: (resizing) => set({ isResizing: resizing }),

  reset: () =>
    set({
      sourceImageUrl: null,
      targets: [],
      batchId: null,
      isResizing: false,
    }),
}));
