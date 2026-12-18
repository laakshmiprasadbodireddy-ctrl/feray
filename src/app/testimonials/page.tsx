import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROCESS_STAGES } from "@/lib/villa-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Client Experience & Testimonials",
  description:
    "Client reviews, the 4F four-stage delivery framework, and frequently asked questions at Feray Interiors.",
};

const FAQS = [
  {
    q: "How does Feray Interiors deliver with your 4F Execution Promise?",
    a: "Our 4F method—Flexible, Feasible, Fast, Finest—means flexible studio or site appointments around your calendar, feasible design revisions previewed cleanly in 3D, fastest parallel engineering and factory fabrication, and finest white-glove turnkey handover.",
  },
  {
    q: "How fast does project execution happen once designs are approved?",
    a: "Because factory millwork, electrical schematics, POP ceiling framing, and stone procurement run in coordinated parallel tracks, we deliver the fastest seamless execution without rushing on-site craftsmanship or enforcing rigid cookie-cutter checklists.",
  },
  {
    q: "Do you handle both interior design and complete turnkey execution?",
    a: "Yes. Feray Interiors manages spatial discovery, 3D visualization, civil works, POP false ceilings, timber planks & acoustic baffles, bespoke almirahs, modular kitchens, lighting automation, and final furnishing under one roof.",
  },
  {
    q: "What does 'Build Your Interiors Starting at 99/- Rs' include?",
    a: "You can begin your residential, villa, or commercial interior journey with an accessible starter design session covering layout assessment, material palette pairing, and 3D room planning—tailored transparently before any execution commitment.",
  },
  {
    q: "Can we customize stone, tiles, wall paints, sofa, and almirah finishes in 3D?",
    a: "Yes. Everything you explore in our interactive 3D villa—including kitchen countertops, cabinetry shades, floor tiles, wall paint palettes, timber baffle ceilings, bespoke beds, and almirah layouts—is crafted to your room dimensions and preferred samples.",
  },
  {
    q: "Which interior materials, hardware, glass, and lighting systems do you offer?",
    a: "Our 45-item Materials Catalogue covers BWP Marine & MR Plywood, HDHMR, WPC, soft-close telescopic/quadro drawer channels, concealed hinges, granite, quartz, Italian marble, one-way/two-way/colored/fluted glass, automatic lighting & fans, POP ceilings, and teak/mahogany pooja mandirs.",
  },
  {
    q: "How are bathrooms, waterproof tiles, and wet zones engineered?",
    a: "Every bathroom includes anti-skid dry tiles paired with contrast wet-zone wall and shower tiles, multi-layer waterproofing membranes, concealed cistern ceramic Western closets, glass shower enclosures, vanity storage, and dry-zone electrical switching.",
  },
  {
    q: "Which cities do Feray Interiors studios serve?",
    a: "Our studios serve clients across Bangalore, Tirupati, and Chennai, as well as turnkey residential, villa, penthouse, and commercial interiors across South India and pan-India commissions.",
  },
];

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { approved: true },
    orderBy: { createdAt: "desc" },
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
          06 · Entertainment & Garden Lounge · Client Experience
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-2">
          A Transparent, Design-Led Client Journey
        </h1>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#EDE5D8]/65 border border-[#D4C6B2] p-8"
            >
              <div className="flex items-center gap-1 text-[#B49A78]">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#B49A78]" />
                ))}
              </div>
              <blockquote className="font-editorial text-2xl text-[#252522] mt-4 leading-snug">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-5 pt-4 border-t border-[#D4C6B2] text-xs text-[#49382D]">
                <span className="font-semibold text-[#252522]">
                  {t.clientName}
                </span>{" "}
                · {t.projectTitle} ({t.location})
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-editorial text-3xl text-[#252522] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="border border-[#D4C6B2] bg-[#FAF8F4] p-5"
                >
                  <h3 className="font-medium text-sm text-[#252522]">{faq.q}</h3>
                  <p className="text-sm text-[#49382D]/85 mt-2 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#252522] text-[#FAF8F4] p-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78]">
              The 4F Execution Journey · Flexible · Feasible · Fast · Finest
            </p>
            <h2 className="font-editorial text-3xl mt-2 mb-6">
              How We Deliver With Precision
            </h2>
            <div className="space-y-4">
              {PROCESS_STAGES.map((st) => (
                <div
                  key={st.step}
                  className="border-b border-[#49382D] pb-3 last:border-0"
                >
                  <div className="flex justify-between gap-2 text-xs text-[#B49A78] uppercase tracking-wider">
                    <span>
                      {st.step}. {st.title}
                    </span>
                    <span className="font-semibold text-[#FAF8F4] shrink-0">
                      {st.pillar} · {st.highlight}
                    </span>
                  </div>
                  <p className="text-xs text-[#D4C6B2] mt-1">{st.detail}</p>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-[#B49A78] text-[#1D1C19] px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold"
            >
              Schedule a Studio Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
