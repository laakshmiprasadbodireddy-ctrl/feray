import React from "react";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Team & Atelier",
  description:
    "Meet the architectural design, visualization, and turnkey engineering roles behind Feray Interiors.",
};

export default async function TeamPage() {
  const members = await prisma.teamMember.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252522]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs tracking-[0.25em] uppercase text-[#B49A78] font-semibold">
          02 · The Executive Study · Our Team
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mt-2">
          Designers, Architects & Site Engineers
        </h1>
        <p className="text-base text-[#49382D]/85 mt-3 max-w-2xl">
          Every project combines creative spatial direction with disciplined
          technical detailing and on-site engineering oversight.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="border border-[#D4C6B2] bg-[#FAF8F4] overflow-hidden"
            >
              <div className="aspect-[4/3] bg-[#252522] overflow-hidden">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                {member.isPlaceholder && (
                  <span className="inline-block text-[10px] tracking-[0.16em] uppercase bg-[#EDE5D8] text-[#49382D] border border-[#D4C6B2] px-2 py-0.5 mb-2">
                    Studio Role Slot (Editable in CMS)
                  </span>
                )}
                <h2 className="font-editorial text-2xl text-[#252522]">
                  {member.name}
                </h2>
                <p className="text-xs tracking-[0.14em] uppercase text-[#B49A78] mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-[#49382D]/90 mt-3 leading-relaxed">
                  {member.responsibility}
                </p>
                <p className="text-xs text-[#49382D]/70 mt-3 pt-3 border-t border-[#D4C6B2]">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
