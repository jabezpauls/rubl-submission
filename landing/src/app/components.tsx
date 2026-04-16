"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

/* ───────────────── brand ───────────────── */
export const Brand = ({ className = "" }: { className?: string }) => (
  <span className={`font-hazelnuts ${className}`}>rubl</span>
);

/* ───────────────── icons ───────────────── */
export const ChevronDown = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="ml-1 inline">
    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="inline ml-1">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
    <circle cx="9" cy="9" r="9" fill="#4353FF" />
    <path d="M5.5 9L8 11.5L12.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XMark = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="inline">
    <path d="M4 4L12 12M12 4L4 12" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ═══════════════════════════════════════════════════════
   TOP BANNER
   ═══════════════════════════════════════════════════════ */
export function TopBanner() {
  const taglines = [
    "The CRM that builds itself.",
    "Auto-capture everything. Enter nothing.",
    "Your AI chief of staff, every morning at 7am.",
    "Product demos that run while you sleep.",
    "5 minutes from signup to seeing your pipeline.",
    "Zero consultants. Zero implementation. Zero forms.",
  ];

  const bannerItem = (
    <span className="flex items-center gap-8 whitespace-nowrap px-6 text-sm">
      {taglines.map((t, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className="font-semibold">{t}</span>
          <span className="text-white/40">|</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="w-full bg-gradient-to-r from-[#4353ff] via-purple-600 to-[#ff6a2b] text-white py-2.5 overflow-hidden cursor-pointer">
      <div className="animate-scroll-left flex" style={{ width: "300%" }}>
        {bannerItem}{bannerItem}{bannerItem}{bannerItem}{bannerItem}{bannerItem}
      </div>
    </div>
  );
}

/* ───────────────── navbar auth ───────────────── */
function NavbarAuth() {
  const { isAuthenticated, user, logout } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="flex items-center gap-5">
        <Link
          href="/dashboard"
          className="text-white/90 text-[15px] cursor-pointer hover:text-white transition hidden md:block"
        >
          Dashboard
        </Link>
        <span className="text-white/50 text-[14px] hidden md:block">
          {user?.first_name}
        </span>
        <button
          onClick={logout}
          className="text-white/60 hover:text-white text-[14px] transition"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-5">
      <Link
        href="/login"
        className="text-white/90 text-[15px] cursor-pointer hover:text-white transition hidden md:block"
      >
        Sign in
      </Link>
      <Link
        href="/register"
        className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white text-[15px] font-semibold px-5 py-2 transition shadow-lg shadow-orange-500/20"
      >
        Get Started Free
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════ */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#4353ff]/95 backdrop-blur-md shadow-lg" : "bg-[#4353ff]"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-7">
          <a href="/" className="text-white text-[26px] tracking-tight"><Brand /></a>
          <div className="hidden md:flex items-center gap-5 text-white/90 text-[15px] font-medium">
            <span className="cursor-pointer hover:text-white transition group relative">
              Products <ChevronDown />
              {/* Mega-menu dropdown */}
              <div className="absolute top-full left-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pt-1">
                <div className="bg-white shadow-2xl border border-gray-200 min-w-[680px] -left-8">
                  <div className="grid grid-cols-3 divide-x divide-gray-100">
                    {/* CRM column */}
                    <a href="/crm" className="block p-6 hover:bg-gray-50 transition">
                      <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-3">CRM</div>
                      <div className="text-[16px] font-black text-gray-900 mb-1"><Brand className="text-[18px]" /> CRM</div>
                      <p className="text-gray-500 text-[13px] leading-relaxed">The Invisible CRM. Auto-captures every interaction from email.</p>
                    </a>
                    {/* Studio column */}
                    <a href="/studio" className="block p-6 hover:bg-gray-50 transition">
                      <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-3">MARKETING</div>
                      <div className="text-[16px] font-black text-gray-900 mb-1"><Brand className="text-[18px]" /> Studio</div>
                      <p className="text-gray-500 text-[13px] leading-relaxed">Your AI Marketing Engine. Content, campaigns, publishing.</p>
                    </a>
                    {/* Showcase column */}
                    <a href="/showcase" className="block p-6 hover:bg-gray-50 transition">
                      <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-3">DEMOS</div>
                      <div className="text-[16px] font-black text-gray-900 mb-1"><Brand className="text-[18px]" /> Showcase</div>
                      <p className="text-gray-500 text-[13px] leading-relaxed">AI Product Demos, 24/7. On your website.</p>
                    </a>
                  </div>
                  <div className="border-t border-gray-100 px-6 py-3">
                    <a href="/" className="text-[#ff6a2b] font-semibold text-[13px] hover:underline">
                      Discover all products <ArrowRight />
                    </a>
                  </div>
                </div>
              </div>
            </span>
            <a href="/pricing" className="cursor-pointer hover:text-white transition">Pricing</a>
            <a href="/about" className="cursor-pointer hover:text-white transition">About</a>
            <span className="cursor-pointer hover:text-white transition group relative">
              Resources <ChevronDown />
              <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pt-1">
                <div className="bg-white shadow-2xl border border-gray-200 min-w-[200px]">
                  <a href="/blog" className="block px-5 py-3 text-gray-700 hover:bg-gray-50 text-[14px] font-medium border-b border-gray-100">Blog</a>
                  <a href="/help" className="block px-5 py-3 text-gray-700 hover:bg-gray-50 text-[14px] font-medium border-b border-gray-100">Help Center</a>
                  <a href="/api-docs" className="block px-5 py-3 text-gray-700 hover:bg-gray-50 text-[14px] font-medium border-b border-gray-100">API Docs</a>
                  <a href="/status" className="block px-5 py-3 text-gray-700 hover:bg-gray-50 text-[14px] font-medium">Status</a>
                </div>
              </div>
            </span>
          </div>
        </div>
        <NavbarAuth />
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════ */
const footerData: Record<string, { label: string; href: string }[]> = {
  Products: [
    { label: "rubl CRM", href: "/crm" },
    { label: "rubl Studio", href: "/studio" },
    { label: "rubl Showcase", href: "/showcase" },
    { label: "Pricing", href: "/pricing" },
    { label: "What's new?", href: "/blog" },
  ],
  "Use Cases": [
    { label: "SaaS Sales Teams", href: "/about" },
    { label: "Founders & Solo Sales", href: "/about" },
    { label: "Marketing Teams", href: "/about" },
    { label: "Sales Leaders", href: "/about" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact us", href: "/contact" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Help Center", href: "/help" },
    { label: "API Docs", href: "/api-docs" },
    { label: "Status", href: "/status" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Security", href: "/security" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0d0d1a] text-gray-400 py-16">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-8 gap-y-10">
          {Object.entries(footerData).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white text-[13px] font-bold mb-4">{title}</h4>
              <ul className="space-y-1.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[12px] hover:text-white transition leading-relaxed">
                      {link.label.startsWith("rubl") ? <><span className="font-hazelnuts text-[14px]">rubl</span>{link.label.slice(4)}</> : link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-white text-[24px]"><Brand /></span>
          <div className="flex gap-5 text-[11px]">
            <span>&copy; 2026 <Brand className="text-[13px]" />, Inc.</span>
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <a href="/terms" className="hover:text-white transition">Terms</a>
            <a href="/security" className="hover:text-white transition">Security</a>
            <a href="/status" className="hover:text-white transition">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
