import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Terms & Enquiry Conditions",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-5">
        <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78]">
          Website & Consultation Terms
        </p>
        <h1 className="font-editorial text-4xl text-[#252522]">
          Terms of Engagement
        </h1>
        <p className="text-sm text-[#49382D]/90 leading-relaxed">
          Interactive 3D villa models, material boards, and budget estimator
          calculations shown on this platform are illustrative architectural
          references. Formal project pricing, structural feasibility, and
          execution schedules are governed by a signed design and turnkey
          agreement following site evaluation.
        </p>
      </article>
      <Footer />
    </main>
  );
}
