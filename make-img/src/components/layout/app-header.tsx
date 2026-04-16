"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "@/components/layout/sidebar-context";

export function AppHeader() {
  const { toggle } = useSidebar();

  return (
    <header className="h-14 border-b bg-background flex items-center px-4 md:hidden">
      <button
        onClick={toggle}
        className="p-2 -ml-2 text-muted-foreground hover:text-foreground"
      >
        <Menu size={24} />
      </button>
      <div className="ml-2">
        <span className="text-2xl font-bold text-primary dark:text-white">
          rubl
        </span>
      </div>
    </header>
  );
}
