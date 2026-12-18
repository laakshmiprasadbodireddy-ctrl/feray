import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROCESS_STAGES } from "@/lib/villa-data";

export const metadata = {
  title: "About & Philosophy",
  description:
    "Discover Feray Interiors' architectural design philosophy, warm material language, and four-stage 4F execution process.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
              01 · The Foyer · About Us
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-3 leading-tight">
              Where Every Space Finds Its Light.
            </h1>
            <p className="text-base text-[#49382D]/90 mt-6 leading-relaxed">
              Feray Interiors is a design-led, execution-focused architectural
              interior studio. Rather than treating interiors as
              surface decoration, we shape spatial volume, natural stone,
              precision joinery, and circadian lighting into enduring residences
              and boutique spaces.
            </p>
            <p className="text-sm text-[#49382D]/80 mt-4 leading-relaxed">
              Note: Verified company founding history, registered office
              address, and credentials can be updated directly through the
              Studio CMS Settings module.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="bg-[#252522] text-[#FAF8F4] px-6 py-3 text-xs tracking-[0.18em] uppercase hover:bg-[#49382D] transition-colors inline-flex items-center gap-2"
              >
                Enter 3D Villa <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="border border-[#B49A78] text-[#49382D] px-6 py-3 text-xs tracking-[0.18em] uppercase hover:bg-[#EDE5D8] transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/images/villa/foyer-marble.jpg"
              alt="Double-height marble foyer"
              className="w-full h-80 object-cover border border-[#D4C6B2]"
            />
            <img
              src="/images/villa/foyer-fluted.jpg"
              alt="Fluted walnut architectural gallery"
              className="w-full h-80 object-cover border border-[#D4C6B2] mt-8"
            />
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        className="bg-[#EDE5D8] border-y border-[#D4C6B2] py-18"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.25em] uppercase text-[#49382D]">
            Our 4F Four-Stage Journey · Flexible · Feasible · Fast · Finest
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mt-2 mb-10">
            From Spatial Discovery to White-Glove Handover
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#FAF8F4] border border-[#D4C6B2] p-6"
              >
                <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#B49A78] uppercase">
                  <span>Stage {stage.step} · {stage.pillar}</span>
                  <span className="font-semibold text-[#49382D]">{stage.highlight}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#252522] mt-3">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#49382D]/85 mt-3 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
