"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send, Link2, Trash2 } from "lucide-react";

interface SocialAccount {
  id: string;
  platform: string;
  name: string;
  avatarUrl: string | null;
}

const PLATFORM_LABELS: Record<string, string> = {
  meta: "Facebook / Instagram",
  linkedin: "LinkedIn",
  x: "X (Twitter)",
};

export function PublishPanel({ imageUrl }: { imageUrl?: string }) {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("");
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; postUrl?: string; error?: string } | null>(null);

  useEffect(() => {
    fetch("/api/social/accounts")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setAccounts(data);
      })
      .catch(() => {});
  }, []);

  const handlePublish = async () => {
    if (!selectedAccount || !imageUrl) return;
    setPublishing(true);
    setResult(null);

    try {
      const res = await fetch("/api/social/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountId: selectedAccount,
          imageUrl,
          caption: caption.trim(),
          hashtags: hashtags.trim(),
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({ ok: false, error: "Network error" });
    } finally {
      setPublishing(false);
    }
  };

  const handleDisconnect = async (accountId: string) => {
    await fetch("/api/social/accounts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accountId }),
    });
    setAccounts((prev) => prev.filter((a) => a.id !== accountId));
    if (selectedAccount === accountId) setSelectedAccount("");
  };

  return (
    <div className="p-4 space-y-4 overflow-y-auto h-full">
      <h3 className="text-sm font-medium">Publish to Social Media</h3>

      {!imageUrl && (
        <p className="text-xs text-muted-foreground">
          Generate an image first, then use the Publish button from the Outputs tab.
        </p>
      )}

      {accounts.length === 0 ? (
        <div className="text-center py-6">
          <Link2 className="size-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No social accounts connected</p>
          <p className="text-xs text-muted-foreground mt-1">
            Connect your accounts in Settings to publish directly
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-2">
            <label className="text-xs font-medium">Account</label>
            <div className="space-y-1">
              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  className={`flex items-center gap-2 p-2 rounded border cursor-pointer text-sm ${
                    selectedAccount === acc.id ? "border-foreground bg-muted" : "border-border"
                  }`}
                  onClick={() => setSelectedAccount(acc.id)}
                >
                  <div className="flex-1">
                    <p className="font-medium text-xs">{acc.name}</p>
                    <p className="text-[10px] text-muted-foreground">{PLATFORM_LABELS[acc.platform] || acc.platform}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDisconnect(acc.id);
                    }}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium">Caption</label>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
              rows={3}
              className="text-sm resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium">Hashtags</label>
            <Textarea
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#marketing #design #ai"
              rows={2}
              className="text-sm resize-none"
            />
          </div>

          <Button
            className="w-full gap-2"
            onClick={handlePublish}
            disabled={publishing || !selectedAccount || !imageUrl}
          >
            {publishing ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Send className="size-4" />
                Publish
              </>
            )}
          </Button>

          {result && (
            <div className={`p-3 rounded text-sm ${result.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
              {result.ok
                ? "Published successfully!"
                : `Error: ${result.error}`}
            </div>
          )}
        </>
      )}
    </div>
  );
}
