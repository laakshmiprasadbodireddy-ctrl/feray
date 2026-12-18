import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MaterialCatalogueBrowser } from "@/components/MaterialCatalogueBrowser";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Materials Catalogue & Design Collections",
  description:
    "Explore Feray Interiors' complete interior materials catalogue—plywood, HDHMR, blockboard, drawer channels, hinges, granite, quartz, travertine, laminates, tiles, glass, textiles, and lighting.",
};

export default async function CollectionsPage() {
  const [collections, materials, furniture] = await Promise.all([
    prisma.designCollection.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.material.findMany({
      where: { active: true },
      orderBy: [{ category: "asc" }, { code: "asc" }],
    }),
    prisma.furniture.findMany({
      where: { active: true },
      include: { primaryMaterial: true },
      orderBy: { category: "asc" },
    }),
  ]);

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="inline-block border border-[#B49A78]/70 bg-[#EDE5D8] px-3 py-1 text-[11px] tracking-[0.2em] uppercase text-[#49382D] font-semibold mb-3">
          Build Your Interiors Starting at 99/- Rs
        </p>
        <p className="text-xs tracking-[0.25em] uppercase text-[#49382D] font-semibold">
          05 · Mezzanine &amp; Master Suite · Materials Catalogue
        </p>
        <h1 className="font-editorial text-[#252522] mt-2">
          Complete Interior Materials &amp; Hardware Catalogue
        </h1>
        <p className="text-base text-[#49382D]/85 mt-3 max-w-3xl">
          Browse every core wood (plywood, HDHMR, blockboard, teak, mahogany,
          walnut), drawer channels, hinges, POP &amp; false ceilings, roofing, 3D
          wall panels &amp; textured paints, living showcases, dining tables,
          pooja mandirs, one-way/two-way/colored glass, chandeliers, smart auto
          lighting, BLDC fans, kitchen/bedroom/bathroom fittings, stones, tiles,
          and textiles.
        </p>

        {/* Full Interactive Materials Catalogue */}
        <div id="materials" className="mt-12">
          <MaterialCatalogueBrowser materials={materials} />
        </div>

        {/* Curated Room Design Directions */}
        <div className="mt-20 space-y-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78] font-semibold">
              Spatial Aesthetics
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mt-1">
              Design Directions &amp; Color Palettes
            </h2>
          </div>

          {collections.map((col) => {
            const palette = JSON.parse(col.paletteJson) as string[];
            const mats = JSON.parse(col.materialsJson) as string[];
            return (
              <div
                key={col.id}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#D4C6B2] bg-[#E7DED0]/45 overflow-hidden"
              >
                <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-[#252522]">
                  <img
                    src={col.imageUrl}
                    alt={col.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-xs tracking-[0.2em] uppercase text-[#49382D]">
                      {col.subtitle}
                    </span>
                    <h3 className="font-editorial text-3xl text-[#252522] mt-2">
                      {col.name}
                    </h3>
                    <p className="text-sm text-[#49382D]/90 mt-3 leading-relaxed">
                      {col.description}
                    </p>

                    <div className="mt-6 flex items-center gap-3">
                      {palette.map((hex) => (
                        <div key={hex} className="flex flex-col items-center gap-1">
                          <span
                            className="w-9 h-9 rounded-full border border-[#252522]/20 shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="text-[10px] font-mono text-[#49382D]/80">
                            {hex}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {mats.map((m) => (
                        <span
                          key={m}
                          className="text-xs px-3 py-1 bg-[#F7F4EE] border border-[#D4C6B2] text-[#252522]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#D4C6B2] flex items-center justify-between">
                    <Link
                      href="/"
                      className="text-xs tracking-[0.16em] uppercase text-[#49382D] hover:text-[#252522]"
                    >
                      Inspect in 3D Villa →
                    </Link>
                    <Link
                      href="/contact"
                      className="text-xs tracking-[0.16em] uppercase font-semibold text-[#252522]"
                    >
                      Request Swatch Consultation
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Furniture & Architectural Elements (No Pricing) */}
        <div id="suites" className="mt-20">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mb-6">
            Architectural Millwork &amp; Custom Elements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {furniture.map((item) => (
              <div
                key={item.id}
                className="border border-[#D4C6B2] bg-[#F7F4EE] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#252522] overflow-hidden">
                    <img
                      src={item.imageUrl || "/images/villa/living-dining.jpg"}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase text-[#49382D]/75">
                      {item.code} · {item.category}
                    </span>
                    <h3 className="font-editorial text-xl text-[#252522]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#49382D]/85">
                      {item.primaryMaterial?.name || item.style}
                    </p>
                    <p className="text-[11px] text-[#49382D]/75">
                      {item.dimensions}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-[#D4C6B2] text-[11px] text-[#49382D]">
                  <Link
                    href="/contact"
                    className="uppercase tracking-[0.14em] font-semibold hover:text-[#252522]"
                  >
                    Discuss Dimensions →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
