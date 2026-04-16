"use client";
import { Brand, TopBanner, Navbar, Footer } from "../components";

export default function PrivacyPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <section className="bg-[#4353ff] text-white py-32">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <h1 className="text-[48px] md:text-[64px] font-black tracking-[-0.03em]">Privacy Policy</h1>
          <p className="mt-4 text-white/70 text-[18px]">How we handle your data. Coming soon.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
