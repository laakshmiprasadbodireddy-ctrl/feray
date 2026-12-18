"use client";

import React, { useState } from "react";
import { Compass, ArrowRight } from "lucide-react";
import { useEnquiryModal } from "./EnquiryContext";

const DESIGN_DIRECTIONS = {
  warm: { label: "Warm Travertine & Walnut" },
  sculpted: { label: "Sculpted Stone & Glass" },
  minimal: { label: "Minimal Ivory & Oak" },
} as const;

export function BudgetEstimator() {
  const { openEnquiry } = useEnquiryModal();
  const [area, setArea] = useState(3200);
  const [direction, setDirection] =
    useState<keyof typeof DESIGN_DIRECTIONS>("warm");
  const [scope, setScope] = useState<
    "Turnkey" | "Kitchen & Living" | "Renovation"
  >("Turnkey");

  return (
    <div className="bg-[#252522] text-[#FAF8F4] p-7 sm:p-10 border border-[#49382D]">
      <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78] flex items-center gap-2">
        <Compass className="w-3.5 h-3.5" />
        Interactive Spatial &amp; Material Scope Planner
      </p>
      <h3 className="font-editorial text-3xl text-[#FAF8F4] mt-2">
        Plan Your Architectural Scope
      </h3>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex justify-between text-xs uppercase tracking-wider text-[#D4C6B2] mb-2">
              <span>Built-Up Interior Area</span>
              <span className="text-[#FAF8F4] font-semibold">
                {area.toLocaleString()} sq. ft.
              </span>
            </div>
            <input
              type="range"
              min={800}
              max={12000}
              step={100}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full accent-[#B49A78]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              Object.keys(DESIGN_DIRECTIONS) as Array<
                keyof typeof DESIGN_DIRECTIONS
              >
            ).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setDirection(key)}
                className={`p-3 text-left border transition-colors ${
                  direction === key
                    ? "border-[#B49A78] bg-[#49382D]/60 text-[#FAF8F4]"
                    : "border-[#49382D] text-[#D4C6B2] hover:border-[#B49A78]/60"
                }`}
              >
                <span className="block text-[10px] tracking-[0.14em] uppercase text-[#B49A78]">
                  Design Direction
                </span>
                <span className="block text-xs font-medium mt-1">
                  {DESIGN_DIRECTIONS[key].label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Turnkey", "Renovation", "Kitchen & Living"] as const).map(
              (s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScope(s)}
                  className={`px-3.5 py-1.5 text-xs tracking-[0.14em] uppercase border ${
                    scope === s
                      ? "bg-[#B49A78] text-[#1D1C19] border-[#B49A78] font-semibold"
                      : "border-[#49382D] text-[#D4C6B2]"
                  }`}
                >
                  {s}
                </button>
              )
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#1B1B18] border border-[#B49A78]/40 p-6">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B49A78]">
            Signature Studio Theme
          </p>
          <p className="font-editorial text-3xl sm:text-4xl text-[#FAF8F4] mt-2 leading-tight">
            Build Your Interiors Starting at 99/- Rs
          </p>
          <p className="text-xs text-[#D4C6B2]/80 mt-3 leading-relaxed">
            Share your floor area ({area.toLocaleString()} sq. ft.), preferred
            wood &amp; stone finishes, and {scope.toLowerCase()} goals. Our
            studio prepares a tailored proposal matched to your site.
          </p>
          <button
            type="button"
            onClick={() =>
              openEnquiry({
                roomInterest: `${scope} (${DESIGN_DIRECTIONS[direction].label})`,
                source: "scope-planner",
                notes: `Scope planner brief: ~${area} sq. ft., ${DESIGN_DIRECTIONS[direction].label}, ${scope} scope.`,
              })
            }
            className="mt-5 w-full bg-[#B49A78] text-[#1D1C19] py-3 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#EDE5D8] transition-colors inline-flex items-center justify-center gap-2"
          >
            Request Custom Proposal <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
