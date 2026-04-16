"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEditStore } from "@/stores/edit-store";
import { useEditorStore } from "@/stores/editor-store";
import { Loader2, Send, X, RotateCcw } from "lucide-react";

export function EditChat({
  projectId,
  onClose,
}: {
  projectId: string;
  onClose: () => void;
}) {
  const {
    messages,
    sourceImageUrl,
    currentImageUrl,
    isEditing,
    addMessage,
    setCurrentImage,
    setEditing,
    clearConversation,
  } = useEditStore();
  const { setSelectedGeneratedImageUrl } = useEditorStore();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  const handleSend = useCallback(async () => {
    if (!input.trim() || !currentImageUrl || isEditing) return;

    const editPrompt = input.trim();
    setInput("");
    addMessage({ role: "user", content: editPrompt });
    setEditing(true);

    try {
      // Build conversation history for context
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
        imageUrl: m.imageUrl,
      }));

      const res = await fetch("/api/freestyle/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceImageUrl: currentImageUrl,
          editPrompt,
          projectId,
          conversationHistory: history,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Edit failed");
      }

      const { generationId } = await res.json();

      // Poll for completion
      pollRef.current = setInterval(async () => {
        try {
          const pollRes = await fetch(`/api/generations/${generationId}`);
          const data = await pollRes.json();

          if (data.status === "completed" && data.images?.length > 0) {
            if (pollRef.current) clearInterval(pollRef.current);
            const newImageUrl = data.images[0].url;
            setCurrentImage(newImageUrl);
            addMessage({
              role: "assistant",
              content: "Done! Here's the updated image.",
              imageUrl: newImageUrl,
            });
            setEditing(false);
          } else if (data.status === "error") {
            if (pollRef.current) clearInterval(pollRef.current);
            addMessage({
              role: "assistant",
              content: `Edit failed: ${data.errorMessage || "Unknown error"}`,
            });
            setEditing(false);
          }
        } catch {
          // Keep polling
        }
      }, 2500);
    } catch (err) {
      addMessage({
        role: "assistant",
        content: `Error: ${err instanceof Error ? err.message : "Edit failed"}`,
      });
      setEditing(false);
    }
  }, [input, currentImageUrl, isEditing, projectId, messages, addMessage, setCurrentImage, setEditing]);

  return (
    <div className="flex flex-col h-full bg-background border-l w-80">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h3 className="text-sm font-semibold">Edit Chat</h3>
        <div className="flex gap-1">
          <button
            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
            title="Reset conversation"
            onClick={() => {
              clearConversation();
              onClose();
            }}
          >
            <RotateCcw className="size-4" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
            onClick={onClose}
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Current image preview */}
      {currentImageUrl && (
        <div className="p-3 border-b">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentImageUrl}
            alt="Current"
            className="w-full rounded-lg border"
          />
          {currentImageUrl !== sourceImageUrl && (
            <Button
              size="sm"
              variant="outline"
              className="w-full mt-2 text-xs h-7"
              onClick={() => setSelectedGeneratedImageUrl(currentImageUrl)}
            >
              Apply to Canvas
            </Button>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              {msg.content}
              {msg.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={msg.imageUrl}
                  alt="Edit result"
                  className="mt-2 rounded border max-w-full"
                />
              )}
            </div>
          </div>
        ))}
        {isEditing && (
          <div className="flex justify-start">
            <div className="bg-muted rounded-lg px-3 py-2 text-sm flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Editing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. Remove the background, change text to red..."
            rows={2}
            className="text-sm resize-none flex-1"
            disabled={isEditing}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <Button
            size="sm"
            className="h-auto"
            onClick={handleSend}
            disabled={isEditing || !input.trim()}
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
