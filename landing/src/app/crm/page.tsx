"use client";

import { useState } from "react";
import { Brand, ArrowRight, CheckIcon, TopBanner, Navbar, Footer } from "../components";

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="bg-[#4353ff] text-white pb-0">
      <div className="max-w-[1200px] mx-auto px-8 pt-20 pb-16">
        <span className="inline-block border border-white/30 text-white/80 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          <Brand className="text-[13px]" /> CRM
        </span>
        <h1 className="text-[48px] sm:text-[56px] md:text-[68px] lg:text-[80px] font-black leading-[1.02] max-w-[700px] tracking-[-0.03em]">
          The Invisible CRM
        </h1>
        <p className="mt-6 text-[18px] md:text-[20px] text-white/75 max-w-[560px] leading-[1.6] font-medium">
          Connect your email. <Brand className="text-[22px]" /> handles the rest. Every interaction captured, every deal tracked, every morning briefed — without you touching a single form.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-10 py-4 text-[17px] transition shadow-lg shadow-orange-500/20">
            <span className="hidden sm:inline">Start Free — See Your Pipeline in 5 Minutes</span><span className="sm:hidden">Start Free</span>
          </button>
        </div>
      </div>

      {/* Dashboard mock — overlaps into next section */}
      <div className="max-w-[1200px] mx-auto px-8 relative z-10" style={{ marginBottom: "-80px" }}>
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <div className="bg-[#1a1a2e] text-white px-5 py-3 flex items-center gap-4 text-sm">
            <span className="font-semibold"><Brand className="text-[16px]" /> CRM</span>
            <span className="ml-auto text-white/40 text-xs">Activity Timeline</span>
          </div>
          <div className="p-6 space-y-3">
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
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   HOW IT WORKS — 3 STEPS
   ═══════════════════════════════════════════════════════ */
