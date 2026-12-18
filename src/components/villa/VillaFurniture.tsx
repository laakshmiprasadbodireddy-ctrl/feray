"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import type { VillaTextures } from "./materials";
import type { HotspotItem } from "./HotspotMarkers";
import type { LightingMode } from "./VillaLighting";
import { KitchenAndDiningSuite, type RoomMaterialProps } from "./rooms/KitchenRoom";
import { MasterAndGuestSuites } from "./rooms/MasterAndBathRooms";
import { LivingFoyerStudyAndExterior } from "./rooms/LivingDiningStudyRooms";

export function VillaFurniture({
  textures,
  hotspots,
  mode = "night",
  onSelectHotspot,
  onToggleLights,
  countertopFinish = "calacatta",
  cabinetryFinish = "charcoal",
}: {
  textures: VillaTextures;
  hotspots: HotspotItem[];
  mode?: LightingMode;
  onSelectHotspot: (spot: HotspotItem) => void;
  onToggleLights?: () => void;
  countertopFinish?: "calacatta" | "quartz" | "granite";
  cabinetryFinish?: "walnut" | "ivory" | "charcoal";
}) {
  const findSpot = (slug: string) => hotspots.find((h) => h.slug === slug);
  const isNight = mode === "night" || mode === "evening";
  const ledGlow = mode === "night" ? 2.1 : mode === "evening" ? 1.6 : 0.35;

  const boucleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.boucle,
        roughness: 0.9,
        metalness: 0.0,
      }),
    [textures.boucle]
  );

  const walnutMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.walnut,
        bumpMap: textures.walnutBump,
        bumpScale: 0.012,
        roughness: 0.42,
        metalness: 0.05,
      }),
    [textures.walnut, textures.walnutBump]
  );

  const oakMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.oak,
        roughness: 0.48,
        metalness: 0.04,
      }),
    [textures.oak]
  );

  const marbleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.marble,
        roughness: 0.18,
        metalness: 0.06,
      }),
    [textures.marble]
  );

  const travMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.travertine,
        bumpMap: textures.travertineBump,
        bumpScale: 0.015,
        roughness: 0.65,
        metalness: 0.03,
      }),
    [textures.travertine, textures.travertineBump]
  );

  const champagneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#C4A77D",
        roughness: 0.25,
        metalness: 0.9,
      }),
    []
  );

  const charcoalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#252522",
        roughness: 0.38,
        metalness: 0.65,
      }),
    []
  );

  const plasterMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#EDE5D8",
        roughness: 0.86,
        metalness: 0.0,
      }),
    []
  );

  const quartzMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#EDE8DF",
        roughness: 0.14,
        metalness: 0.05,
      }),
    []
  );

  const graniteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#31302E",
        roughness: 0.3,
        metalness: 0.18,
      }),
    []
  );

  const ivoryCabinetMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E7DED0",
        roughness: 0.55,
        metalness: 0.04,
      }),
    []
  );

  const smokedGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#2B2825",
        transparent: true,
        opacity: 0.42,
        roughness: 0.08,
        metalness: 0.15,
        depthWrite: false,
      }),
    []
  );

  const tileMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.tileGrid,
        roughness: 0.72,
        metalness: 0.02,
      }),
    [textures.tileGrid]
  );

  const bathTileMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.bathTile,
        roughness: 0.36,
        metalness: 0.08,
      }),
    [textures.bathTile]
  );

  const linenMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.linenWeave,
        roughness: 0.92,
        metalness: 0.0,
      }),
    [textures.linenWeave]
  );

  const saddleLeatherMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6B442D",
        roughness: 0.55,
        metalness: 0.05,
      }),
    []
  );

  const activeCounterMat =
    countertopFinish === "quartz"
      ? quartzMat
      : countertopFinish === "granite"
        ? graniteMat
        : marbleMat;

  const activeCabinetMat =
    cabinetryFinish === "walnut"
      ? walnutMat
      : cabinetryFinish === "ivory"
        ? ivoryCabinetMat
        : charcoalMat;

  const mats: RoomMaterialProps = {
    boucleMat,
    walnutMat,
    oakMat,
    marbleMat,
    travMat,
    champagneMat,
    charcoalMat,
    plasterMat,
    smokedGlassMat,
    activeCounterMat,
    activeCabinetMat,
    tileMat,
    bathTileMat,
    linenMat,
    saddleLeatherMat,
    ledGlow,
    isNight,
    onToggleLights,
  };

  const trigger = (slug: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const spot = findSpot(slug);
    if (spot) onSelectHotspot(spot);
  };

  return (
    <group>
      <KitchenAndDiningSuite
        mats={mats}
        onSelectKitchen={trigger("calacatta-waterfall-island")}
      />
      <MasterAndGuestSuites mats={mats} />
      <LivingFoyerStudyAndExterior
        mats={mats}
        onSelectLiving={trigger("curved-boucle-sofa")}
        onSelectFireplace={trigger("travertine-fireplace-wall")}
        onSelectStudy={trigger("backlit-walnut-library")}
      />
    </group>
  );
}
