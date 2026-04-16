"use client";

import { Brand, ArrowRight, CheckIcon, TopBanner, Navbar, Footer } from "../components";

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="bg-[#4353ff] text-white pb-0">
      <div className="max-w-[1200px] mx-auto px-8 pt-20 pb-16">
        <span className="inline-block border border-white/30 text-white/80 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          <Brand className="text-[13px]" /> Studio
        </span>
        <h1 className="text-[48px] sm:text-[56px] md:text-[68px] lg:text-[80px] font-black leading-[1.02] max-w-[800px] tracking-[-0.03em]">
          Your AI Marketing Engine
        </h1>
        <p className="mt-6 text-[18px] md:text-[20px] text-white/75 max-w-[560px] leading-[1.6] font-medium">
          Generate on-brand content, plan campaigns, and publish everywhere — all from a single conversation with your AI marketing agent. Tied to your pipeline, so every piece of content targets the right audience.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-10 py-4 text-[17px] transition shadow-lg shadow-orange-500/20">
            Try Studio Free
          </button>
          <button className="bg-white/10 hover:bg-white/20 text-white font-bold px-10 py-4 text-[17px] transition border border-white/20">
            See It in Action
          </button>
        </div>
      </div>

      {/* Campaign planner mock */}
      <div className="max-w-[1200px] mx-auto px-8 relative z-10" style={{ marginBottom: "-80px" }}>
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <div className="bg-[#1a1a2e] text-white px-5 py-3 flex items-center gap-4 text-sm">
            <span className="font-semibold"><Brand className="text-[16px]" /> Studio</span>
            <span className="ml-auto text-white/40 text-xs">AI Marketing Agent</span>
          </div>
          <div className="p-6">
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="text-[11px] text-gray-500 mb-2">AI MARKETING AGENT</div>
              <div className="bg-white rounded-lg p-3 border border-gray-200 text-[13px] text-gray-700">
                &ldquo;Create a LinkedIn campaign for our Q2 product launch targeting enterprise engineering managers&rdquo;
              </div>
              <div className="mt-3 bg-blue-50 rounded-lg p-3 border border-blue-100 text-[12px] text-blue-800">
                I&apos;ll create a 4-post campaign. Let me pull your brand kit and check your CRM for enterprise engineering contacts...
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 1: Problem awareness post (pain point graphic)</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 2: Solution teaser (product screenshot + overlay)</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 3: Social proof (customer quote graphic)</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 4: CTA post (demo invitation)</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="bg-blue-600 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg">Generate Visuals</button>
                  <button className="bg-white text-blue-600 text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-blue-200">Edit Plan</button>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">LinkedIn</span>
              <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">Meta</span>
              <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">X</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FEATURE HIGHLIGHTS — 5 CARDS
   ═══════════════════════════════════════════════════════ */
