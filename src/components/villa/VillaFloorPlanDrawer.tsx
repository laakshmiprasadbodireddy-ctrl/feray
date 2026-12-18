"use client";

import React, { useState } from "react";
import { X, Compass, Layers } from "lucide-react";
import {
  VILLA_ROOMS,
  ROOM_SUB_VIEWS,
  type RoomId,
  type RoomSubView,
} from "@/lib/villa-data";

export function VillaFloorPlanDrawer({
  open,
  activeRoom,
  onClose,
  onSelectRoom,
  onSelectSubView,
}: {
  open: boolean;
  activeRoom: RoomId;
  onClose: () => void;
  onSelectRoom: (roomId: RoomId) => void;
  onSelectSubView: (sub: RoomSubView) => void;
}) {
  const [planFloor, setPlanFloor] = useState<"ground" | "first">("ground");

  if (!open) return null;

  const isSelected = (id: RoomId) => activeRoom === id;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#252522]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Villa Architectural Floor Plan"
    >
      <div className="w-full max-w-lg bg-[#F7F4EE] text-[#252522] border-l border-[#D4C6B2] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3 border-b border-[#D4C6B2] pb-4">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#49382D] flex items-center gap-1.5 font-semibold">
                <Compass className="w-3.5 h-3.5 text-[#B49A78]" />
                Interactive Blueprint Navigator
              </p>
              <h2 className="font-editorial text-3xl text-[#252522] mt-1">
                Explore Every Part of the Villa
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#49382D] hover:text-[#252522]"
              aria-label="Close floor plan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Floor Switcher */}
          <div className="mt-5 flex gap-2">
            {(
              [
                ["ground", "Ground Floor & Exterior"],
                ["first", "First Floor & Sky Terrace"],
              ] as const
            ).map(([fl, label]) => (
              <button
                key={fl}
                type="button"
                onClick={() => setPlanFloor(fl)}
                className={`flex-1 py-2 px-3 text-xs tracking-[0.14em] uppercase border transition-colors ${
                  planFloor === fl
                    ? "bg-[#49382D] text-[#F7F4EE] border-[#49382D]"
                    : "bg-[#E7DED0]/60 text-[#49382D] border-[#D4C6B2]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Interactive SVG Architectural Plan */}
          <div className="mt-5 bg-[#E7DED0]/50 border border-[#D4C6B2] p-4">
            {planFloor === "ground" ? (
              <svg viewBox="0 0 360 320" className="w-full h-auto select-none">
                {/* Outer Plot */}
                <rect x="10" y="10" width="340" height="300" fill="#F7F4EE" stroke="#D4C6B2" strokeWidth="1.5" />
                {/* Rear Left: Guest Suite & Bath */}
                <g
                  onClick={() => {
                    onSelectRoom("guest");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="20"
                    width="115"
                    height="90"
                    fill={isSelected("guest") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="77"
                    y="60"
                    textAnchor="middle"
                    fill={isSelected("guest") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    GUEST SUITE
                  </text>
                  <text
                    x="77"
                    y="75"
                    textAnchor="middle"
                    fill={isSelected("guest") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    & En-Suite Bath
                  </text>
                </g>

                {/* Front Left: Complete Luxury Kitchen (Left of Entrance) */}
                <g
                  onClick={() => {
                    onSelectRoom("kitchen");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="114"
                    width="115"
                    height="96"
                    fill={isSelected("kitchen") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="77"
                    y="156"
                    textAnchor="middle"
                    fill={isSelected("kitchen") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    KITCHEN (LEFT)
                  </text>
                  <text
                    x="77"
                    y="171"
                    textAnchor="middle"
                    fill={isSelected("kitchen") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Island · Sink · Appliances
                  </text>
                </g>

                {/* Center: Double-Height Foyer & Floating Staircase */}
                <g
                  onClick={() => {
                    onSelectRoom("foyer");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="139"
                    y="20"
                    width="82"
                    height="190"
                    fill={isSelected("foyer") ? "#49382D" : "#FAF8F4"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="180"
                    y="112"
                    textAnchor="middle"
                    fill={isSelected("foyer") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    FOYER
                  </text>
                  <text
                    x="180"
                    y="126"
                    textAnchor="middle"
                    fill={isSelected("foyer") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Stairs & Entry
                  </text>
                </g>

                {/* Rear Right: Executive Study */}
                <g
                  onClick={() => {
                    onSelectRoom("study");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="225"
                    y="20"
                    width="115"
                    height="46"
                    fill={isSelected("study") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="282"
                    y="46"
                    textAnchor="middle"
                    fill={isSelected("study") ? "#F7F4EE" : "#252522"}
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    EXECUTIVE STUDY
                  </text>
                </g>

                {/* Mid Right: Formal Dining */}
                <g
                  onClick={() => {
                    onSelectRoom("dining");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="225"
                    y="70"
                    width="115"
                    height="46"
                    fill={isSelected("dining") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="282"
                    y="96"
                    textAnchor="middle"
                    fill={isSelected("dining") ? "#F7F4EE" : "#252522"}
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    FORMAL DINING
                  </text>
                </g>

                {/* Front Right: Living Great Room & TV Showcase */}
                <g
                  onClick={() => {
                    onSelectRoom("living");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="225"
                    y="120"
                    width="115"
                    height="90"
                    fill={isSelected("living") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="282"
                    y="160"
                    textAnchor="middle"
                    fill={isSelected("living") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    LIVING (RIGHT)
                  </text>
                  <text
                    x="282"
                    y="175"
                    textAnchor="middle"
                    fill={isSelected("living") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    TV Showcase · Trophies
                  </text>
                </g>

                {/* Exterior Arrival & Walkway */}
                <g
                  onClick={() => {
                    onSelectRoom("arrival");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="218"
                    width="195"
                    height="82"
                    fill={isSelected("arrival") ? "#49382D" : "#E7DED0"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="117"
                    y="256"
                    textAnchor="middle"
                    fill={isSelected("arrival") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    DUAL-LEAF GATE & WALKWAY
                  </text>
                  <text
                    x="117"
                    y="270"
                    textAnchor="middle"
                    fill={isSelected("arrival") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Main Arrival Courtyard
                  </text>
                </g>

                {/* Infinity Pool & Garden */}
                <g
                  onClick={() => {
                    onSelectRoom("garden");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="220"
                    y="218"
                    width="120"
                    height="82"
                    fill={isSelected("garden") ? "#49382D" : "#CFE2E8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="280"
                    y="256"
                    textAnchor="middle"
                    fill={isSelected("garden") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    POOL & GARDEN
                  </text>
                  <text
                    x="280"
                    y="270"
                    textAnchor="middle"
                    fill={isSelected("garden") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Loungers · Outdoor Shower
                  </text>
                </g>
              </svg>
            ) : (
              <svg viewBox="0 0 360 270" className="w-full h-auto select-none">
                <rect x="10" y="10" width="340" height="250" fill="#F7F4EE" stroke="#D4C6B2" strokeWidth="1.5" />
                {/* Master Suite (Left Wing Full Depth) */}
                <g
                  onClick={() => {
                    onSelectRoom("master");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="20"
                    width="115"
                    height="200"
                    fill={isSelected("master") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="77"
                    y="108"
                    textAnchor="middle"
                    fill={isSelected("master") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    MASTER SUITE
                  </text>
                  <text
                    x="77"
                    y="124"
                    textAnchor="middle"
                    fill={isSelected("master") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Bedroom · Wardrobe · Spa
                  </text>
                </g>

                {/* Mezzanine Family Lounge (Rear Center & Right) */}
                <g
                  onClick={() => {
                    onSelectRoom("lounge");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="139"
                    y="20"
                    width="201"
                    height="96"
                    fill={isSelected("lounge") ? "#49382D" : "#EDE5D8"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="239"
                    y="66"
                    textAnchor="middle"
                    fill={isSelected("lounge") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    MEZZANINE FAMILY LOUNGE
                  </text>
                  <text
                    x="239"
                    y="81"
                    textAnchor="middle"
                    fill={isSelected("lounge") ? "#E7DED0" : "#49382D"}
                    fontSize="8"
                  >
                    Sofa · TV · Reading Gallery
                  </text>
                </g>

                {/* Double-Height Open Voids Indicator */}
                <rect x="139" y="120" width="201" height="72" fill="#FAF8F4" stroke="#D4C6B2" strokeDasharray="4 3" />
                <text x="239" y="158" textAnchor="middle" fill="#49382D" fontSize="9">
                  OPEN DOUBLE-HEIGHT FOYER & LIVING VOID
                </text>

                {/* Cantilevered Sky Terrace */}
                <g
                  onClick={() => {
                    onSelectRoom("terrace");
                    onClose();
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="195"
                    y="196"
                    width="145"
                    height="54"
                    fill={isSelected("terrace") ? "#49382D" : "#E7DED0"}
                    stroke="#B49A78"
                    strokeWidth="1.5"
                  />
                  <text
                    x="267"
                    y="226"
                    textAnchor="middle"
                    fill={isSelected("terrace") ? "#F7F4EE" : "#252522"}
                    fontSize="10"
                    fontWeight="600"
                  >
                    SKY TERRACE
                  </text>
                </g>
              </svg>
            )}
          </div>

          {/* Direct Sub-Zone Camera Jump List */}
          <div className="mt-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#49382D] font-semibold flex items-center gap-1.5 mb-3">
              <Layers className="w-3.5 h-3.5 text-[#B49A78]" />
              Jump Directly to Any Interior Detail
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ROOM_SUB_VIEWS.map((sub) => {
                const parent = VILLA_ROOMS.find((r) => r.id === sub.roomId);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      onSelectSubView(sub);
                      onClose();
                    }}
                    className="text-left border border-[#D4C6B2] bg-[#FAF8F4] hover:border-[#49382D] hover:bg-[#E7DED0]/60 p-3 transition-colors"
                  >
                    <span className="block text-[9px] uppercase tracking-wider text-[#B49A78] font-semibold">
                      {parent?.name}
                    </span>
                    <span className="block text-xs font-medium text-[#252522] mt-0.5">
                      {sub.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
