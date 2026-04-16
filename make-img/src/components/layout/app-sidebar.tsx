"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Wand2,
  LayoutTemplate,
  FolderOpen,
  Palette,
  Megaphone,
  Layers,
  Puzzle,
  Store,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UsageBadge } from "@/components/layout/usage-badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSidebar } from "@/components/layout/sidebar-context";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/create", label: "Create", icon: Wand2 },
  { href: "/templates", label: "Templates", icon: LayoutTemplate },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/brand-kit", label: "Brand Kit", icon: Palette },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/batch", label: "Batch", icon: Layers },
  { href: "/template-builder", label: "Template Builder", icon: Puzzle },
  { href: "/marketplace", label: "Marketplace", icon: Store },
  { href: "/teams", label: "Teams", icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { isOpen, close } = useSidebar();

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={close}
        />
      )}

      <aside
        className={cn(
          "fixed md:relative z-50 md:z-auto",
          "w-60 h-full",
          "bg-sidebar border-r border-sidebar-border",
          "flex flex-col shrink-0",
          "transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Mobile close button */}
        <button
          onClick={close}
          className="absolute right-3 top-4 p-2 text-muted-foreground hover:text-foreground md:hidden z-10"
        >
          <X size={24} />
        </button>

        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-sidebar-border">
          <Link href="/dashboard">
            <span className="text-3xl font-bold text-primary dark:text-white" style={{ fontFamily: "var(--font-roboto), system-ui, sans-serif" }}>
              rubl
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="px-2 pt-2">
          {navItems.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => close()}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-sm mb-1 text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}
              >
                <Icon size={20} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Usage Badge */}
        <div className="border-t border-sidebar-border">
          <UsageBadge />
        </div>

        {/* User Menu */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center text-white font-semibold text-sm shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email}
              </p>
            </div>
            <ThemeToggle />
          </div>

          <button
            onClick={() => logout()}
            className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground px-3 py-2 rounded-sm transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
