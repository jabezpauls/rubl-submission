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
          <Brand className="text-[13px]" /> Showcase
        </span>
        <h1 className="text-[48px] sm:text-[56px] md:text-[68px] lg:text-[80px] font-black leading-[1.02] max-w-[800px] tracking-[-0.03em]">
          AI Product Demos. 24/7. On Your Website.
        </h1>
        <p className="mt-6 text-[18px] md:text-[20px] text-white/75 max-w-[560px] leading-[1.6] font-medium">
          Upload your product knowledge. Prospects get interactive, conversational AI demos — personalized to their role, qualifying while demoing. Every demo creates an enriched lead in your CRM.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-10 py-4 text-[17px] transition shadow-lg shadow-orange-500/20">
            Set Up Your First AI Demo
          </button>
        </div>
      </div>

      {/* Demo widget mock */}
      <div className="max-w-[1200px] mx-auto px-8 relative z-10" style={{ marginBottom: "-80px" }}>
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <div className="bg-[#1a1a2e] text-white px-5 py-3 flex items-center gap-4 text-sm">
            <span className="font-semibold"><Brand className="text-[16px]" /> Showcase</span>
            <span className="ml-auto text-white/40 text-xs">AI Demo Widget</span>
          </div>
          <div className="p-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#4353ff] flex items-center justify-center text-white text-[11px] font-bold">AI</div>
                <span className="text-[12px] text-gray-500">Showcase Demo Agent</span>
              </div>
              <div className="space-y-3 text-[13px]">
                <div className="bg-white rounded-lg p-3 border border-gray-200 text-gray-700">
                  Welcome! I&apos;m here to walk you through our product. What&apos;s your role and what are you looking for?
                </div>
                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100 text-blue-800 ml-8">
                  I&apos;m a VP of Engineering — interested in the GitHub integration and how it works for teams of 50.
                </div>
                <div className="bg-white rounded-lg p-3 border border-gray-200 text-gray-700">
                  Great question! For engineering teams of 50, our GitHub integration provides real-time commit tracking, PR velocity metrics, and automated sprint reports. Let me show you the dashboard...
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
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   THE PROBLEM
   ═══════════════════════════════════════════════════════ */
