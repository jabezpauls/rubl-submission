"use client";

import { createContext, useContext, useState, ReactNode } from "react";

/* ═══════════════════════════════════════════════════════
   CONTEXT
   ═══════════════════════════════════════════════════════ */
const WaitlistContext = createContext<{ openModal: () => void }>({
  openModal: () => {},
});

export function useWaitlist() {
  return useContext(WaitlistContext);
}

/* ═══════════════════════════════════════════════════════
   PROVIDER
   ═══════════════════════════════════════════════════════ */
export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <WaitlistContext.Provider value={{ openModal: () => setOpen(true) }}>
      {children}
      {open && <WaitlistModal onClose={() => setOpen(false)} />}
    </WaitlistContext.Provider>
  );
}

/* ═══════════════════════════════════════════════════════
   MODAL
   ═══════════════════════════════════════════════════════ */
type Status = "idle" | "submitting" | "success" | "error";

function WaitlistModal({ onClose }: { onClose: () => void }) {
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
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ background: "rgba(10,10,30,0.85)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Panel */}
      <div
        className="relative w-full max-w-[440px] rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: "#fff" }}
      >
        {/* Header bar */}
        <div className="bg-[#4353ff] px-8 pt-8 pb-6 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl leading-none transition"
            aria-label="Close"
          >
            ×
          </button>
          <div className="text-[28px] font-black tracking-tight">rubl</div>
          <h2 className="text-[22px] font-black mt-1 leading-tight">
            Join the Waitlist
          </h2>
          <p className="text-white/70 text-[14px] mt-1 leading-relaxed">
            Be first in line when we launch. No spam — just your spot.
          </p>
        </div>

        {/* Body */}
        <div className="px-8 py-6">
          {status === "success" ? (
            <div className="text-center py-6">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-[20px] font-black text-gray-900">You&apos;re in!</h3>
              <p className="text-gray-500 text-[14px] mt-2 leading-relaxed">
                We&apos;ve added you to the waitlist. Check your inbox — we sent you a confirmation.
              </p>
              <button
                onClick={onClose}
                className="mt-6 bg-[#4353ff] hover:bg-[#3344ee] text-white font-bold px-6 py-2.5 rounded transition text-[15px]"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#4353ff] transition"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#4353ff] transition"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">
                  Company <span className="font-normal normal-case text-gray-400">(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Company name"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#4353ff] transition"
                />
              </div>

              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-1">
                  Your Role <span className="font-normal normal-case text-gray-400">(optional)</span>
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-700 focus:outline-none focus:border-[#4353ff] transition bg-white"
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
                className="w-full bg-[#ff6a2b] hover:bg-[#e85a1f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg text-[15px] transition shadow-lg shadow-orange-500/20"
              >
                {status === "submitting" ? "Joining..." : "Join Waitlist →"}
              </button>

              <p className="text-center text-gray-400 text-[11px]">
                No credit card. No spam. Just your spot.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