function HowItWorks() {
  const steps = [
    {
      num: "1",
      title: "Connect",
      desc: "Sign up with Google. Grant Gmail and Calendar access. One click.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4353ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M13.8 12H3" />
        </svg>
      ),
    },
    {
      num: "2",
      title: "Capture",
      desc: "Rubl scans your last 90 days of email. AI classifies every thread, extracts contacts, detects deals, and logs activities. Your pipeline appears in minutes.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4353ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      ),
    },
    {
      num: "3",
      title: "Sell",
      desc: "Every morning, get a briefing that tells you what to focus on. Before every meeting, get auto-generated prep notes. After every meeting, get a summary with action items.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4353ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white pt-28 pb-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] mb-4">
          How it works
        </h2>
        <p className="text-gray-500 text-[17px] max-w-[500px] leading-relaxed mb-16">
          Three steps. Five minutes. A pipeline that builds itself.
        </p>
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step) => (
            <div key={step.num} className="relative">
              <div className="w-14 h-14 rounded-2xl bg-[#4353ff]/10 flex items-center justify-center mb-5">
                {step.icon}
              </div>
              <div className="text-[#ff6a2b] text-[13px] font-bold uppercase tracking-widest mb-2">Step {step.num}</div>
              <h3 className="text-[24px] font-black text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FEATURE DEEP-DIVES — NUMBERED SECTIONS
   ═══════════════════════════════════════════════════════ */
function FeatureDeepDives() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      num: "01",
      title: "Auto-Capture",
      subtitle: "Every interaction. Zero effort.",
      desc: "Connect Gmail and Calendar. Rubl captures every email thread, classifies it as sales-related or not, extracts contacts, companies, deal signals, and action items — then logs everything to your timeline automatically.",
      items: [
        "Gmail push notifications — real-time email capture",
        "AI classifies sales emails with 98%+ accuracy",
        "Extracts names, titles, companies, budget signals, timelines",
        "Auto-creates contacts with fuzzy deduplication",
        "Auto-detects deals from conversation patterns",
        "Infers deal stages from language (82%+ confidence)",
        "Calendar sync with attendee cross-referencing",
      ],
    },
    {
      num: "02",
      title: "Intelligence",
      subtitle: "Your AI chief of staff.",
      desc: "Every morning at 7am, Rubl generates a personalized briefing. Which deals need attention, which follow-ups are overdue, what happened overnight. Before every meeting, auto-generated prep notes with full context.",
      items: [
        "Daily briefings — personalized action plan every morning",
        "Meeting prep notes — 30 min before every external meeting",
        "Deal health scoring — behavioral signals, not gut feelings",
        "At-risk deal alerts — proactive notification when deals stall",
        "Follow-up reminders — forgotten action items flagged",
        "Next-best-action suggestions after every interaction",
        "Relationship mapping — champions, blockers, decision-makers",
      ],
    },
    {
      num: "03",
      title: "AI-Drafted Communications",
      subtitle: "Write less. Close more.",
      desc: "After every meeting, Rubl drafts follow-up emails from the meeting context. Personalized outbound using contact profiles and deal history. Review, edit, send — or set it to auto-send routine messages.",
      items: [
        "Post-meeting follow-up emails — drafted from meeting context",
        "Personalized outbound — using contact profile and deal history",
        "Approval workflow — review and edit before sending",
        "Configurable autonomy — full review to auto-send routine messages",
      ],
    },
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          DEEP DIVE
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] max-w-[600px] mb-16">
          Three pillars of the invisible CRM.
        </h2>

        {features.map((feature, idx) => (
          <div key={feature.num} className={`mb-16 last:mb-0 ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <span className="text-[40px] sm:text-[64px] font-black text-gray-200 leading-none block">{feature.num}</span>
                <h3 className="text-[28px] font-black text-gray-900 mt-2 mb-2">{feature.title}</h3>
                <p className="text-[#ff6a2b] font-semibold text-[15px] mb-4">{feature.subtitle}</p>
                <p className="text-gray-500 text-[15px] leading-relaxed mb-6">{feature.desc}</p>
              </div>
              <div className="space-y-3">
                {feature.items.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-gray-700 text-[15px]">
                    <CheckIcon />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            {idx < features.length - 1 && <div className="border-b border-gray-200 mt-16" />}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FOR SALES REPS
   ═══════════════════════════════════════════════════════ */
function ForSalesReps() {
  const points = [
    "2+ hours saved per day (no data entry)",
    "Morning briefing with your exact priorities",
    "Pre-meeting prep notes with full context",
    "Post-meeting summaries with action items",
    "Deal health alerts before it's too late",
    "AI-drafted emails you just review and send",
  ];

  return (
    <section className="bg-[#4353ff] text-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em]">
          Finally, a CRM that gives more than it takes.
        </h2>
        <p className="mt-4 text-white/70 text-[17px] max-w-[560px] leading-relaxed">
          Every CRM you&apos;ve used was built for your manager. <Brand className="text-[20px]" /> is built for you.
          It captures your interactions so you don&apos;t have to. It tells you what to focus on so you don&apos;t have to guess.
        </p>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {points.map((point) => (
            <div key={point} className="flex items-start gap-3 bg-white/[0.08] border border-white/[0.12] rounded-xl px-5 py-4">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
                <circle cx="9" cy="9" r="9" fill="#ff6a2b" />
                <path d="M5.5 9L8 11.5L12.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[15px] font-medium">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   FOR SALES LEADERS
   ═══════════════════════════════════════════════════════ */
function ForSalesLeaders() {
  const points = [
    "Accurate pipeline data (auto-captured, not self-reported)",
    "Signal-based forecasting (behavioral, not intuition)",
    "Deal health visibility across the team",
    "Rep performance metrics without micromanaging",
    "Clean dashboards that reflect reality",
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em]">
              Clean data without nagging your team.
            </h2>
            <p className="mt-4 text-gray-500 text-[17px] leading-relaxed">
              Your reps hate CRM because it&apos;s work that doesn&apos;t help them sell. So they don&apos;t do it, and your data is garbage.
              <Brand className="text-[20px]" /> breaks this cycle: reps get value from the system, so they engage with it. Data quality improves as a side effect.
            </p>
            <div className="mt-8 space-y-3">
              {points.map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-gray-700 text-[15px]">
                  <CheckIcon />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-4">MANAGER DASHBOARD</div>
            <div className="space-y-4">
              {[
                { label: "Pipeline Value", value: "$2.4M", change: "+18%", color: "text-green-600" },
                { label: "Deals at Risk", value: "3", change: "-2 from last week", color: "text-green-600" },
                { label: "Forecast Accuracy", value: "87%", change: "+12% vs gut feeling", color: "text-green-600" },
                { label: "Avg. Data Freshness", value: "< 1 hour", change: "was 3 days", color: "text-green-600" },
              ].map((metric) => (
                <div key={metric.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-gray-600 text-[14px]">{metric.label}</span>
                  <div className="text-right">
                    <span className="text-gray-900 font-bold text-[16px]">{metric.value}</span>
                    <span className={`block text-[11px] ${metric.color}`}>{metric.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   INTEGRATIONS STRIP
   ═══════════════════════════════════════════════════════ */
function IntegrationsStrip() {
  const integrations = [
    { name: "Gmail", status: "live" },
    { name: "Google Calendar", status: "live" },
    { name: "HubSpot", status: "live" },
    { name: "Salesforce", status: "coming soon" },
    { name: "Slack", status: "coming soon" },
    { name: "Clearbit", status: "live" },
  ];

  return (
    <section className="bg-gray-50 py-16 border-y border-gray-100">
      <div className="max-w-[1200px] mx-auto px-8">
        <h3 className="text-center text-[13px] text-gray-400 font-bold uppercase tracking-widest mb-8">
          Integrations
        </h3>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
          {integrations.map((int) => (
            <div key={int.name} className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-5 py-3">
              <span className="text-[15px] font-semibold text-gray-900">{int.name}</span>
              {int.status === "coming soon" && (
                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">Coming soon</span>
              )}
            </div>
          ))}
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
          Works even better with Studio and Showcase
        </h2>
        <p className="text-gray-500 text-center text-[16px] max-w-[500px] mx-auto mb-12">
          CRM data powers Studio campaigns. Showcase demos feed leads back into CRM. One platform, one brain.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-[800px] mx-auto">
          <a href="/studio" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> Studio</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">Your AI Marketing Engine — generate on-brand content, plan campaigns, publish everywhere.</p>
            <span className="text-[#ff6a2b] font-semibold text-[14px]">
              Learn more <ArrowRight />
            </span>
          </a>
          <a href="/showcase" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> Showcase</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">AI Product Demos, 24/7 — prospects get interactive demos on your website, every demo creates a CRM lead.</p>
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
          Stop entering data. Start closing deals.
        </h2>
        <p className="mt-5 text-white/70 text-[17px] max-w-[500px] mx-auto leading-relaxed">
          5-minute setup. No credit card required. No consultants needed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20">
            <span className="hidden sm:inline">Start Free — See Your Pipeline in 5 Minutes</span><span className="sm:hidden">Start Free</span>
          </button>
          <button className="bg-white text-gray-900 font-bold px-8 py-3.5 text-[16px] hover:bg-gray-100 transition">
            Book a Demo With a Human
          </button>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════ */
export default function CRMPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeatureDeepDives />
      <ForSalesReps />
      <ForSalesLeaders />
      <IntegrationsStrip />
      <CrossSell />
      <BottomCTA />
      <Footer />
    </main>
  );
}
