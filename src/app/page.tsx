import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Compass } from "lucide-react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VillaExperience } from "@/components/villa/VillaExperience";
import { VILLA_ROOMS, DESIGN_COLLECTIONS, PROCESS_STAGES } from "@/lib/villa-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const dbHotspots = await prisma.villaHotspot.findMany({
    where: { active: true },
  });

  const hotspots = dbHotspots.map((h) => ({
    slug: h.slug,
    roomId: h.roomId,
    title: h.title,
    category: h.category,
    style: h.style,
    material: h.material,
    finish: h.finish,
    dimensions: h.dimensions,
    customizable: h.customizable,
    description: h.description,
    position: [h.positionX, h.positionY, h.positionZ] as [
      number,
      number,
      number,
    ],
  }));

  const featuredProjects = await prisma.project.findMany({
    where: { status: "PUBLISHED", featured: true },
    orderBy: { sortOrder: "asc" },
    take: 3,
  });

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar overlay />

      {/* Full-Viewport Interactive 3D Architectural Villa */}
      <section aria-label="Interactive 3D Villa Experience">
        <VillaExperience initialHotspots={hotspots} />
      </section>

      {/* Hybrid Architectural Overview & Quick-Access Business Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="inline-block border border-[#B49A78]/60 bg-[#EDE5D8]/70 px-3 py-1 text-[11px] tracking-[0.2em] uppercase text-[#49382D] font-semibold mb-3">
              Build Your Interiors Starting at 99/- Rs
            </p>
            <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
              Architectural Philosophy · Warm Luxury
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#252522] mt-3 leading-tight">
              Every Room Tells a Story. <br />
              Every Space Has a Purpose.
            </h2>
            <p className="text-base text-[#49382D]/90 mt-5 leading-relaxed">
              Feray Interiors bridges architectural rigor and bespoke
              craftsmanship. Navigate our two-storey digital villa above—or
              explore our services, material collections, completed showcase, and
              consultation booking directly below.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#D4C6B2] pt-6">
              <div>
                <span className="font-editorial text-3xl text-[#252522]">
                  2 Floors
                </span>
                <p className="text-xs text-[#49382D]/80 mt-1">
                  10 Interactive Spatial Zones
                </p>
              </div>
              <div>
                <span className="font-editorial text-3xl text-[#252522]">
                  2700K
                </span>
                <p className="text-xs text-[#49382D]/80 mt-1">
                  Warm Indirect Lighting Design
                </p>
              </div>
              <div>
                <span className="font-editorial text-3xl text-[#252522]">
                  Turnkey
                </span>
                <p className="text-xs text-[#49382D]/80 mt-1">
                  Concept to White-Glove Handover
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden border border-[#D4C6B2]">
              <img
                src="/images/villa/foyer-staircase.jpg"
                alt="Double-height foyer with floating walnut staircase"
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="overflow-hidden border border-[#D4C6B2] mt-6">
              <img
                src="/images/villa/living-dining.jpg"
                alt="Travertine living room and formal dining pavilion"
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Villa Room Directory */}
      <section className="bg-[#EDE5D8] border-y border-[#D4C6B2] py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-[#49382D] flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#B49A78]" />
                Spatial Directory
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mt-2">
                Explore by Room or Discipline
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs tracking-[0.18em] uppercase text-[#49382D] hover:text-[#252522] inline-flex items-center gap-1.5"
            >
              View All Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VILLA_ROOMS.slice(0, 5).map((room, i) => (
              <Link
                key={room.id}
                href={room.sectionHref}
                className="bg-[#FAF8F4] border border-[#D4C6B2] p-5 hover:border-[#B49A78] transition-colors group"
              >
                <span className="text-[11px] tracking-[0.2em] text-[#B49A78]">
                  0{i + 1} · {room.floorLabel}
                </span>
                <h3 className="font-editorial text-2xl text-[#252522] mt-2 group-hover:text-[#49382D]">
                  {room.name}
                </h3>
                <p className="text-xs text-[#49382D]/80 mt-2 line-clamp-2">
                  {room.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#49382D] font-medium">
                  {room.sectionLabel} <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio & Collections Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Selected Portfolio
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mt-2">
              Architectural Case Studies
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs tracking-[0.18em] uppercase text-[#49382D] hover:text-[#252522] inline-flex items-center gap-1.5"
          >
            All Projects <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group border border-[#D4C6B2] bg-[#FAF8F4] overflow-hidden hover:border-[#B49A78] transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#252522]">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#B49A78]">
                  <span>{project.category}</span>
                  <span>{project.areaSqFt.toLocaleString()} sq. ft.</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#252522] mt-2">
                  {project.title}
                </h3>
                <p className="text-xs text-[#49382D]/85 mt-2 line-clamp-2">
                  {project.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Material Palettes Banner */}
        <div className="mt-16 bg-[#252522] text-[#FAF8F4] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B49A78] flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" />
              Material Library
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl mt-2">
              {DESIGN_COLLECTIONS[0].name}
            </h3>
            <p className="text-sm text-[#D4C6B2] mt-3 max-w-xl leading-relaxed">
              Explore our full interior materials catalogue—from commercial &amp;
              marine plywood cores, HDHMR, soft-close drawer channels, and
              granite to natural marble, veneers, glass, and lighting.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <Link
              href="/collections"
              className="border border-[#B49A78] text-[#FAF8F4] px-6 py-3 text-xs tracking-[0.18em] uppercase text-center hover:bg-[#B49A78] hover:text-[#1D1C19] transition-colors"
            >
              View Materials Catalogue
            </Link>
            <Link
              href="/contact"
              className="bg-[#B49A78] text-[#1D1C19] px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold text-center hover:bg-[#EDE5D8] transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>

        {/* Four-Stage 4F Delivery Framework */}
        <div className="mt-16 border-t border-[#D4C6B2] pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
                The 4F Execution Promise · Flexible · Feasible · Fast · Finest
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mt-2">
                Our Four-Stage Design &amp; Delivery Method
              </h2>
            </div>
            <Link
              href="/about#philosophy"
              className="text-xs tracking-[0.18em] uppercase text-[#49382D] hover:text-[#252522] inline-flex items-center gap-1.5"
            >
              Explore Our 4F Journey <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#FAF8F4] border border-[#D4C6B2] p-6 hover:border-[#B49A78] transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-[#B49A78]">Stage {stage.step} · {stage.pillar}</span>
                  <span className="font-semibold text-[#49382D]">{stage.highlight}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#252522] mt-3">
                  {stage.title}
                </h3>
                <p className="text-xs text-[#49382D]/85 mt-3 leading-relaxed">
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