function TheProblem() {
  return (
    <section className="bg-white pt-28 pb-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em]">
              Your best prospects leave without seeing your product.
            </h2>
            <p className="mt-6 text-gray-500 text-[17px] leading-relaxed">
              68% of B2B buyers prefer to self-serve before talking to sales. But your &ldquo;Request a Demo&rdquo; button leads to a form, a 3-day wait, and a 30-minute call where half the time is spent on discovery.
            </p>
            <p className="mt-4 text-gray-500 text-[17px] leading-relaxed">
              By then, your prospect has already demoed three competitors.
            </p>
            <p className="mt-6 text-[#ff6a2b] font-bold text-[18px]">
              What if your product could demo itself — right now, on your website, at 2am on a Sunday?
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-[80px] sm:text-[120px] font-black text-[#ff6a2b] leading-none">68%</div>
            <p className="text-gray-500 text-[15px] text-center mt-2 max-w-[300px]">
              of B2B buyers prefer to self-serve before talking to sales
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   HOW IT WORKS — FOR COMPANIES
   ═══════════════════════════════════════════════════════ */
function HowItWorksCompanies() {
  const steps = [
    {
      num: "1",
      title: "Upload Your Knowledge",
      desc: "Upload product docs, screenshots, video clips, FAQ, and pricing. Or just give us your URL — we'll crawl your website and ingest everything automatically.",
      time: "15 minutes",
    },
    {
      num: "2",
      title: "Configure Your Demo",
      desc: "Define prospect personas, set qualification criteria, choose the AI's tone, and configure what happens after the demo (book a meeting, start a trial, send resources).",
      time: "10 minutes",
    },
    {
      num: "3",
      title: "Share & Embed",
      desc: "Get a shareable demo link or embed a \"Get AI Demo\" widget on your website. Prospects click, and the AI takes over.",
      time: "2 minutes",
    },
    {
      num: "4",
      title: "Watch the Leads Flow",
      desc: "Every demo creates a CRM contact with qualification score, features discussed, questions asked, and objections raised. Hot leads get auto-routed to your AEs with full context.",
      time: "Automatic",
    },
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          FOR COMPANIES
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] mb-16">
          Set up in under 30 minutes.
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="group relative bg-white border border-gray-200 -ml-px first:ml-0 first:rounded-l-2xl last:rounded-r-2xl p-7 hover:shadow-lg transition-all duration-300"
            >
              <span className="text-[40px] sm:text-[64px] font-black leading-none text-gray-100 group-hover:text-[#4353ff]/15 transition-colors duration-300 block">
                {step.num}
              </span>
              <h3 className="text-[18px] font-black mt-3 mb-2 tracking-[-0.01em] text-gray-900">{step.title}</h3>
              <p className="text-gray-500 text-[14px] leading-relaxed mb-4">{step.desc}</p>
              <span className="text-[11px] font-bold text-[#ff6a2b] bg-[#ff6a2b]/10 px-2.5 py-1 rounded-full">{step.time}</span>

              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-gray-200 items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#4353ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
   HOW IT WORKS — FOR PROSPECTS
   ═══════════════════════════════════════════════════════ */
function HowItWorksProspects() {
  const differentiators = [
    "Conversational, not scripted — the AI adapts to your questions",
    "Personalized to your role — an engineer sees different features than a CEO",
    "Visual, not just text — product screenshots and videos synced to the conversation",
    "Qualifying, not interrogating — AI learns about your needs through natural conversation",
    "Available right now — no form, no wait, no scheduling",
  ];

  return (
    <section className="bg-[#4353ff] text-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em]">
          See the product. Right now.<br />
          <span className="text-white/50">No forms. No waiting.</span>
        </h2>
        <p className="mt-6 text-white/70 text-[17px] max-w-[560px] leading-relaxed">
          Click &ldquo;Get AI Demo&rdquo; on any website using <Brand className="text-[20px]" /> Showcase. An AI guide starts a conversation — asks about your role, your challenges, what you&apos;re looking for. Then walks you through the product with screenshots, video clips, and live annotations tailored to your needs.
        </p>
        <div className="mt-12 space-y-4 max-w-[600px]">
          {differentiators.map((item) => (
            <div key={item} className="flex items-start gap-3 bg-white/[0.08] border border-white/[0.12] rounded-xl px-5 py-4">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0 mt-0.5">
                <circle cx="9" cy="9" r="9" fill="#ff6a2b" />
                <path d="M5.5 9L8 11.5L12.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[15px] font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   DEMO ANALYTICS
   ═══════════════════════════════════════════════════════ */
function DemoAnalytics() {
  return (
    <section
      className="text-white py-24"
      style={{ background: "linear-gradient(180deg, #0d0d1a 0%, #111127 30%, #0d0d1a 100%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-8">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded mb-6">
          ANALYTICS
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
          Your demos are a goldmine<br />of product intelligence.
        </h2>
        <p className="text-gray-400 text-[17px] max-w-[500px] leading-relaxed mb-14">
          Every AI demo generates data you never had before. What prospects actually want to know, which features matter most, and where they drop off.
        </p>

        {/* Dashboard mock */}
        <div className="bg-[#16162a] rounded-2xl border border-white/10 p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total Demos", value: "847", change: "+23% this week" },
              { label: "Completion Rate", value: "72%", change: "+5% vs last month" },
              { label: "Avg. Duration", value: "8.4 min", change: "Optimal range" },
              { label: "Meetings Booked", value: "142", change: "17% conversion" },
            ].map((metric) => (
              <div key={metric.label} className="bg-white/5 rounded-xl p-5 border border-white/5">
                <div className="text-gray-400 text-[12px] font-medium mb-1">{metric.label}</div>
                <div className="text-white text-[28px] font-black">{metric.value}</div>
                <div className="text-green-400 text-[11px] mt-1">{metric.change}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Most-asked questions */}
            <div className="bg-white/5 rounded-xl p-5 border border-white/5">
              <h4 className="text-white font-bold text-[14px] mb-4">Most-Asked Questions</h4>
              <div className="space-y-3">
                {[
                  { question: "How does the GitHub integration work?", count: 124 },
                  { question: "What's the pricing for 50 seats?", count: 98 },
                  { question: "Do you support SSO/SAML?", count: 87 },
                  { question: "Can I import from Salesforce?", count: 76 },
                  { question: "Is there an API?", count: 64 },
                ].map((q) => (
                  <div key={q.question} className="flex items-center justify-between">
                    <span className="text-gray-300 text-[13px]">{q.question}</span>
                    <span className="text-gray-500 text-[12px] font-mono">{q.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversion funnel */}
            <div className="bg-white/5 rounded-xl p-5 border border-white/5">
              <h4 className="text-white font-bold text-[14px] mb-4">Conversion Funnel</h4>
              <div className="space-y-3">
                {[
                  { stage: "Demo Started", value: 847, pct: 100 },
                  { stage: "Demo Completed", value: 610, pct: 72 },
                  { stage: "Qualified", value: 312, pct: 37 },
                  { stage: "Meeting Booked", value: 142, pct: 17 },
                  { stage: "Deal Created", value: 89, pct: 11 },
                ].map((s) => (
                  <div key={s.stage}>
                    <div className="flex items-center justify-between text-[13px] mb-1">
                      <span className="text-gray-300">{s.stage}</span>
                      <span className="text-gray-500">{s.value} ({s.pct}%)</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5">
                      <div className="bg-[#4353ff] h-1.5 rounded-full" style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   CRM INTEGRATION
   ═══════════════════════════════════════════════════════ */
function CRMIntegration() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em]">
              Every demo becomes a CRM record. Automatically.
            </h2>
            <p className="mt-6 text-gray-500 text-[17px] leading-relaxed">
              When a prospect finishes a Showcase demo, <Brand className="text-[20px]" /> creates a contact in your CRM with: name, email, company, role, qualification score, features they were interested in, questions they asked, and objections they raised.
            </p>
            <p className="mt-4 text-gray-500 text-[17px] leading-relaxed">
              If they score above your threshold, a deal is auto-created and your AE gets notified with full context.
            </p>
            <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-5 text-[13px] text-gray-600 leading-relaxed">
              <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-2">YOUR MORNING BRIEFING</div>
              &ldquo;2 prospects completed Showcase demos overnight. TechCorp (score: 87/100) — most interested in GitHub integration, concerned about pricing for 50 seats.&rdquo;
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-4">AUTO-CREATED CRM RECORD</div>
            <div className="space-y-3">
              {[
                { label: "Name", value: "Alex Johnson" },
                { label: "Company", value: "TechCorp" },
                { label: "Role", value: "VP of Engineering" },
                { label: "Email", value: "alex@techcorp.io" },
                { label: "Qualification Score", value: "87/100", highlight: true },
                { label: "Top Features", value: "GitHub integration, SSO, API" },
                { label: "Key Question", value: "Pricing for 50 seats" },
                { label: "Objection", value: "Concerned about migration time" },
                { label: "Demo Duration", value: "12 minutes" },
                { label: "Source", value: "Website widget" },
              ].map((item) => (
                <div key={item.label} className="flex items-start justify-between py-1.5 border-b border-gray-100 last:border-0">
                  <span className="text-gray-400 text-[13px]">{item.label}</span>
                  <span className={`text-[13px] font-medium text-right ${item.highlight ? "text-green-600" : "text-gray-900"}`}>{item.value}</span>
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
   EMBEDDABLE WIDGET
   ═══════════════════════════════════════════════════════ */
function EmbeddableWidget() {
  return (
    <section className="bg-gray-50 py-20 border-y border-gray-100">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[28px] md:text-[36px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em]">
              Add AI demos with one line of code.
            </h2>
            <p className="mt-4 text-gray-500 text-[16px] leading-relaxed">
              Drop a single script tag on your website. A branded &ldquo;Get AI Demo&rdquo; button appears. When prospects click, they get an instant, personalized demo experience — right on your site.
            </p>
            <div className="mt-4 space-y-2 text-gray-500 text-[14px]">
              <div className="flex items-start gap-2"><CheckIcon /> <span>No redirects. No new tabs.</span></div>
              <div className="flex items-start gap-2"><CheckIcon /> <span>Configurable position and trigger (click, scroll, exit intent)</span></div>
              <div className="flex items-start gap-2"><CheckIcon /> <span>Fully brandable to match your site</span></div>
            </div>
          </div>
          <div className="bg-[#1a1a2e] rounded-2xl p-6 text-[13px] font-mono text-gray-300 overflow-x-auto">
            <div className="text-[11px] text-gray-500 mb-3">HTML</div>
            <pre className="whitespace-pre-wrap">
              <span className="text-gray-500">&lt;!-- Add Rubl Showcase to your website --&gt;</span>{"\n"}
              <span className="text-purple-400">&lt;script</span>{"\n"}
              {"  "}<span className="text-blue-300">src</span>=<span className="text-green-400">&quot;https://showcase.rubl.io/widget.js&quot;</span>{"\n"}
              {"  "}<span className="text-blue-300">data-key</span>=<span className="text-green-400">&quot;your-api-key&quot;</span>{"\n"}
              {"  "}<span className="text-blue-300">data-position</span>=<span className="text-green-400">&quot;bottom-right&quot;</span>{"\n"}
              <span className="text-purple-400">/&gt;</span>
            </pre>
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
          Showcase demos feed leads into CRM. Studio content powers the demo conversations. Everything connected.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-[800px] mx-auto">
          <a href="/crm" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> CRM</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">The Invisible CRM — every Showcase demo auto-creates a CRM record with full qualification data.</p>
            <span className="text-[#ff6a2b] font-semibold text-[14px]">
              Learn more <ArrowRight />
            </span>
          </a>
          <a href="/studio" className="group bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-2xl p-7 transition">
            <div className="text-[20px] font-black text-gray-900 mb-2"><Brand className="text-[22px]" /> Studio</div>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-4">Your AI Marketing Engine — Studio-generated content powers richer Showcase demo experiences.</p>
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
          Product demos that run while you sleep.
        </h2>
        <p className="mt-5 text-white/70 text-[17px] max-w-[500px] mx-auto leading-relaxed">
          Set up in 15 minutes. Wake up to qualified leads.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20">
            Set Up Your First AI Demo
          </button>
          <button className="bg-white text-gray-900 font-bold px-8 py-3.5 text-[16px] hover:bg-gray-100 transition">
            Book a Demo With a Human
          </button>
        </div>
        <p className="mt-6 text-white/50 text-[14px]">
          15-minute setup. No credit card required. No coding needed.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════ */
export default function ShowcasePage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <Hero />
      <TheProblem />
      <HowItWorksCompanies />
      <HowItWorksProspects />
      <DemoAnalytics />
      <CRMIntegration />
      <EmbeddableWidget />
      <CrossSell />
      <BottomCTA />
      <Footer />
    </main>
  );
}
