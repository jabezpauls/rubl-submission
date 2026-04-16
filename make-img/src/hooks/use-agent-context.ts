"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAgentStore } from "@/stores/agent-store";

/**
 * Hook that dispatches page context to the agent store.
 * The agent uses this to understand what the user is currently looking at.
 */
export function useAgentContext(context?: string) {
  const pathname = usePathname();
  const setPageContext = useAgentStore((s) => s.setPageContext);

  useEffect(() => {
    if (context) {
      setPageContext(context);
      return;
    }

    // Auto-detect context from pathname
    if (pathname.startsWith("/editor/")) {
      const projectId = pathname.split("/editor/")[1];
      setPageContext(`Editing project ${projectId}`);
    } else if (pathname.startsWith("/campaigns/")) {
      const campaignId = pathname.split("/campaigns/")[1];
      setPageContext(`Viewing campaign ${campaignId}`);
    } else if (pathname === "/create") {
      setPageContext("On the freestyle creation page");
    } else if (pathname === "/dashboard") {
      setPageContext("On the dashboard");
    } else if (pathname === "/history") {
      setPageContext("Browsing generation history");
    } else if (pathname === "/brand-kit") {
      setPageContext("Managing brand kit settings");
    } else if (pathname === "/templates") {
      setPageContext("Browsing templates");
    } else {
      setPageContext(pathname);
    }
  }, [pathname, context, setPageContext]);
}
