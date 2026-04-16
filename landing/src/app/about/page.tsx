"use client";

import { Brand, TopBanner, Navbar, Footer } from "../components";

/* ═══════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="bg-[#4353ff] text-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h1 className="text-[40px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-black leading-[1.05] tracking-[-0.03em] max-w-[800px]">
          We built <Brand className="text-[inherit]" /> because we hated our CRM.
        </h1>
        <p className="mt-8 text-[18px] md:text-[20px] text-white/75 max-w-[640px] leading-[1.7] font-medium">
          Every CRM we&apos;ve ever used had the same fundamental flaw: it was built for the person
          who buys it (the VP of Sales), not the person who uses it (the rep). The result? Reps
          spend hours entering data that helps their manager build reports — and get nothing in return.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   THE QUESTION
   ═══════════════════════════════════════════════════════ */
function TheQuestion() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] max-w-[700px]">
          We asked a simple question: What if the CRM gave value to the rep first?
        </h2>
        <div className="mt-10 space-y-5 max-w-[640px]">
          <p className="text-gray-500 text-[17px] leading-[1.7]">
            What if it captured data automatically, so reps never touch a form?
          </p>
          <p className="text-gray-500 text-[17px] leading-[1.7]">
            What if it generated daily briefings, so reps know exactly what to focus on?
          </p>
          <p className="text-gray-500 text-[17px] leading-[1.7]">
            What if it scored deals based on real signals, not self-reported probability?
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   WHAT WE'RE BUILDING
   ═══════════════════════════════════════════════════════ */
function WhatWereBuilding() {
  const products = [
    {
      name: "CRM",
      tagline: "The CRM that builds itself.",
      desc: "Auto-captures every interaction from email and calendar. Zero data entry, ever.",
    },
    {
      name: "Studio",
      tagline: "A marketing engine from a conversation.",
      desc: "Describe your campaign. Studio generates content, plans distribution, and publishes everywhere.",
    },
    {
      name: "Showcase",
      tagline: "A demo platform that qualifies prospects while you sleep.",
      desc: "AI-powered product demos on your website, 24/7. Every visitor becomes a scored lead.",
    },
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] mb-4">
          That&apos;s <Brand className="text-[inherit]" />.
        </h2>
        <p className="text-gray-500 text-[17px] max-w-[500px] leading-relaxed mb-16">
          Three products. One platform. Built for the people who actually sell.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white border border-gray-200 p-8 hover:shadow-lg transition"
            >
              <div className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mb-4">
                {product.name}
              </div>
              <h3 className="text-[20px] font-black text-gray-900 mb-2">
                <Brand className="text-[22px]" /> {product.name}
              </h3>
              <p className="text-[#ff6a2b] font-semibold text-[14px] mb-3">{product.tagline}</p>
              <p className="text-gray-500 text-[14px] leading-relaxed">{product.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-16 text-[20px] md:text-[24px] font-black text-gray-900 tracking-[-0.02em]">
          We&apos;re building the revenue platform we always wished we had.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   VALUES / CULTURE
   ═══════════════════════════════════════════════════════ */
function Values() {
  const values = [
    {
      title: "Rep-first",
      desc: "We build for the person who uses the product, not the person who buys it. If reps love it, managers will too.",
    },
    {
      title: "Zero busywork",
      desc: "If a machine can do it, a human shouldn't. We automate everything that doesn't require human judgment.",
    },
    {
      title: "Honest metrics",
      desc: "We show confidence scores, not black boxes. You always know why the AI made a decision and how certain it is.",
    },
    {
      title: "Ship fast",
      desc: "Weekly releases, not quarterly roadmaps. We iterate in public and let customers guide what we build next.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <span className="inline-block border border-[#ff6a2b] text-[#ff6a2b] text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 mb-6">
          Our Values
        </span>
        <h2 className="text-[36px] md:text-[48px] font-black text-gray-900 leading-[1.1] tracking-[-0.02em] max-w-[600px] mb-16">
          What we believe.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="border-t-4 border-[#4353ff] pt-6">
              <h3 className="text-[20px] font-black text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">{value.desc}</p>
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
    <section
      className="text-white py-28"
      style={{
        background:
          "linear-gradient(180deg, #4353ff 0%, #5a4aff 30%, #8b5cf6 55%, #d97706 80%, #f97316 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h2 className="text-[32px] md:text-[44px] lg:text-[52px] font-black leading-[1.1] tracking-[-0.02em] max-w-[700px] mx-auto">
          Ready to try the CRM you&apos;ll actually use?
        </h2>
        <p className="mt-5 text-white/70 text-[17px] max-w-[500px] mx-auto leading-relaxed">
          5-minute setup. No credit card required. No consultants needed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-[#ff6a2b] hover:bg-[#e85a1f] text-white font-bold px-8 py-3.5 text-[16px] transition shadow-lg shadow-orange-500/20">
            Start Free — See Your Pipeline in 5 Minutes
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
export default function AboutPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <Hero />
      <TheQuestion />
      <WhatWereBuilding />
      <Values />
      <BottomCTA />
      <Footer />
    </main>
  );
}
