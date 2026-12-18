import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portfolio & Completed Projects",
  description:
    "Browse residential, villa, turnkey, and commercial interior architecture case studies by Feray Interiors.",
};

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
              04 · Living Room · Portfolio
            </p>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-2">
              Architectural Case Studies
            </h1>
            <p className="text-sm text-[#49382D]/85 mt-3 max-w-2xl">
              Explore concept residences and turnkey showcase transformations.
              Studio administrators can publish and manage verified client
              projects directly from the CMS.
            </p>
          </div>
          <Link
            href="/"
            className="border border-[#B49A78] text-[#49382D] px-5 py-2.5 text-xs tracking-[0.16em] uppercase hover:bg-[#EDE5D8] transition-colors shrink-0"
          >
            Walk Through 3D Villa
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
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
              <div className="p-7">
                <div className="flex items-center justify-between text-xs tracking-[0.16em] uppercase text-[#B49A78]">
                  <span>{project.category}</span>
                  <span>{project.areaSqFt.toLocaleString()} sq. ft.</span>
                </div>
                <h2 className="font-editorial text-3xl text-[#252522] mt-2">
                  {project.title}
                </h2>
                <p className="text-xs text-[#49382D]/75 mt-1">
                  {project.location} · {project.scope}
                </p>
                <p className="text-sm text-[#49382D]/90 mt-3 leading-relaxed">
                  {project.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase font-semibold text-[#252522]">
                  View Case Study & Before/After{" "}
                  <ArrowRight className="w-3.5 h-3.5 text-[#B49A78]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
