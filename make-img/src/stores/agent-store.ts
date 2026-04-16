import { create } from "zustand";

export interface AgentMessage {
  id: string;
  role: "user" | "agent" | "system" | "tool_result";
  content: string;
  toolCalls?: Array<{ name: string; parameters: Record<string, unknown> }>;
  pendingActions?: PendingAction[];
  createdAt: string;
}

export interface PendingAction {
  id: string;
  toolName: string;
  parameters: Record<string, unknown>;
  estimatedCredits: number;
  status: "proposed" | "approved" | "rejected" | "executing" | "completed" | "failed";
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  lastMessage: string | null;
}

interface AgentState {
  // Panel state
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;

  // Conversation state
  conversationId: string | null;
  messages: AgentMessage[];
  conversations: Conversation[];
  isLoading: boolean;
  pageContext: string | null;

  // Actions
  setPageContext: (context: string | null) => void;
  sendMessage: (message: string) => Promise<void>;
  approveAction: (actionId: string) => Promise<void>;
  rejectAction: (actionId: string) => Promise<void>;
  loadConversations: () => Promise<void>;
  startNewConversation: () => void;
  loadConversation: (id: string) => Promise<void>;
}

export const useAgentStore = create<AgentState>((set, get) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),

  conversationId: null,
  messages: [],
  conversations: [],
  isLoading: false,
  pageContext: null,

  setPageContext: (context) => set({ pageContext: context }),

  sendMessage: async (message: string) => {
    const { conversationId, pageContext } = get();

    // Add user message optimistically
    const userMsg: AgentMessage = {
      id: `temp-${Date.now()}`,
      role: "user",
      content: message,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ messages: [...s.messages, userMsg], isLoading: true }));

    try {
      const res = await fetch("/api/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, conversationId, pageContext }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to send message");
      }

      const data = await res.json();

      const agentMsg: AgentMessage = {
        id: `agent-${Date.now()}`,
        role: "agent",
        content: data.message,
        pendingActions: data.pendingActions,
        createdAt: new Date().toISOString(),
      };

      set((s) => ({
        conversationId: data.conversationId,
        messages: [...s.messages, agentMsg],
        isLoading: false,
      }));
    } catch (error) {
      const errorMsg: AgentMessage = {
        id: `error-${Date.now()}`,
        role: "system",
        content: `Error: ${error instanceof Error ? error.message : "Something went wrong"}`,
        createdAt: new Date().toISOString(),
      };
      set((s) => ({ messages: [...s.messages, errorMsg], isLoading: false }));
    }
  },

  approveAction: async (actionId: string) => {
    try {
      const res = await fetch("/api/agent/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionId, decision: "approve" }),
      });

      const data = await res.json();

      if (data.result?.summary) {
        const resultMsg: AgentMessage = {
          id: `result-${Date.now()}`,
          role: "tool_result",
          content: data.result.summary,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ messages: [...s.messages, resultMsg] }));
      }

      // Update the pending action status in messages
      set((s) => ({
        messages: s.messages.map((msg) => {
          if (msg.pendingActions) {
            return {
              ...msg,
              pendingActions: msg.pendingActions.map((a) =>
                a.id === actionId ? { ...a, status: data.status } : a
              ),
            };
          }
          return msg;
        }),
      }));
    } catch (error) {
      console.error("Failed to approve action:", error);
    }
  },

  rejectAction: async (actionId: string) => {
    try {
      await fetch("/api/agent/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionId, decision: "reject" }),
      });

      set((s) => ({
        messages: s.messages.map((msg) => {
          if (msg.pendingActions) {
            return {
              ...msg,
              pendingActions: msg.pendingActions.map((a) =>
                a.id === actionId ? { ...a, status: "rejected" } : a
              ),
            };
          }
          return msg;
        }),
      }));
    } catch (error) {
      console.error("Failed to reject action:", error);
    }
  },

  loadConversations: async () => {
    try {
      const res = await fetch("/api/agent/conversations");
      if (res.ok) {
        const data = await res.json();
        set({ conversations: data });
      }
    } catch {
      // Silently fail
    }
  },

  startNewConversation: () => {
    set({ conversationId: null, messages: [] });
  },

  loadConversation: async (id: string) => {
    // For now, just set the ID and clear messages
    // Messages will load as user interacts
    set({ conversationId: id, messages: [] });
  },
}));
