"use client";

import { useEffect, useState } from "react";

interface UsageSummary {
  plan: string;
  monthlyCredits: number;
  usedCredits: number;
  remainingCredits: number;
}

export function UsageBadge() {
  const [usage, setUsage] = useState<UsageSummary | null>(null);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => r.json())
      .then(setUsage)
      .catch(() => {});
  }, []);

  if (!usage) return null;

  const pct = Math.round((usage.usedCredits / usage.monthlyCredits) * 100);
  const isLow = usage.remainingCredits <= 5;

  return (
    <div className="px-3 py-2 text-xs">
      <div className="flex items-center justify-between mb-1">
        <span className="text-muted-foreground">
          {usage.plan === "free" ? "Free" : "Pro"} Plan
        </span>
        <span className={isLow ? "text-destructive font-medium" : "text-muted-foreground"}>
          {usage.remainingCredits}/{usage.monthlyCredits}
        </span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            isLow ? "bg-destructive" : "bg-primary"
          }`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
    </div>
  );
}
