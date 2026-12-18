import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BudgetEstimator } from "@/components/BudgetEstimator";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services & Turnkey Execution",
  description:
    "Explore turnkey residential interiors, architectural modular kitchens, lighting systems, and bespoke furniture fabrication.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
          03 · The Kitchen &amp; Atelier · Services
        </p>
        <p className="inline-block mt-2 border border-[#B49A78]/60 bg-[#EDE5D8]/70 px-3 py-1 text-[11px] tracking-[0.2em] uppercase text-[#49382D] font-semibold">
          Build Your Interiors Starting at 99/- Rs
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-3 max-w-3xl">
          Architectural Precision From Drawing to Handover
        </h1>
        <p className="text-base text-[#49382D]/85 mt-4 max-w-2xl">
          Comprehensive residential, commercial, and turnkey execution tailored
          to luxury homes and contemporary properties.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            let items: string[] = [];
            try {
              items = JSON.parse(service.deliverables) as string[];
            } catch {
              items = [];
            }

            return (
              <div
                key={service.id}
                className="bg-[#EDE5D8]/60 border border-[#D4C6B2] p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#B49A78] font-semibold">
                    {service.subtitle}
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522] mt-2">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#49382D]/90 mt-3 leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#252522]"
                      >
                        <Check className="w-4 h-4 text-[#B49A78] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D4C6B2] flex items-center justify-between">
                  <Link
                    href="/"
                    className="text-xs tracking-[0.16em] uppercase text-[#49382D] hover:text-[#252522] inline-flex items-center gap-1.5"
                  >
                    Inspect in 3D Villa <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs tracking-[0.16em] uppercase font-semibold text-[#252522] underline underline-offset-4"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16">
          <BudgetEstimator />
        </div>
      </section>

      <Footer />
    </main>
  );
}
