"use client";

import React, { useState } from "react";

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Daylight / Concept",
  afterLabel = "Twilight Illumination",
}: {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [position, setPosition] = useState(52);

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden select-none border border-[#D4C6B2] bg-[#252522]">
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div
        className="absolute top-0 bottom-0 w-0.5 bg-[#FAF8F4] shadow-[0_0_12px_rgba(0,0,0,0.6)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF8F4] text-[#252522] flex items-center justify-center text-xs font-semibold shadow-lg">
          ↔
        </div>
      </div>

      <span className="absolute top-3 left-3 bg-[#252522]/80 text-[#FAF8F4] text-[10px] tracking-[0.16em] uppercase px-2.5 py-1">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 bg-[#B49A78]/90 text-[#1D1C19] text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 font-semibold">
        {afterLabel}
      </span>

      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare before and after architectural views"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
