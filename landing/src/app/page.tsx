"use client";

import { useState } from "react";
import Link from "next/link";
import { Brand, ArrowRight, CheckIcon, XMark, TopBanner, Navbar, Footer } from "./components";

/* ═══════════════════════════════════════════════════════
   3. HERO SECTION
   ═══════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="bg-[#4353ff] text-white min-h-[calc(100vh-100px)] flex flex-col">
      <div className="max-w-[1200px] mx-auto px-8 pt-16 pb-12 flex-1 flex flex-col justify-center">
        <h1 className="text-[48px] sm:text-[56px] md:text-[68px] lg:text-[80px] font-black leading-[1.02] max-w-[900px] tracking-[-0.03em]">
          Sell more.<br />Do less.<br />Automate everything.
        </h1>
        <p className="mt-6 text-[18px] md:text-[20px] text-white/75 max-w-[600px] leading-[1.6] font-medium">
          Your CRM fills itself. Your marketing runs itself. Your product demos itself.
          One platform, three AI agents, zero busywork.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/waitlist"
            className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-10 py-4 text-[17px] transition shadow-lg shadow-orange-500/20"
          >
            Get Early Access
          </Link>
          <Link
            href="/waitlist"
            className="bg-white text-gray-900 font-bold px-10 py-4 text-[17px] hover:bg-gray-100 transition"
          >
            See It in Action
          </Link>
        </div>
        <p className="mt-5 text-[14px] text-white/60">
          One platform for CRM, marketing, and demos — powered by AI.
        </p>
      </div>

      {/* Video preview — overlaps into next section */}
      <div className="max-w-[1200px] mx-auto px-8 relative z-10" style={{ marginBottom: "-80px" }}>
        <div className="rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <video
            className="w-full block"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/rubl-promo.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   4. PROBLEM STATS
   ═══════════════════════════════════════════════════════ */