function FeatureHighlights() {
  const features = [
    {
      title: "AI Image Generation",
      desc: "Describe what you want. Get on-brand images in seconds. 25+ format presets for every platform — Instagram stories, LinkedIn posts, Facebook ads, YouTube thumbnails.",
      tag: "25+ presets",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff6a2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
        </svg>
      ),
    },
    {
      title: "Campaign Management",
      desc: "Plan, create, schedule, and publish campaigns from one place. Your AI agent handles the strategy. You handle the approval.",
      tag: "End-to-end",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff6a2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      title: "Brand Kit & Memory",
      desc: "Upload your logo, set your colors and fonts, define your tone of voice. Studio remembers your brand and learns from your favorites.",
      tag: "Always on-brand",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff6a2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      title: "Multi-Platform Publishing",
      desc: "Publish to Meta (Facebook + Instagram), LinkedIn, and X from a single workflow. Track engagement metrics per platform.",
      tag: "One click",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff6a2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
        </svg>
      ),
    },
    {
      title: "Pipeline-Targeted Campaigns",
      desc: "Because Studio is connected to CRM, you can target campaigns by deal stage, industry, or company size. Your marketing reaches the right people at the right time.",
      tag: "CRM-powered",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff6a2b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white pt-28 pb-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] mb-4">
          Everything your marketing team needs.
        </h2>
        <p className="text-gray-500 text-[17px] max-w-[500px] leading-relaxed mb-14">
          One agent. One conversation. Full campaigns from brief to published.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:shadow-lg transition ${
                i >= 3 ? "md:col-span-1" : ""
              }`}
            >
              <div className="mb-4">{feature.icon}</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-[18px] font-bold text-gray-900">{feature.title}</h3>
                <span className="text-[10px] bg-[#ff6a2b]/10 text-[#ff6a2b] px-2 py-0.5 rounded-full font-bold">{feature.tag}</span>
              </div>
              <p className="text-gray-500 text-[14px] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   HOW IT WORKS — CONVERSATIONAL DEMO
   ═══════════════════════════════════════════════════════ */
function HowItWorks() {
  const messages = [
    { role: "user", text: "Create a LinkedIn campaign for our Q2 product launch targeting enterprise engineering managers" },
    { role: "agent", text: "I'll create a 4-post campaign. Let me pull your brand kit and check your CRM for enterprise engineering contacts..." },
    { role: "agent", text: "Here's the plan:\n• Week 1: Problem awareness post (pain point graphic)\n• Week 2: Solution teaser (product screenshot + overlay)\n• Week 3: Social proof (customer quote graphic)\n• Week 4: CTA post (demo invitation)\n\nWant me to generate the visuals?" },
    { role: "user", text: "Yes, generate all four. Use the blue gradient style from last month's campaign." },
    { role: "agent", text: "Done! 4 images generated in your brand colors. I've scheduled them for optimal posting times:\n• Mon 9am, Mon 9am, Mon 9am, Mon 9am\n\nAll drafts are in your content calendar for review." },
  ];

  return (
    <section
      className="text-white py-24"
      style={{ background: "linear-gradient(180deg, #0d0d1a 0%, #111127 30%, #0d0d1a 100%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-8">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          HOW IT WORKS
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
          Talk to your marketing agent.
        </h2>
        <p className="text-gray-400 text-[17px] max-w-[500px] leading-relaxed mb-14">
          Describe what you want. Studio creates, refines, and publishes. Just like having a marketing team — in one conversation.
        </p>

        <div className="max-w-[700px] mx-auto">
          <div className="bg-[#16162a] rounded-2xl border border-white/10 p-6 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                  msg.role === "user" ? "bg-[#ff6a2b] text-white" : "bg-[#4353ff] text-white"
                }`}>
                  {msg.role === "user" ? "You" : "AI"}
                </div>
                <div className={`rounded-xl px-4 py-3 text-[13px] leading-relaxed max-w-[85%] ${
                  msg.role === "user"
                    ? "bg-[#ff6a2b]/20 text-white border border-[#ff6a2b]/30"
                    : "bg-white/5 text-gray-300 border border-white/10"
                }`}>
                  {msg.text.split("\n").map((line, j) => (
                    <span key={j}>{line}<br /></span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   CROSS-SELL
   ═══════════════════════════════════════════════════════ */
function CrossSell() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[28px] md:text-[36px] font-black text-gray-900 text-center mb-4 tracking-[-0.02em]">
          Part of the <Brand className="text-[38px]" /> platform
        </h2>
        <p className="text-gray-500 text-center text-[16px] max-w-[500px] mx-auto mb-12">
          Studio campaigns are powered by CRM data. Generated content fuels Showcase demos. Everything connected.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-[800px] mx-auto">
          <a href="/crm" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> CRM</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">The Invisible CRM — auto-captures every interaction. CRM data powers your Studio campaigns.</p>
            <span className="text-[#ff6a2b] font-semibold text-[14px]">
              Learn more <ArrowRight />
            </span>
          </a>
          <a href="/showcase" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> Showcase</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">AI Product Demos, 24/7 — your Studio content powers Showcase demo conversations.</p>
            <span className="text-[#ff6a2b] font-semibold text-[14px]">
              Learn more <ArrowRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   BOTTOM CTA
   ═══════════════════════════════════════════════════════ */
function BottomCTA() {
  return (
    <section className="text-white py-28" style={{ background: "linear-gradient(180deg, #4353ff 0%, #5a4aff 30%, #8b5cf6 55%, #d97706 80%, #f97316 100%)" }}>
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-black leading-[1.1] tracking-[-0.02em] max-w-[700px] mx-auto">
          On-brand content from a conversation.
        </h2>
        <p className="mt-5 text-white/70 text-[17px] max-w-[500px] mx-auto leading-relaxed">
          Talk to your marketing agent. Generate your first campaign in minutes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20">
            Try Studio Free
          </button>
          <button className="bg-white text-gray-900 font-bold px-8 py-3.5 text-[16px] hover:bg-gray-100 transition">
            Book a Demo With a Human
          </button>
        </div>
        <p className="mt-6 text-white/50 text-[14px]">
          No credit card required. Generate your first campaign in minutes.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════ */
export default function StudioPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <Hero />
      <FeatureHighlights />
      <HowItWorks />
      <CrossSell />
      <BottomCTA />
      <Footer />
    </main>
  );
}
