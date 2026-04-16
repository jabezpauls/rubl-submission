"use client";

import { useState } from "react";
import { Brand, TopBanner, Navbar, Footer, CheckIcon } from "../components";

type Status = "idle" | "submitting" | "success" | "error";

export default function WaitlistPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const roles = [
    "Founder / CEO",
    "VP of Sales",
    "Account Executive",
    "Sales Manager",
    "Head of Marketing",
    "Head of Growth",
    "Other",
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <main>
      <TopBanner />
      <Navbar />

      {/* ── Hero header ── */}
      <section className="bg-[#4353ff] text-white pt-20 pb-28">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <span className="inline-block border border-white/30 text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 text-white/80 mb-6">
            Early Access
          </span>
          <h1 className="text-[42px] sm:text-[52px] md:text-[64px] font-black tracking-[-0.03em] leading-[1.05] max-w-[700px] mx-auto">
            Be first in line for <Brand className="text-[64px] sm:text-[72px] md:text-[80px]" />
          </h1>
          <p className="mt-5 text-white/65 text-[17px] max-w-[520px] mx-auto leading-relaxed">
            The CRM that builds itself is almost here. Join the waitlist and get early access
            before everyone else.
          </p>
        </div>
      </section>

      {/* ── Form section ── */}
      <section className="bg-white py-20 -mt-14 relative z-10">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid md:grid-cols-[1fr_400px] gap-16 items-start max-w-[900px] mx-auto">

            {/* Left — value props */}
            <div>
              <h2 className="text-[28px] md:text-[36px] font-black text-gray-900 tracking-[-0.02em] leading-[1.1]">
                What you&apos;re getting access to
              </h2>
              <div className="mt-8 space-y-5">
                {[
                  { title: "Auto-capture CRM", desc: "Every email, meeting, and call — logged automatically. Zero data entry." },
                  { title: "AI Marketing Studio", desc: "Generate campaigns, images, and publish across every platform from one conversation." },
                  { title: "AI Product Demos", desc: "24/7 interactive demos personalized to each prospect. Leads flow into your CRM." },
                  { title: "Daily Intelligence Briefings", desc: "Your AI chief of staff tells you exactly what to do every morning at 7am." },
                  { title: "5-minute onboarding", desc: "Sign up with Google. Connect Gmail. See your pipeline. That's it." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckIcon />
                    <div>
                      <div className="text-[15px] font-bold text-gray-900">{item.title}</div>
                      <div className="text-[13px] text-gray-500 leading-relaxed mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats strip */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-gray-100 pt-8">
                {[
                  { value: "2+ hrs", label: "Saved per day" },
                  { value: "98%+", label: "Email accuracy" },
                  { value: "5 min", label: "Onboarding" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-[28px] font-black text-[#ff6a2b] leading-none">{s.value}</div>
                    <div className="text-[12px] text-gray-400 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form card */}
            <div className="bg-white border border-gray-200 shadow-xl shadow-gray-200/50 p-8">
              {status === "success" ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-[#4353ff] mx-auto flex items-center justify-center mb-5">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-[22px] font-black text-gray-900">You&apos;re on the list</h3>
                  <p className="text-gray-500 text-[14px] mt-3 leading-relaxed max-w-[280px] mx-auto">
                    We&apos;ve sent a confirmation to your inbox. We&apos;ll reach out when your spot is ready.
                  </p>
                  <a
                    href="/"
                    className="inline-block mt-6 bg-[#4353ff] hover:bg-[#3344ee] text-white font-bold px-6 py-2.5 text-[14px] transition"
                  >
                    Back to Home
                  </a>
                </div>
              ) : (
                <>
                  <h3 className="text-[20px] font-black text-gray-900 mb-1">Join the Waitlist</h3>
                  <p className="text-gray-500 text-[13px] mb-6">No spam. Just your spot in line.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-[#4353ff] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-[#4353ff] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        placeholder="Company name"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-300 focus:outline-none focus:border-[#4353ff] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Your Role
                      </label>
                      <select
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-2.5 text-[14px] text-gray-700 focus:outline-none focus:border-[#4353ff] transition bg-white"
                      >
                        <option value="">Select your role...</option>
                        {roles.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>

                    {status === "error" && (
                      <p className="text-red-500 text-[13px]">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full bg-[#ff6a2b] hover:bg-[#e85a1f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 text-[15px] transition shadow-lg shadow-orange-500/20"
                    >
                      {status === "submitting" ? "Joining..." : "Join Waitlist"}
                    </button>

                    <p className="text-center text-gray-400 text-[11px] mt-2">
                      No credit card required.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom strip ── */}
      <section className="bg-[#0d0d1a] text-white py-16">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <h2 className="text-[28px] md:text-[36px] font-black tracking-[-0.02em]">
            Stop entering data. <span className="text-gray-500">Start closing deals.</span>
          </h2>
          <p className="text-gray-500 text-[15px] mt-3 max-w-[450px] mx-auto leading-relaxed">
            The CRM your team will actually use — because they never have to.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
