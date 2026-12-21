import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { STATIC_PROJECTS } from "@/lib/static-catalog";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export function generateStaticParams() {
  return STATIC_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = STATIC_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#49382D] hover:text-[#252522]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
        </Link>

        <div className="mt-6">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78] font-semibold">
            {project.category} · {project.areaSqFt.toLocaleString()} sq. ft.
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#252522] mt-2">
            {project.title}
          </h1>
          <p className="text-sm text-[#49382D]/85 mt-2">
            {project.location} — {project.scope}
          </p>
        </div>

        <div className="mt-8">
          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel="Architectural Reference / Daylight"
            afterLabel="Warm Illumination / Finished Vision"
          />
          <p className="text-xs text-[#49382D]/70 mt-2">
            Drag the divider left or right to compare architectural lighting
            and material execution stages.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#D4C6B2] pt-8">
          <div className="md:col-span-2">
            <h2 className="font-editorial text-2xl text-[#252522]">
              Design Brief & Execution
            </h2>
            <p className="text-base text-[#49382D]/90 mt-3 leading-relaxed">
              {project.summary}
            </p>
          </div>
          <div className="bg-[#EDE5D8] p-6 border border-[#D4C6B2]">
            <p className="text-xs tracking-[0.2em] uppercase text-[#49382D] font-semibold">
              Project Dossier
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#49382D]/70">
                  Category
                </dt>
                <dd className="font-medium">{project.category}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#49382D]/70">
                  Area
                </dt>
                <dd className="font-medium">
                  {project.areaSqFt.toLocaleString()} sq. ft.
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#49382D]/70">
                  Scope
                </dt>
                <dd className="font-medium">{project.scope}</dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-6 block w-full text-center bg-[#252522] text-[#FAF8F4] py-3 text-xs tracking-[0.18em] uppercase hover:bg-[#49382D] transition-colors"
            >
              Create a Space Like This
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
