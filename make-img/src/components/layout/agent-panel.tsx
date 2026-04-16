"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, X, Send, Check, XIcon, Loader2, MessageSquare, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useAgentStore, type AgentMessage, type PendingAction } from "@/stores/agent-store";
import { useAgentContext } from "@/hooks/use-agent-context";

export function AgentPanel() {
  useAgentContext();
  const {
    isOpen,
    open,
    close,
    toggle,
    messages,
    isLoading,
    sendMessage,
    approveAction,
    rejectAction,
    setPageContext,
    startNewConversation,
    conversations,
    loadConversations,
  } = useAgentStore();

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const pathname = usePathname();

  // Update page context when route changes
  useEffect(() => {
    setPageContext(pathname);
  }, [pathname, setPageContext]);

  // Load conversations when panel opens
  useEffect(() => {
    if (isOpen) {
      loadConversations();
    }
  }, [isOpen, loadConversations]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Keyboard shortcut: Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;
    setInput("");
    await sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <>
      {/* Floating trigger button */}
      {!isOpen && (
        <button
          onClick={open}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:bg-primary/90 flex items-center justify-center transition-all hover:scale-105"
          title="Open AI Agent (Cmd+K)"
        >
          <Sparkles size={24} />
        </button>
      )}

      {/* Backdrop (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={close}
        />
      )}

      {/* Panel */}
      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-full md:w-[420px] bg-background border-l border-border",
          "flex flex-col shadow-xl",
          "transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="h-14 border-b flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-2">
            <Bot size={20} className="text-primary" />
            <span className="font-medium text-sm">Marketing Agent</span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={startNewConversation}
              title="New conversation"
            >
              <Plus size={16} />
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={close}>
              <X size={16} />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {messages.length === 0 && (
            <EmptyState />
          )}
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              onApprove={approveAction}
              onReject={rejectAction}
            />
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Loader2 size={16} className="animate-spin" />
              Thinking...
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t p-3 shrink-0">
          <div className="flex gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your marketing agent..."
              rows={1}
              className="flex-1 resize-none bg-muted rounded-sm px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary min-h-[40px] max-h-[120px]"
            />
            <Button
              type="submit"
              size="icon-sm"
              disabled={!input.trim() || isLoading}
              className="shrink-0 self-end"
            >
              <Send size={16} />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1.5 px-1">
            Cmd+K to toggle &middot; Enter to send &middot; Shift+Enter for new line
          </p>
        </form>
      </div>
    </>
  );
}

function EmptyState() {
  const { sendMessage } = useAgentStore();

  const suggestions = [
    "Suggest 3 Instagram post ideas for my brand",
    "Create a YouTube thumbnail for a product launch",
    "Help me plan a marketing campaign",
    "What's my current credit balance?",
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <Sparkles size={24} className="text-primary" />
      </div>
      <h3 className="font-medium text-foreground mb-1">rubl marketing agent</h3>
      <p className="text-sm text-muted-foreground mb-6">
        I can create images, write copy, plan campaigns, and manage your content.
      </p>
      <div className="space-y-2 w-full max-w-xs">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            className="w-full text-left text-xs px-3 py-2 rounded-sm bg-muted hover:bg-sidebar-accent text-muted-foreground hover:text-foreground transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  onApprove,
  onReject,
}: {
  message: AgentMessage;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";
  const isToolResult = message.role === "tool_result";

  if (isSystem) {
    return (
      <div className="text-xs text-muted-foreground text-center italic py-1">
        {message.content}
      </div>
    );
  }

  if (isToolResult) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-sm p-3 text-sm">
        <div className="flex items-center gap-1.5 text-primary text-xs font-medium mb-1">
          <Check size={12} />
          Action completed
        </div>
        <div className="text-foreground whitespace-pre-wrap">{message.content}</div>
      </div>
    );
  }

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-sm px-3 py-2 text-sm",
          isUser
            ? "bg-primary text-white"
            : "bg-muted text-foreground"
        )}
      >
        <div className="whitespace-pre-wrap break-words">{message.content}</div>

        {/* Pending Actions */}
        {message.pendingActions && message.pendingActions.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.pendingActions.map((action) => (
              <ActionCard
                key={action.id}
                action={action}
                onApprove={onApprove}
                onReject={onReject}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ActionCard({
  action,
  onApprove,
  onReject,
}: {
  action: PendingAction;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}) {
  const isProcessed = action.status !== "proposed";
  const statusLabel: Record<string, string> = {
    approved: "Approved",
    rejected: "Rejected",
    executing: "Executing...",
    completed: "Completed",
    failed: "Failed",
  };

  return (
    <div className="bg-background border border-border rounded-sm p-2.5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-foreground">
          {action.toolName.replace(/_/g, " ")}
        </span>
        {action.estimatedCredits > 0 && (
          <span className="text-[10px] text-muted-foreground">
            {action.estimatedCredits} credit{action.estimatedCredits > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Show key parameters */}
      <div className="text-[11px] text-muted-foreground mb-2">
        {Object.entries(action.parameters)
          .slice(0, 3)
          .map(([key, val]) => (
            <div key={key}>
              <span className="font-medium">{key}:</span>{" "}
              {String(val).slice(0, 60)}
              {String(val).length > 60 ? "..." : ""}
            </div>
          ))}
      </div>

      {isProcessed ? (
        <span className={cn(
          "text-xs font-medium",
          action.status === "completed" ? "text-green-600" :
          action.status === "rejected" ? "text-muted-foreground" :
          action.status === "failed" ? "text-destructive" :
          "text-primary"
        )}>
          {statusLabel[action.status] || action.status}
        </span>
      ) : (
        <div className="flex gap-2">
          <Button
            size="sm"
            className="h-7 text-xs"
            onClick={() => onApprove(action.id)}
          >
            <Check size={12} />
            Approve
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => onReject(action.id)}
          >
            <XIcon size={12} />
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}
