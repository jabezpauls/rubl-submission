"use client";

import { useState } from "react";
import { Brand, CheckIcon, XMark, TopBanner, Navbar, Footer } from "../components";

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h1 className="text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-black text-gray-900 leading-[1.05] tracking-[-0.03em] max-w-[800px] mx-auto">
          Simple pricing. No per-seat surprises.
        </h1>
        <p className="mt-5 text-gray-500 text-[17px] md:text-[19px] max-w-[600px] mx-auto leading-relaxed">
          Every plan includes the CRM, Studio, and Showcase. No hidden fees. No consultants. No 12-month contracts.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   PRICING CARDS
   ═══════════════════════════════════════════════════════ */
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

function PricingCards() {
  return (
    <section className="bg-white pb-20">
      <div className="max-w-[1200px] mx-auto px-8">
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
              <button
                className={`w-full py-3 font-bold text-[15px] transition mb-5 ${
                  tier.popular
                    ? "bg-[#ff6a2b] hover:bg-[#e85a1f] text-white shadow-lg shadow-orange-500/20"
                    : tier.name === "Enterprise"
                    ? "bg-gray-900 hover:bg-gray-800 text-white"
                    : "border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                }`}
              >
                {tier.name === "Enterprise" ? "Talk to Sales" : "Start Free Trial"}
              </button>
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
   COMPARISON TABLE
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

        <div className="mt-14 bg-[#16162a] rounded-2xl border border-white/5 overflow-hidden overflow-x-auto">
          <table className="w-full text-[12px] sm:text-[14px] min-w-[500px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-3 sm:px-6 text-gray-400 font-medium">Capability</th>
                <th className="text-center py-4 px-2 sm:px-4 text-gray-400 font-medium">Salesforce</th>
                <th className="text-center py-4 px-2 sm:px-4 text-gray-400 font-medium">HubSpot</th>
                <th className="text-center py-4 px-2 sm:px-4 text-[#ff6a2b]"><Brand className="text-[18px]" /></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.capability} className="border-b border-white/5">
                  <td className="py-3.5 px-3 sm:px-6 text-gray-300 font-medium">{row.capability}</td>
                  <td className="py-3.5 px-2 sm:px-4 text-center text-gray-500">
                    {row.sf === "No" ? <XMark /> : row.sf}
                  </td>
                  <td className="py-3.5 px-2 sm:px-4 text-center text-gray-500">
                    {row.hs === "No" ? <XMark /> : row.hs}
                  </td>
                  <td className="py-3.5 px-2 sm:px-4 text-center text-white font-semibold">{row.rubl}</td>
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
   FAQ SECTION
   ═══════════════════════════════════════════════════════ */
function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is there a free trial?",
      a: "Yes. 14 days, full access to every feature in your chosen plan. No credit card required.",
    },
    {
      q: "Can I start with just the CRM?",
      a: "Every plan includes all three products — CRM, Studio, and Showcase. You only use what you need, but they\u2019re all included.",
    },
    {
      q: 'What counts as a "user"?',
      a: "Anyone who logs into your Rubl workspace. Prospects who interact with Showcase demos don\u2019t count as users.",
    },
    {
      q: "What if I exceed the Showcase demo limit?",
      a: "We\u2019ll let you know when you\u2019re approaching your limit. You can upgrade to a higher plan or purchase additional demo packs.",
    },
    {
      q: "Do you offer annual billing?",
      a: "Yes. Save 20% when you pay annually instead of monthly.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. No long-term contracts. Cancel anytime from your billing settings \u2014 no questions asked.",
    },
  ];

  return (
    <section className="bg-[#0d0d1a] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black tracking-[-0.02em] mb-12">Pricing FAQ</h2>
        <div className="max-w-[700px] space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 rounded-xl overflow-hidden">
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-white/5 transition"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="text-[16px] font-semibold">{faq.q}</span>
                <span className="text-gray-500 text-xl">{openIdx === i ? "\u2212" : "+"}</span>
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
   BOTTOM CTA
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
          <button className="text-center bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20">
            Get Started Free
          </button>
          <button className="text-center bg-white text-gray-900 font-bold px-8 py-3.5 text-[16px] hover:bg-gray-100 transition">
            Book a Demo With a Human
          </button>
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
export default function PricingPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <HeroSection />
      <PricingCards />
      <ComparisonSection />
      <FAQSection />
      <BottomCTA />
      <Footer />
    </main>
  );
}
