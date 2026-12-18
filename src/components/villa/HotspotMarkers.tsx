"use client";

import React from "react";
import { Html } from "@react-three/drei";
import { VILLA_ROOMS, ROOM_PORTALS, type RoomId } from "@/lib/villa-data";

export interface HotspotItem {
  slug: string;
  roomId: string;
  title: string;
  category: string;
  style: string;
  material: string;
  finish: string;
  dimensions: string;
  customizable: string;
  description: string;
  position: [number, number, number];
}

export function HotspotMarkers({
  hotspots,
  activeRoom,
  dollhouseMode,
  selectedSlug,
  onSelect,
  onNavigateRoom,
}: {
  hotspots: HotspotItem[];
  activeRoom: RoomId;
  dollhouseMode: boolean;
  selectedSlug: string | null;
  onSelect: (hotspot: HotspotItem) => void;
  onNavigateRoom: (roomId: RoomId) => void;
}) {
  if (dollhouseMode) {
    return (
      <>
        {VILLA_ROOMS.filter((r) => r.id !== "arrival").map((room) => (
          <Html
            key={room.id}
            position={[
              room.target[0],
              room.floor === "first" ? 6.2 : 2.6,
              room.target[2],
            ]}
            center
            distanceFactor={24}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigateRoom(room.id);
              }}
              className="bg-[#252522]/90 text-[#F7F4EE] border border-[#D4C6B2]/70 px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase whitespace-nowrap hover:bg-[#49382D] transition-colors shadow-lg"
            >
              {room.name} · {room.floorLabel}
            </button>
          </Html>
        ))}
      </>
    );
  }

  const roomPortals = ROOM_PORTALS.filter((p) => p.fromRoom === activeRoom);

  return (
    <>
      {/* 1. Interactive Furniture & Material Hotspots */}
      {hotspots.map((spot) => {
        const isCurrentRoom = spot.roomId === activeRoom;
        const isSelected = spot.slug === selectedSlug;
        if (!isCurrentRoom && activeRoom !== "arrival") return null;

        return (
          <Html
            key={spot.slug}
            position={spot.position}
            center
            distanceFactor={14}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(spot);
              }}
              className={`group flex items-center gap-2 rounded-full transition-all shadow-lg border backdrop-blur-md ${
                isSelected
                  ? "bg-[#49382D] text-[#F7F4EE] border-[#F7F4EE] px-3 py-1.5 scale-105"
                  : "bg-[#252522]/85 text-[#F7F4EE] border-[#D4C6B2]/60 px-2.5 py-1 hover:bg-[#49382D]"
              }`}
              title={`Inspect ${spot.title}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E7DED0] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B49A78]" />
              </span>
              <span className="text-[10px] tracking-[0.14em] uppercase whitespace-nowrap font-medium">
                {spot.title}
              </span>
            </button>
          </Html>
        );
      })}

      {/* 2. In-Scene 3D Doorway & Staircase Navigation Portals */}
      {roomPortals.map((portal) => {
        const isBack = portal.direction === "back";
        return (
          <Html
            key={`${portal.fromRoom}-${portal.toRoom}`}
            position={portal.position}
            center
            distanceFactor={15}
            zIndexRange={[18, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigateRoom(portal.toRoom);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-semibold whitespace-nowrap shadow-md transition-colors border ${
                isBack
                  ? "bg-[#252522]/92 text-[#F7F4EE] border-[#B49A78] hover:bg-[#B49A78] hover:text-[#252522]"
                  : "bg-[#F7F4EE]/92 text-[#252522] border-[#B49A78] hover:bg-[#49382D] hover:text-[#F7F4EE]"
              }`}
              title={isBack ? `Move backward: ${portal.label}` : `Walk to ${portal.label}`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBack ? "bg-[#B49A78]" : "bg-[#49382D]"
                }`}
              />
              <span>{isBack ? `← ${portal.label}` : `${portal.label} →`}</span>
            </button>
          </Html>
        );
      })}
    </>
  );
}
