import { create } from "zustand";

export interface EditMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  imageUrl?: string;
  timestamp: number;
}

interface EditStore {
  messages: EditMessage[];
  sourceImageUrl: string | null;
  currentImageUrl: string | null;
  isEditing: boolean;

  setSourceImage: (url: string) => void;
  addMessage: (message: Omit<EditMessage, "id" | "timestamp">) => void;
  setCurrentImage: (url: string) => void;
  setEditing: (editing: boolean) => void;
  clearConversation: () => void;
}

let messageCounter = 0;

export const useEditStore = create<EditStore>((set) => ({
  messages: [],
  sourceImageUrl: null,
  currentImageUrl: null,
  isEditing: false,

  setSourceImage: (url) =>
    set({
      sourceImageUrl: url,
      currentImageUrl: url,
      messages: [],
    }),

  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: `msg-${++messageCounter}`,
          timestamp: Date.now(),
        },
      ],
    })),

  setCurrentImage: (url) => set({ currentImageUrl: url }),

  setEditing: (editing) => set({ isEditing: editing }),

  clearConversation: () =>
    set({
      messages: [],
      sourceImageUrl: null,
      currentImageUrl: null,
      isEditing: false,
    }),
}));
