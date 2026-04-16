"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { getAccessToken } from "@/lib/auth";
import {
  navigateToCRM,
  navigateToStudio,
  navigateToShow,
} from "@/lib/app-navigation";
import { Brand } from "../components";

const apps = [
  {
    name: "CRM",
    title: "rubl CRM",
    description: "Auto-captures every interaction. AI-powered pipeline, daily briefings, deal intelligence.",
    color: "#4353ff",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    navigate: navigateToCRM,
  },
  {
    name: "Studio",
    title: "rubl Studio",
    description: "AI marketing engine. Generate campaigns, publish to every platform, from one conversation.",
    color: "#ff6a2b",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    navigate: navigateToStudio,
  },
  {
    name: "Showcase",
    title: "rubl Showcase",
    description: "AI product demos, 24/7. Upload your product, get interactive demos on your website.",
    color: "#10b981",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    navigate: navigateToShow,
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0d0d1a] flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  function handleLaunch(navigate: (token: string) => void) {
    const token = getAccessToken();
    if (!token) {
      router.push("/login");
      return;
    }
    navigate(token);
  }

  return (
    <div className="min-h-screen bg-[#0d0d1a]">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <Brand className="text-white text-[26px]" />
          </Link>
          <div className="flex items-center gap-5">
            <span className="text-white/70 text-[14px]">
              {user?.first_name} {user?.last_name}
            </span>
            <button
              onClick={logout}
              className="text-white/50 hover:text-white text-[14px] transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-[1200px] mx-auto px-8 py-16">
        <h1 className="text-white text-3xl font-bold mb-2">
          Welcome back, {user?.first_name || "there"}
        </h1>
        <p className="text-gray-400 text-[16px] mb-12">
          Choose an app to get started.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {apps.map((app) => (
            <button
              key={app.name}
              onClick={() => handleLaunch(app.navigate)}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-8 text-left transition-all duration-200"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: `${app.color}20`, color: app.color }}
              >
                {app.icon}
              </div>
              <h2 className="text-white text-xl font-bold mb-2">
                {app.title}
              </h2>
              <p className="text-gray-400 text-[14px] leading-relaxed mb-5">
                {app.description}
              </p>
              <span
                className="text-[14px] font-semibold group-hover:underline"
                style={{ color: app.color }}
              >
                Launch {app.name} &rarr;
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