function ProblemStats() {
  const stats = [
    { value: "71%", label: "of reps say they spend too much time on data entry" },
    { value: "76%", label: "of CRM data is inaccurate" },
    { value: "55%", label: "of CRM implementations fail" },
    { value: "37%", label: "of staff admit to fabricating CRM data" },
  ];

  return (
    <section className="bg-white pt-28 pb-14 border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[28px] md:text-[36px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] mb-3">
          Your CRM is broken. You already know it.
        </h2>
        <p className="text-gray-500 text-[15px] max-w-[600px] leading-relaxed mb-10">
          Quota attainment dropped from 44% to 28% in four years. Billions spent on CRM software — and reps are closing fewer deals than ever.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.value}>
              <div className="text-[#ff6a2b] text-[42px] md:text-[52px] font-black leading-none">{s.value}</div>
              <div className="text-gray-500 text-[14px] mt-2 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   5. THREE PRODUCTS SECTION
   ═══════════════════════════════════════════════════════ */
const products = [
  {
    title: "CRM",
    tagline: "The CRM That Builds Itself",
    desc: "Connect your Gmail and Calendar. That's it. rubl auto-captures every sales interaction, extracts contacts, detects deals, infers deal stages, and delivers a daily action plan.",
    features: [
      "Auto-captures emails, meetings, and calls",
      "Extracts contacts, companies, and deal signals",
      "Generates daily briefings and meeting prep",
      "Scores deal health from behavioral signals",
      "5-minute onboarding — not a 3-month rollout",
    ],
    cta: "See How It Works",
    href: "/crm",
  },
  {
    title: "Studio",
    tagline: "Your AI Marketing Engine",
    desc: "Generate on-brand images, plan campaigns, and publish across every platform — all from a single conversation with your AI marketing agent.",
    features: [
      "AI generates images in 25+ format presets",
      "Campaign planning, scheduling, and publishing",
      "Brand Kit learns your visual identity",
      "Publishes to Meta, LinkedIn, X",
      "Performance tracking tied to CRM deals",
    ],
    cta: "See Studio in Action",
    href: "/studio",
  },
  {
    title: "Showcase",
    tagline: "AI Product Demos, 24/7",
    desc: "Upload your product knowledge. Your prospects get interactive, conversational AI demos — personalized to their role, available around the clock.",
    features: [
      "AI conducts interactive product demos",
      "Personalizes to each prospect's role and needs",
      "Qualifies leads through natural conversation",
      "Demo data flows into CRM automatically",
      "Embeddable widget for your website",
    ],
    cta: "Launch Your AI Demo",
    href: "/showcase",
  },
];

function ProductsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] max-w-[700px]">
          One platform.<br />
          Three AI-powered products.<br />
          Zero data entry.
        </h2>
        <div className="mt-14 grid md:grid-cols-[320px_1fr] gap-10 items-start">
          {/* left side - tab list */}
          <div>
            {products.map((item, i) => (
              <div
                key={item.title}
                className={`cursor-pointer border-l-[3px] transition-all ${
                  activeIdx === i
                    ? "border-[#ff6a2b] pl-5 py-3"
                    : "border-transparent pl-5 py-2.5 hover:border-gray-300"
                }`}
                onClick={() => setActiveIdx(i)}
              >
                <span className={`text-[16px] font-bold ${
                  activeIdx === i ? "text-gray-900" : "text-gray-400"
                }`}>
                  <Brand className="text-[18px]" /> {item.title}
                </span>
                <span className={`block text-[13px] ${
                  activeIdx === i ? "text-[#ff6a2b]" : "text-gray-400"
                }`}>
                  {item.tagline}
                </span>
                {activeIdx === i && (
                  <div className="mt-3 animate-fade-in-up">
                    <p className="text-gray-500 text-[14px] leading-relaxed">{item.desc}</p>
                    <ul className="mt-3 space-y-1.5">
                      {item.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[13px] text-gray-600">
                          <CheckIcon />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/waitlist" className="text-[#ff6a2b] font-semibold text-[14px] mt-4 inline-block hover:underline cursor-pointer">
                      {item.cta} <ArrowRight />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* right side - product preview */}
          <div className="bg-gradient-to-br from-[#4353ff] to-purple-500 rounded-2xl p-1.5 shadow-xl">
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="bg-[#1a1a2e] text-white px-5 py-3 flex items-center gap-4 text-sm">
                <span className="font-semibold"><Brand className="text-[16px]" /> {products[activeIdx].title}</span>
                <span className="ml-auto text-white/40 text-xs">{products[activeIdx].tagline}</span>
              </div>
              <div className="p-6">
                {activeIdx === 0 && (
                  /* CRM mock — activity timeline */
                  <div className="space-y-3">
                    {[
                      { time: "9:42 AM", type: "Email", detail: "Sarah Chen replied to pricing proposal", tag: "Deal Signal", tagColor: "bg-green-100 text-green-700" },
                      { time: "9:15 AM", type: "Meeting", detail: "TechCorp Q1 Review — 3 attendees synced", tag: "Auto-logged", tagColor: "bg-blue-100 text-blue-700" },
                      { time: "8:30 AM", type: "Contact", detail: "New contact: Mike Ross, VP Sales @ DataFlow", tag: "Auto-created", tagColor: "bg-purple-100 text-purple-700" },
                      { time: "Yesterday", type: "Deal", detail: "Acme Corp moved to Negotiation stage", tag: "AI-inferred", tagColor: "bg-orange-100 text-orange-700" },
                      { time: "Yesterday", type: "Email", detail: "Follow-up drafted for NovaTech SOW", tag: "AI-drafted", tagColor: "bg-yellow-100 text-yellow-700" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
                        <span className="text-[10px] text-gray-400 w-16 shrink-0 pt-0.5">{item.time}</span>
                        <div className="flex-1">
                          <div className="text-[13px] text-gray-800 font-medium">{item.detail}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-gray-400">{item.type}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${item.tagColor}`}>{item.tag}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {activeIdx === 1 && (
                  /* Studio mock — campaign planner */
                  <div>
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="text-[11px] text-gray-500 mb-2">AI MARKETING AGENT</div>
                      <div className="bg-white rounded-lg p-3 border border-gray-200 text-[13px] text-gray-700">
                        &ldquo;Create a LinkedIn campaign for our Q2 product launch targeting enterprise engineering managers&rdquo;
                      </div>
                      <div className="mt-3 bg-blue-50 rounded-lg p-3 border border-blue-100 text-[12px] text-blue-800">
                        I&apos;ll create a 4-post campaign. Here&apos;s the plan:
                        <div className="mt-2 space-y-1.5">
                          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 1: Problem awareness post</div>
                          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 2: Solution teaser</div>
                          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 3: Social proof graphic</div>
                          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Week 4: CTA post — demo invitation</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">LinkedIn</span>
                      <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">Meta</span>
                      <span className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full">X</span>
                    </div>
                  </div>
                )}
                {activeIdx === 2 && (
                  /* Showcase mock — demo widget */
                  <div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-[#4353ff] flex items-center justify-center text-white text-[11px] font-bold">AI</div>
                        <span className="text-[12px] text-gray-500">Showcase Demo Agent</span>
                      </div>
                      <div className="space-y-3 text-[13px]">
                        <div className="bg-white rounded-lg p-3 border border-gray-200 text-gray-700">
                          Welcome! I&apos;m here to walk you through our product. What&apos;s your role?
                        </div>
                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100 text-blue-800 ml-8">
                          I&apos;m a VP of Engineering — interested in the GitHub integration.
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200 text-gray-700">
                          Great! Let me show you how our GitHub integration works for engineering teams...
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="text-[10px] text-gray-400">Qualification Score:</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                          <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "87%" }} />
                        </div>
                        <div className="text-[11px] font-bold text-green-600">87/100</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   6. FLYWHEEL SECTION
   ═══════════════════════════════════════════════════════ */
function FlywheelSection() {
  const steps = [
    { num: "1", title: "CRM captures", desc: "Every sales interaction auto-logged, contacts enriched, deals detected." },
    { num: "2", title: "Studio targets", desc: "AI campaigns use CRM segments to reach the right prospects." },
    { num: "3", title: "Showcase demos", desc: "Prospects get personalized AI demos on your website, 24/7." },
    { num: "4", title: "Leads flow back", desc: "Demo data enriches CRM contacts — scores, features, objections." },
    { num: "5", title: "Briefings synthesize", desc: "Your morning briefing pulls from all three: deals, campaigns, demos." },
  ];

  return (
    <section className="bg-[#4353ff] text-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em]">
          Three products. One intelligence layer.<br />
          <span className="text-white/50">A flywheel that accelerates revenue.</span>
        </h2>
        <p className="mt-6 text-white max-w-[500px] text-[17px] leading-[1.7]">
          One platform with a shared AI brain.<br />
          CRM data informs Studio campaigns.<br />
          Studio content powers Showcase demos.<br />
          Showcase demos feed leads back into CRM.
        </p>

        {/* Flywheel steps */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-0">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="group relative bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] -ml-px first:ml-0 md:first:rounded-l-2xl md:last:rounded-r-2xl p-5 sm:p-7 transition-all duration-300"
            >
              {/* Big bold number */}
              <span className="text-[40px] sm:text-[64px] font-black leading-none text-white/15 group-hover:text-white/25 transition-colors duration-300 block">
                {step.num}
              </span>

              <h3 className="text-[18px] font-black mt-3 mb-2 tracking-[-0.01em] text-white">{step.title}</h3>
              <p className="text-white text-[14px] leading-relaxed">{step.desc}</p>

              {/* Arrow connector */}
              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#4353ff] border border-white/20 items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   7. ZERO-INPUT DATA CAPTURE
   ═══════════════════════════════════════════════════════ */
function DataCaptureSection() {
  const stats = [
    { value: "98%+", label: "Email classification accuracy" },
    { value: "82%+", label: "Deal stage inference confidence" },
    { value: "5 min", label: "Onboarding time" },
    { value: "90 days", label: "Of email history scanned" },
  ];

  return (
    <section
      className="relative text-white py-28 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0d0d1a 0%, #111127 30%, #0d0d1a 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, rgba(100,120,255,0.04) 0px, rgba(100,120,255,0.04) 1px, transparent 1px, transparent 50px),
            repeating-linear-gradient(0deg, rgba(100,120,255,0.02) 0px, rgba(100,120,255,0.02) 1px, transparent 1px, transparent 30px)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#4353ff]/10 to-transparent" />

      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded">
          ZERO-INPUT CAPTURE
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black mt-5 leading-[1.1] tracking-[-0.02em]">
          Every email. Every meeting. Every call.<br /><span className="text-gray-500/60">Captured automatically.</span>
        </h2>
        <p className="mt-5 text-gray-400 max-w-[540px] text-[17px] leading-relaxed">
          Connect your Gmail and Google Calendar. Rubl reads every email thread, classifies it as sales-related or not,
          extracts contacts, companies, deal signals, and action items — then logs everything to your timeline.
          You don&apos;t enter data. You don&apos;t update records. It just happens.
        </p>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s) => (
            <div key={s.value}>
              <div className="text-[#ff6a2b] text-[42px] md:text-[52px] font-black leading-none">{s.value}</div>
              <div className="text-gray-300 text-[14px] mt-3 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   8. FEATURE DEEP-DIVES
   ═══════════════════════════════════════════════════════ */
const featureDeepDives = [
  {
    title: "Daily Intelligence Briefings",
    items: [
      "Personalized action plan every morning at 7am",
      "Which deals need attention, which follow-ups are overdue",
      "Auto-generated meeting prep with attendee context",
      "Post-meeting summaries with action items",
      "Pipeline changes overnight highlighted",
    ],
  },
  {
    title: "Deal Intelligence",
    items: [
      "Deal health scores based on behavioral signals",
      "Email response velocity tracking",
      "Meeting frequency and stakeholder engagement",
      "Sentiment trajectory analysis",
      "Competitor mention detection",
      "At-risk deal alerts before it's too late",
    ],
  },
  {
    title: "5-Minute Onboarding",
    items: [
      "Sign up with Google — one click",
      "Grant Gmail + Calendar access — single consent screen",
      "Watch Rubl scan your last 90 days of email",
      "See your pipeline — contacts, deals, activities auto-populated",
      "Get your first briefing — tomorrow morning at 7am",
    ],
  },
];

function FeatureDeepDives() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] max-w-[600px]">
          Your AI chief of staff.<br />
          Every morning.<br />
          No guessing.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 gap-12 max-w-[900px]">
          <div>
            {featureDeepDives.map((feature, i) => (
              <div
                key={feature.title}
                className={`border-l-[3px] cursor-pointer transition-all pl-5 py-2.5 ${
                  activeIdx === i ? "border-[#ff6a2b]" : "border-transparent hover:border-gray-300"
                }`}
                onClick={() => setActiveIdx(i)}
              >
                <span className={`text-[18px] font-bold ${
                  activeIdx === i ? "text-[#ff6a2b]" : "text-[#ff6a2b]/60"
                }`}>
                  {feature.title}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-3 animate-fade-in-up" key={activeIdx}>
            {featureDeepDives[activeIdx].items.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-gray-700 text-[15px]">
                <CheckIcon />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   9. COMPARISON SECTION
   ═══════════════════════════════════════════════════════ */
function ComparisonSection() {
  const rows = [
    { capability: "Zero manual data entry", sf: "No", hs: "No", rubl: "Full auto-capture" },
    { capability: "AI daily briefings", sf: "Add-on ($$$)", hs: "No", rubl: "Included" },
    { capability: "AI marketing agent", sf: "Separate product", hs: "Limited", rubl: "Built-in (Studio)" },
    { capability: "AI product demos", sf: "No", hs: "No", rubl: "Built-in (Showcase)" },
    { capability: "5-minute onboarding", sf: "3-12 months", hs: "~1 hour", rubl: "5 minutes" },
    { capability: "Signal-based forecasting", sf: "Enterprise add-on", hs: "Enterprise only", rubl: "Included" },
    { capability: "Rep-first design", sf: "Manager-first", hs: "Mixed", rubl: "Rep gets AI chief of staff" },
  ];

  return (
    <section className="text-white py-24" style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #1a1a2e 40%, #2e1a0a 100%)" }}>
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em]">
          Stop overpaying <span className="text-gray-500/60">for a system your team hates.</span>
        </h2>

        <div className="mt-14 bg-[#16162a] rounded-2xl border border-white/5 overflow-x-auto">
          <table className="w-full text-[12px] sm:text-[14px] min-w-[500px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 sm:py-4 px-3 sm:px-6 text-gray-400 font-medium">Capability</th>
                <th className="text-center py-3 sm:py-4 px-2 sm:px-4 text-gray-400 font-medium">Salesforce</th>
                <th className="text-center py-3 sm:py-4 px-2 sm:px-4 text-gray-400 font-medium">HubSpot</th>
                <th className="text-center py-3 sm:py-4 px-2 sm:px-4 text-[#ff6a2b]"><Brand className="text-[16px] sm:text-[18px]" /></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.capability} className="border-b border-white/5">
                  <td className="py-3 sm:py-3.5 px-3 sm:px-6 text-gray-300 font-medium">{row.capability}</td>
                  <td className="py-3 sm:py-3.5 px-2 sm:px-4 text-center text-gray-500">
                    {row.sf === "No" ? <XMark /> : row.sf}
                  </td>
                  <td className="py-3 sm:py-3.5 px-2 sm:px-4 text-center text-gray-500">
                    {row.hs === "No" ? <XMark /> : row.hs}
                  </td>
                  <td className="py-3.5 px-4 text-center text-white font-semibold">{row.rubl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-[#16162a] rounded-2xl p-8 md:p-10 border border-white/5">
          <h3 className="text-[24px] md:text-[28px] font-bold">The bottom line</h3>
          <p className="text-gray-400 mt-2 text-[15px] max-w-[600px] leading-relaxed">
            Salesforce costs $150+/user/month <em>before</em> implementation. HubSpot locks features behind enterprise tiers.
            Rubl gives you auto-capture, AI marketing, and AI demos at $79/user/month with zero implementation cost.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   10. ONBOARDING SECTION
   ═══════════════════════════════════════════════════════ */
function OnboardingSection() {
  const steps = [
    { num: "1", title: "Sign up with Google", desc: "One click" },
    { num: "2", title: "Grant Gmail + Calendar access", desc: "Single consent screen" },
    { num: "3", title: "Watch the magic", desc: "Rubl scans your last 90 days of email" },
    { num: "4", title: "See your pipeline", desc: "Contacts, deals, and activities — auto-populated" },
    { num: "5", title: "Get your first briefing", desc: "Tomorrow morning at 7am" },
  ];

  return (
    <section className="bg-[#4353ff] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black mb-4 tracking-[-0.02em]">
          Sign up. Connect Gmail. See your pipeline.<br />Five minutes.
        </h2>
        <p className="text-white/70 text-[17px] max-w-[560px] leading-relaxed mb-14">
          No consultants. No 3-month implementation. No training sessions. The CRM your team will actually use, because they never have to.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="group">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[16px] font-bold mb-3">
                {step.num}
              </div>
              <h3 className="text-[15px] font-bold leading-tight">{step.title}</h3>
              <p className="text-white/60 text-[13px] mt-1 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Progress bar mock */}
        <div className="mt-14 bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-[500px]">
          <div className="text-[14px] font-medium mb-3">Scanning emails...</div>
          <div className="w-full bg-white/10 rounded-full h-3 mb-3">
            <div className="bg-[#ff6a2b] h-3 rounded-full animate-progress" />
          </div>
          <div className="text-[13px] text-white/70">
            Found: <strong className="text-white">142 contacts</strong> &middot; <strong className="text-white">23 potential deals</strong> &middot; <strong className="text-white">847 activities</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   11. VALUE PROP CARD
   ═══════════════════════════════════════════════════════ */
function ValuePropCard() {
  return (
    <section className="bg-[#4353ff] py-4">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="bg-[#ff6a2b] rounded-2xl p-8 md:p-10 text-white">
          <p className="text-[18px] md:text-[22px] font-bold leading-snug max-w-[600px]">
            Built for reps who are tired of being data entry clerks. Rubl gives more than it takes.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              { value: "2+ hrs", label: "Saved per day — no data entry" },
              { value: "5 min", label: "From signup to seeing your pipeline" },
              { value: "98%+", label: "Email classification accuracy" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[28px] md:text-[38px] font-black leading-none">{s.value}</div>
                <div className="text-white/75 text-[13px] mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   12. FAQ SECTION
   ═══════════════════════════════════════════════════════ */
function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is my email data safe?",
      a: "Yes. Emails are processed by AI for extraction only — raw content is encrypted and not stored beyond processing. You see summaries, not raw emails. You can revoke access at any time. We're SOC 2 compliant.",
    },
    {
      q: "What if the AI gets something wrong?",
      a: "Every AI-created record shows confidence scores and links to the source email. One-click correction on anything. AI learns from your corrections.",
    },
    {
      q: "Does this replace Salesforce/HubSpot?",
      a: "Rubl can be your primary CRM — or it can sync with Salesforce/HubSpot bidirectionally. Start with Rubl alongside your existing CRM, migrate when you're ready.",
    },
    {
      q: "What if my team doesn't adopt it?",
      a: "That's the whole point. Your team doesn't need to \"adopt\" Rubl. There's nothing to adopt. No forms to fill. No fields to update. It works in the background.",
    },
    {
      q: "How accurate is the AI?",
      a: "Email classification: 98%+ accuracy. Contact extraction: 95%+ precision. Deal stage inference: 80%+ accuracy within one stage. Every metric is auditable and improving.",
    },
    {
      q: "Can I use just one product (CRM only, Studio only)?",
      a: "Every plan includes all three. You only use what you need. The products are stronger together, but each works standalone.",
    },
  ];

  return (
    <section className="bg-[#0d0d1a] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black tracking-[-0.02em] mb-12">Common questions</h2>
        <div className="max-w-[700px] space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 rounded-xl overflow-hidden">
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="text-[16px] font-semibold">{faq.q}</span>
                <span className="text-gray-500 text-xl">{openIdx === i ? "−" : "+"}</span>
              </button>
              {openIdx === i && (
                <div className="px-6 pb-4 text-gray-400 text-[14px] leading-relaxed animate-fade-in-up">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   13. TESTIMONIALS SECTION
   ═══════════════════════════════════════════════════════ */
function TestimonialsSection() {
  return (
    <section className="bg-white text-gray-900 py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[28px] md:text-[36px] font-black text-gray-900 mb-10 tracking-[-0.02em]">
          Built for reps who are tired of being data entry clerks.
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              quote: "I used to spend 45 minutes every morning updating Salesforce. Now I spend zero. Rubl captured everything overnight and told me exactly which deals to focus on.",
              name: "Account Executive",
              company: "SaaS Company",
            },
            {
              quote: "We switched from HubSpot. Onboarding took 5 minutes instead of 5 weeks. Our reps actually look at the CRM now because it gives them something useful.",
              name: "VP of Sales",
              company: "Growth-Stage Startup",
            },
            {
              quote: "Showcase is a game-changer. We had 47 AI demos run overnight while our team slept. Three of them booked meetings. That's pipeline we never would have had.",
              name: "Head of Growth",
              company: "B2B SaaS",
            },
          ].map((t, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
              <p className="text-gray-900 font-bold text-[15px] leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-200 border border-gray-300" />
                <div className="text-[12px]">
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-gray-500">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   14. PRICING SECTION
   ═══════════════════════════════════════════════════════ */
function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: "$79",
      period: "/user/month",
      desc: "For solo founders and small teams",
      popular: false,
      features: [
        "CRM auto-capture (Gmail + Calendar)",
        "Daily intelligence briefings",
        "Deal health scoring",
        "5 Studio image credits/month",
        "50 AI demos/month",
        "Email support",
      ],
    },
    {
      name: "Growth",
      price: "$149",
      period: "/user/month",
      desc: "For growing sales teams",
      popular: true,
      features: [
        "Everything in Starter, plus:",
        "Contact enrichment",
        "AI-drafted follow-up emails",
        "20 Studio image credits/month",
        "200 AI demos/month",
        "Team features & manager dashboard",
        "Priority support",
      ],
    },
    {
      name: "Business",
      price: "$249",
      period: "/user/month",
      desc: "For mid-market sales organizations",
      popular: false,
      features: [
        "Everything in Growth, plus:",
        "Signal-based forecasting",
        "Advanced deal analytics",
        "Unlimited Studio credits",
        "1,000 AI demos/month",
        "API access",
        "Dedicated success manager",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "For organizations with complex needs",
      popular: false,
      features: [
        "Everything in Business, plus:",
        "SSO / SAML",
        "SOC 2 compliance",
        "Custom SLA",
        "Dedicated infrastructure",
        "Custom integrations",
        "Quarterly business reviews",
      ],
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="text-center mb-14">
          <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 tracking-[-0.02em]">
            Simple pricing. No per-seat surprises.
          </h2>
          <p className="text-gray-500 text-[17px] mt-3 max-w-[500px] mx-auto">
            Every plan includes the CRM, Studio, and Showcase. No hidden fees. No consultants. No 12-month contracts.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-6 border ${
                tier.popular
                  ? "border-[#ff6a2b] bg-white shadow-xl shadow-orange-500/10 relative"
                  : "border-gray-200 bg-white"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff6a2b] text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-[20px] font-bold text-gray-900">{tier.name}</h3>
              <div className="mt-2">
                <span className="text-[36px] font-black text-gray-900">{tier.price}</span>
                <span className="text-gray-500 text-[14px]">{tier.period}</span>
              </div>
              <p className="text-gray-500 text-[13px] mt-1 mb-5">{tier.desc}</p>
              <Link
                href="/waitlist"
                className={`w-full py-3 font-bold text-[15px] transition mb-5 ${
                  tier.popular
                    ? "bg-[#ff6a2b] hover:bg-[#e85a1f] text-white shadow-lg shadow-orange-500/20"
                    : tier.name === "Enterprise"
                    ? "bg-gray-900 hover:bg-gray-800 text-white"
                    : "border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                }`}
              >
                {tier.name === "Enterprise" ? "Talk to Sales" : "Start Free Trial"}
              </Link>
              <ul className="space-y-2">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-gray-600">
                    <CheckIcon />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-[13px] mt-8">
          14-day free trial. No credit card required. Save 20% with annual billing.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   15. BOTTOM CTA
   ═══════════════════════════════════════════════════════ */
function BottomCTA() {
  return (
    <section className="text-white py-28" style={{ background: "linear-gradient(180deg, #4353ff 0%, #5a4aff 30%, #8b5cf6 55%, #d97706 80%, #f97316 100%)" }}>
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-black leading-[1.1] tracking-[-0.02em] max-w-[700px] mx-auto">
          The CRM that builds itself. The marketing engine that never sleeps. The demo agent that works 24/7.
        </h2>
        <p className="mt-5 text-white/70 text-[17px] max-w-[500px] mx-auto leading-relaxed">
          Join the teams that stopped entering data and started closing deals.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/waitlist"
            className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20"
          >
            Get Started Free
          </Link>
          <Link
            href="/waitlist"
            className="bg-white text-gray-900 font-bold px-8 py-3.5 text-[16px] hover:bg-gray-100 transition"
          >
            Book a Demo With a Human
          </Link>
        </div>
        <p className="mt-6 text-white/50 text-[14px]">
          5-minute setup. No credit card required. No consultants needed. Ever.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <HeroSection />
      <ProblemStats />
      <ProductsSection />
      <FlywheelSection />
      <DataCaptureSection />
      <FeatureDeepDives />
      <ComparisonSection />
      <OnboardingSection />
      <ValuePropCard />
      <FAQSection />
      <TestimonialsSection />
      <PricingSection />
      <BottomCTA />
      <Footer />
    </main>
  );
}
