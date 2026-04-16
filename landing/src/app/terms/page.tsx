"use client";
import { Brand, TopBanner, Navbar, Footer } from "../components";

export default function TermsPage() {
  return (
    <main>
      <TopBanner />
      <Navbar />
      <section className="bg-[#4353ff] text-white py-32">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <h1 className="text-[48px] md:text-[64px] font-black tracking-[-0.03em]">Terms of Service</h1>
          <p className="mt-4 text-white/70 text-[18px]">Our terms and conditions. Coming soon.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
