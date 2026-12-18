"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Layers } from "lucide-react";

export interface CatalogueMaterialItem {
  id: string;
  code: string;
  name: string;
  category: string;
  materialType: string;
  colour: string;
  finish: string;
  textureHex: string;
  manufacturer: string;
  supplier: string;
  unit: string;
  availability: string;
  maintenance: string;
  warranty: string;
  imageUrl: string;
}

export function MaterialCatalogueBrowser({
  materials,
}: {
  materials: CatalogueMaterialItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(materials.map((m) => m.category)));
    return ["All", ...unique];
  }, [materials]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return materials.filter((m) => {
      const catOk =
        selectedCategory === "All" || m.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.materialType.toLowerCase().includes(q) ||
        m.finish.toLowerCase().includes(q) ||
        m.colour.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q)
      );
    });
  }, [materials, selectedCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#D4C6B2] pb-5">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                selectedCategory === cat
                  ? "bg-[#49382D] text-[#F7F4EE] border-[#49382D]"
                  : "bg-[#F7F4EE] text-[#49382D] border-[#D4C6B2] hover:border-[#49382D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#49382D]/60 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ply, channels, stone, tiles..."
            className="w-full bg-[#F7F4EE] border border-[#D4C6B2] pl-9 pr-3 py-2 text-xs text-[#252522] focus:outline-none focus:border-[#49382D]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#49382D]/80">
        <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em]">
          <Layers className="w-3.5 h-3.5 text-[#B49A78]" />
          Showing {filtered.length} Material Specifications
        </span>
        <Link
          href="/contact"
          className="underline underline-offset-4 hover:text-[#252522]"
        >
          Request Physical Swatch Box →
        </Link>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#D4C6B2] bg-[#EDE5D8]/40 p-10 text-center text-sm text-[#49382D]">
          No material specifications matched &ldquo;{query}&rdquo;. Clear search
          or choose another category above.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((mat) => (
            <article
              key={mat.id}
              className="border border-[#D4C6B2] bg-[#F7F4EE] overflow-hidden flex flex-col justify-between hover:border-[#B49A78] transition-colors"
            >
              <div>
                <div className="aspect-[16/10] bg-[#252522] overflow-hidden relative">
                  <img
                    src={mat.imageUrl || "/images/materials/stone-slabs.jpg"}
                    alt={`${mat.name} — ${mat.category}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 bg-[#252522]/85 backdrop-blur-xs text-[#F7F4EE] px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase">
                    {mat.category}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#49382D]/75">
                    <span>{mat.code}</span>
                    <span>{mat.availability}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full border border-[#252522]/25 shrink-0"
                      style={{ backgroundColor: mat.textureHex }}
                      title={mat.colour}
                    />
                    <h3 className="font-editorial text-2xl text-[#252522] leading-snug">
                      {mat.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#49382D] font-medium">
                    {mat.materialType} · {mat.colour}
                  </p>
                  <p className="text-xs text-[#49382D]/85 leading-relaxed">
                    Finish &amp; Spec: {mat.finish}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#EDE5D8]/45 border-t border-[#D4C6B2] space-y-1 text-[11px] text-[#49382D]/85">
                <p>
                  <strong className="text-[#252522]">Care:</strong>{" "}
                  {mat.maintenance}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span>{mat.warranty}</span>
                  <Link
                    href="/contact"
                    className="uppercase tracking-[0.12em] font-semibold text-[#252522] hover:text-[#49382D]"
                  >
                    Select Sample →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
