"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { VillaTextures } from "./materials";
import type { LightingMode } from "./VillaLighting";
import type { WeatherCondition } from "@/lib/weather";
import type { RoomId } from "@/lib/villa-data";

interface VillaArchitectureProps {
  textures: VillaTextures;
  mode: LightingMode;
  weatherCondition?: WeatherCondition;
  gateOpen: boolean;
  doorOpen: boolean;
  dollhouseMode?: boolean;
  roomLightsOn?: boolean;
  cabinetryFinish?: "walnut" | "ivory" | "charcoal";
  floorFinish?: "travertine" | "marble" | "oak";
  onToggleGate: () => void;
  onToggleDoor: () => void;
  onNavigateRoom: (roomId: RoomId) => void;
}

export function VillaArchitecture({
  textures,
  mode,
  weatherCondition = "clear",
  gateOpen,
  doorOpen,
  dollhouseMode = false,
  roomLightsOn = true,
  cabinetryFinish = "charcoal",
  floorFinish = "travertine",
  onToggleGate,
  onToggleDoor,
  onNavigateRoom,
}: VillaArchitectureProps) {
  const leftGatePivotRef = useRef<THREE.Group>(null);
  const rightGatePivotRef = useRef<THREE.Group>(null);
  const doorPivotRef = useRef<THREE.Group>(null);
  const poolWaterRef = useRef<THREE.MeshStandardMaterial>(null);

  const isNight = mode === "night" || mode === "evening";
  const isRain = weatherCondition === "rain";
  const isWinter = weatherCondition === "snow";
  const ledIntensity = !roomLightsOn
    ? 0.08
    : mode === "night"
      ? 2.4
      : mode === "evening"
        ? 1.8
        : 0.35;

  const travMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.travertine,
        bumpMap: textures.travertineBump,
        bumpScale: 0.018,
        roughness: isRain ? 0.22 : 0.68,
        metalness: isRain ? 0.1 : 0.03,
      }),
    [textures.travertine, textures.travertineBump, isRain]
  );

  const marbleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.marble,
        roughness: 0.2,
        metalness: 0.05,
      }),
    [textures.marble]
  );

  const walnutMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.walnut,
        roughness: 0.42,
        metalness: 0.04,
      }),
    [textures.walnut]
  );

  const charcoalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#252522",
        roughness: 0.36,
        metalness: 0.72,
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

  const champagneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#C6A97E",
        roughness: 0.22,
        metalness: 0.92,
      }),
    []
  );

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1B1A18",
        roughness: 0.25,
        metalness: 0.85,
      }),
    []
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

  const hallTileMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.hallTile,
        roughness: 0.34,
        metalness: 0.06,
      }),
    [textures.hallTile]
  );

  const wallPaintClayMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#A86A50",
        roughness: 0.86,
        metalness: 0.0,
      }),
    []
  );

  const wallPaintSageMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#7C8C7B",
        roughness: 0.88,
        metalness: 0.0,
      }),
    []
  );

  const wallPaintSandMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6F7E88",
        roughness: 0.86,
        metalness: 0.0,
      }),
    []
  );

  const wallPaintChalkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#C4CABF",
        roughness: 0.88,
        metalness: 0.0,
      }),
    []
  );

  const wallPaintDustyRoseMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#B9A093",
        roughness: 0.88,
        metalness: 0.0,
      }),
    []
  );

  const popGypsumMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F5F1E9",
        roughness: 0.84,
        metalness: 0.0,
      }),
    []
  );

  const ivoryCabMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E7DED0",
        roughness: 0.55,
        metalness: 0.04,
      }),
    []
  );

  const activeFloorMat =
    floorFinish === "marble"
      ? marbleMat
      : floorFinish === "oak"
        ? oakMat
        : travMat;

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#DCE7ED",
        transparent: true,
        opacity: 0.26,
        roughness: 0.06,
        metalness: 0.1,
        reflectivity: 0.9,
        depthWrite: false,
      }),
    []
  );

  useFrame((state, delta) => {
    const t = Math.min(1, delta * 2.6);
    const targetGateAngle = gateOpen ? Math.PI * 0.44 : 0;
    if (leftGatePivotRef.current) {
      leftGatePivotRef.current.rotation.y = THREE.MathUtils.lerp(
        leftGatePivotRef.current.rotation.y,
        targetGateAngle,
        t
      );
    }
    if (rightGatePivotRef.current) {
      rightGatePivotRef.current.rotation.y = THREE.MathUtils.lerp(
        rightGatePivotRef.current.rotation.y,
        -targetGateAngle,
        t
      );
    }
    if (doorPivotRef.current) {
      const targetRot = doorOpen ? -Math.PI * 0.46 : 0;
      doorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
        doorPivotRef.current.rotation.y,
        targetRot,
        Math.min(1, delta * 3.5)
      );
    }
    if (poolWaterRef.current) {
      poolWaterRef.current.emissiveIntensity =
        (isNight ? 0.42 : 0.12) +
        Math.sin(state.clock.elapsedTime * 1.4) * 0.05;
    }
  });

  return (
    <group>
      {/* ================= GROUND & LANDSCAPING ================= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 4]} receiveShadow>
        <planeGeometry args={[85, 85]} />
        <meshStandardMaterial
          color={isWinter ? "#CBD8E4" : isNight ? "#1D241C" : "#3E513A"}
          roughness={isRain ? 0.35 : 0.95}
          metalness={isRain ? 0.08 : 0.0}
        />
      </mesh>

      {/* Main Villa Plinth */}
      <mesh position={[0, 0.075, -2.5]} receiveShadow material={travMat}>
        <boxGeometry args={[24.8, 0.15, 15.8]} />
      </mesh>

      {/* Stepped Travertine Arrival Walkway */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const z = 5.8 + idx * 1.35;
        return (
          <group key={idx} position={[0, 0.04, z]}>
            <mesh receiveShadow castShadow material={travMat}>
              <boxGeometry args={[3.6, 0.08, 1.18]} />
            </mesh>
            {/* Warm LED step-wash under paver */}
            <mesh position={[0, -0.02, 0.56]}>
              <boxGeometry args={[3.4, 0.02, 0.04]} />
              <meshStandardMaterial
                color="#FFD59E"
                emissive="#FFBA66"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          </group>
        );
      })}

      {/* Pathway Architectural Bollards */}
      {[-2.2, 2.2].map((x) =>
        [7.5, 11.0, 14.2].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <mesh position={[0, 0.35, 0]} castShadow material={charcoalMat}>
              <boxGeometry args={[0.12, 0.7, 0.12]} />
            </mesh>
            <mesh position={[0, 0.62, 0]}>
              <boxGeometry args={[0.13, 0.08, 0.13]} />
              <meshStandardMaterial
                color="#FFE0B0"
                emissive="#FFC06E"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          </group>
        ))
      )}

      {/* Infinity Reflecting Pool (Right Courtyard) */}
      <group position={[7.5, 0.05, 9.2]}>
        {/* Pool Coping */}
        <mesh position={[0, 0.08, 0]} receiveShadow material={travMat}>
          <boxGeometry args={[8.6, 0.24, 6.8]} />
        </mesh>
        {/* Pool Basin */}
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[8.0, 0.2, 6.2]} />
          <meshStandardMaterial color="#162930" roughness={0.3} />
        </mesh>
        {/* Shimmering Water Surface */}
        <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.9, 6.1]} />
          <meshStandardMaterial
            ref={poolWaterRef}
            color={isNight ? "#1E4B5A" : "#3E8CA1"}
            emissive="#25677A"
            emissiveIntensity={isNight ? 0.42 : 0.12}
            roughness={0.08}
            metalness={0.35}
          />
        </mesh>
        {/* Warm Pool Wall Grazing Lights */}
        {[-2.4, 0, 2.4].map((x) => (
          <mesh key={x} position={[x, 0.12, 3.43]}>
            <boxGeometry args={[0.5, 0.06, 0.05]} />
            <meshStandardMaterial
              color="#FFE2B3"
              emissive="#FFB95E"
              emissiveIntensity={ledIntensity}
            />
          </mesh>
        ))}
      </group>

      {/* Perimeter Compound Wall & Dual-Leaf Luxury 3D Entrance Gate */}
      <group position={[0, 0, 15.5]}>
        <mesh position={[-9.2, 1.05, 0]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[13.2, 2.1, 0.35]} />
        </mesh>
        <mesh position={[9.2, 1.05, 0]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[13.2, 2.1, 0.35]} />
        </mesh>

        {/* Monumental Travertine & Obsidian Gate Pillars with Champagne Caps & Warm LED Grazing */}
        {[-2.48, 2.48].map((x) => (
          <group key={x} position={[x, 1.25, 0]}>
            <mesh castShadow receiveShadow material={travMat}>
              <boxGeometry args={[0.52, 2.5, 0.56]} />
            </mesh>
            <mesh position={[0, 1.28, 0]} material={champagneMat}>
              <boxGeometry args={[0.56, 0.06, 0.6]} />
            </mesh>
            <mesh position={[0, 0, 0.29]} material={obsidianMat}>
              <boxGeometry args={[0.14, 2.1, 0.03]} />
            </mesh>
            <mesh position={[0, 0, 0.31]}>
              <boxGeometry args={[0.04, 1.95, 0.02]} />
              <meshStandardMaterial
                color="#FFD9A3"
                emissive="#FFBC66"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          </group>
        ))}

        {/* LEFT LUXURY GATE LEAF (Hinged at -2.20, swings inward +Y) */}
        <group
          ref={leftGatePivotRef}
          position={[-2.2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onToggleGate();
          }}
        >
          {/* Outer Obsidian Satin Frame */}
          <mesh position={[1.09, 2.12, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[2.18, 0.1, 0.09]} />
          </mesh>
          <mesh position={[1.09, 0.18, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[2.18, 0.12, 0.09]} />
          </mesh>
          <mesh position={[0.05, 1.15, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[0.1, 2.04, 0.09]} />
          </mesh>
          <mesh position={[2.13, 1.15, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[0.1, 2.04, 0.09]} />
          </mesh>
          {/* Recessed Smoked Walnut Mid-Band */}
          <mesh position={[1.09, 1.15, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[2.0, 0.68, 0.05]} />
          </mesh>
          {/* Brushed Champagne Gold Horizontal Trim Bars */}
          {[0.8, 1.5, 2.05].map((y) => (
            <mesh key={y} position={[1.09, y, 0]} material={champagneMat}>
              <boxGeometry args={[2.04, 0.035, 0.095]} />
            </mesh>
          ))}
          {/* Vertical Champagne & Obsidian Architectural Louvers */}
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              position={[0.26 + i * 0.23, 1.15, 0]}
              castShadow
              material={i % 2 === 0 ? obsidianMat : champagneMat}
            >
              <boxGeometry args={[0.045, 1.84, 0.065]} />
            </mesh>
          ))}
          {/* Vertical Champagne Gold Latch Pull */}
          <mesh position={[2.02, 1.15, 0.06]} material={champagneMat}>
            <boxGeometry args={[0.035, 0.85, 0.035]} />
          </mesh>
        </group>

        {/* RIGHT LUXURY GATE LEAF (Hinged at +2.20, swings symmetrically inward -Y) */}
        <group
          ref={rightGatePivotRef}
          position={[2.2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onToggleGate();
          }}
        >
          {/* Outer Obsidian Satin Frame */}
          <mesh position={[-1.09, 2.12, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[2.18, 0.1, 0.09]} />
          </mesh>
          <mesh position={[-1.09, 0.18, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[2.18, 0.12, 0.09]} />
          </mesh>
          <mesh position={[-0.05, 1.15, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[0.1, 2.04, 0.09]} />
          </mesh>
          <mesh position={[-2.13, 1.15, 0]} castShadow material={obsidianMat}>
            <boxGeometry args={[0.1, 2.04, 0.09]} />
          </mesh>
          {/* Recessed Smoked Walnut Mid-Band */}
          <mesh position={[-1.09, 1.15, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[2.0, 0.68, 0.05]} />
          </mesh>
          {/* Brushed Champagne Gold Horizontal Trim Bars */}
          {[0.8, 1.5, 2.05].map((y) => (
            <mesh key={y} position={[-1.09, y, 0]} material={champagneMat}>
              <boxGeometry args={[2.04, 0.035, 0.095]} />
            </mesh>
          ))}
          {/* Vertical Champagne & Obsidian Architectural Louvers */}
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh
              key={i}
              position={[-0.26 - i * 0.23, 1.15, 0]}
              castShadow
              material={i % 2 === 0 ? obsidianMat : champagneMat}
            >
              <boxGeometry args={[0.045, 1.84, 0.065]} />
            </mesh>
          ))}
          {/* Vertical Champagne Gold Latch Pull */}
          <mesh position={[-2.02, 1.15, 0.06]} material={champagneMat}>
            <boxGeometry args={[0.035, 0.85, 0.035]} />
          </mesh>
        </group>
      </group>

      {/* Stylized Cypress & Olive Trees */}
      {[
        [-10.5, 8.2, 6.2],
        [-8.6, 8.8, 7.8],
        [13.4, 9.6, 5.4],
        [-12.8, 12.2, 4.8],
      ].map(([x, z, h], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 0.9, 0]} castShadow material={walnutMat}>
            <cylinderGeometry args={[0.14, 0.2, 1.8, 8]} />
          </mesh>
          <mesh position={[0, h * 0.52, 0]} castShadow>
            <coneGeometry args={[0.95, h * 0.78, 10]} />
            <meshStandardMaterial
              color={isNight ? "#1E3022" : "#2F4A33"}
              roughness={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* ================= GROUND FLOOR SLAB & FLOORS ================= */}
      {/* Foyer Calacatta Marble Floor */}
      <mesh
        position={[0, 0.16, 1.5]}
        receiveShadow
        material={marbleMat}
        onClick={(e) => {
          e.stopPropagation();
          onNavigateRoom("foyer");
        }}
      >
        <boxGeometry args={[6.4, 0.04, 7.0]} />
      </mesh>
      {/* Living & Dining Geometric Porcelain Tile Floor */}
      <mesh
        position={[7.5, 0.16, -2.5]}
        receiveShadow
        material={floorFinish === "travertine" ? hallTileMat : activeFloorMat}
      >
        <boxGeometry args={[8.6, 0.04, 14.5]} />
      </mesh>
      {/* Study, Kitchen & Guest Room Natural Floor */}
      <mesh position={[-7.5, 0.16, -2.5]} receiveShadow material={activeFloorMat}>
        <boxGeometry args={[8.6, 0.04, 14.5]} />
      </mesh>
      {/* Kitchen Ceramic Tile Zone Overlay (Z = -2.0 to 4.5, X = -11.4 to -3.6) */}
      <mesh position={[-7.5, 0.182, 1.3]} receiveShadow material={hallTileMat}>
        <boxGeometry args={[7.8, 0.008, 6.4]} />
      </mesh>

      {/* ================= LEFT WING (STUDY GROUND + MASTER FIRST) ================= */}
      <group>
        {/* Solid Travertine Left Exterior Wall */}
        <mesh position={[-11.85, 3.7, -2.5]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[0.35, 7.4, 15.0]} />
        </mesh>
        {/* Travertine Pier Column Left of Foyer */}
        <mesh position={[-3.35, 3.85, 4.9]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[0.8, 7.7, 0.9]} />
        </mesh>
        {/* Left Wing Front Mullions & Glass (Ground: Study, First: Master) */}
        <mesh position={[-7.5, 1.9, 4.85]} material={glassMat}>
          <boxGeometry args={[7.8, 3.3, 0.06]} />
        </mesh>
        <mesh position={[-7.5, 5.7, 4.85]} material={glassMat}>
          <boxGeometry args={[7.8, 3.2, 0.06]} />
        </mesh>
        {/* Window Steel Mullion Frames */}
        {[-11.5, -7.5, -3.7].map((x) => (
          <mesh key={x} position={[x, 3.7, 4.86]} material={charcoalMat}>
            <boxGeometry args={[0.14, 7.2, 0.14]} />
          </mesh>
        ))}
        {/* Between-floor spandrel beam left wing + Champagne architectural fascia trim */}
        <mesh position={[-7.5, 3.8, 4.88]} castShadow material={charcoalMat}>
          <boxGeometry args={[8.4, 0.42, 0.25]} />
        </mesh>
        <mesh position={[-7.5, 3.8, 5.02]} material={champagneMat}>
          <boxGeometry args={[8.35, 0.05, 0.03]} />
        </mesh>
        {/* Exterior Architectural Timber Louvers & Pier Sconces (Elevation Detailing) */}
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh
            key={`louver-l-${i}`}
            position={[-11.35 + i * 0.22, 5.7, 4.9]}
            castShadow
            material={walnutMat}
          >
            <boxGeometry args={[0.07, 3.3, 0.12]} />
          </mesh>
        ))}
        {[2.4, 5.7].map((sy) => (
          <group key={`pier-sconce-${sy}`} position={[-3.35, sy, 5.38]}>
            <mesh material={charcoalMat}>
              <boxGeometry args={[0.14, 0.36, 0.08]} />
            </mesh>
            <mesh position={[0, 0.12, 0.03]}>
              <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
              <meshStandardMaterial
                color="#FFE5B8"
                emissive="#FFBA66"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
            <mesh position={[0, -0.12, 0.03]}>
              <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
              <meshStandardMaterial
                color="#FFE5B8"
                emissive="#FFBA66"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          </group>
        ))}
        {/* Interior Multi-Tone Painted Wall Panels (Olive-Sage Guest, Charcoal Partition & Chalk-Sage Kitchen) */}
        <mesh position={[-11.65, 1.9, -6.0]} receiveShadow material={wallPaintSageMat}>
          <boxGeometry args={[0.04, 3.3, 7.2]} />
        </mesh>
        <mesh position={[-7.5, 1.9, -9.71]} receiveShadow material={wallPaintChalkMat}>
          <boxGeometry args={[8.1, 3.3, 0.04]} />
        </mesh>
        <mesh position={[-3.34, 1.9, -5.6]} receiveShadow material={charcoalMat}>
          <boxGeometry args={[0.04, 3.3, 6.8]} />
        </mesh>
        <mesh position={[-7.5, 1.9, -1.91]} receiveShadow material={wallPaintChalkMat}>
          <boxGeometry args={[8.1, 3.3, 0.04]} />
        </mesh>
        {/* Left Wing Rear Wall */}
        <mesh position={[-7.5, 3.7, -9.9]} castShadow receiveShadow material={plasterMat}>
          <boxGeometry args={[8.6, 7.4, 0.35]} />
        </mesh>
        {/* Kitchen / Guest Rear Partition Wall on Left Wing (Z = -2.05) */}
        <mesh position={[-7.5, 1.85, -2.05]} castShadow material={plasterMat}>
          <boxGeometry args={[8.4, 3.6, 0.24]} />
        </mesh>
        {/* Interior Study / Foyer Partition Wall with Open Portal */}
        <mesh position={[-3.2, 1.85, -5.6]} castShadow material={plasterMat}>
          <boxGeometry args={[0.25, 3.6, 7.2]} />
        </mesh>
        {/* Left-of-Entrance Kitchen Tall Cabinetry & Walnut Appliance Niche (West Wall X = -11.25) */}
        <mesh
          position={[-11.25, 1.75, 1.1]}
          castShadow
          material={
            cabinetryFinish === "walnut"
              ? walnutMat
              : cabinetryFinish === "ivory"
                ? ivoryCabMat
                : charcoalMat
          }
        >
          <boxGeometry args={[0.72, 3.2, 5.4]} />
        </mesh>
        <mesh position={[-10.88, 1.85, 0.9]} material={walnutMat}>
          <boxGeometry args={[0.12, 1.45, 2.4]} />
        </mesh>
        <mesh position={[-10.81, 2.52, 0.9]}>
          <boxGeometry args={[0.04, 0.04, 2.3]} />
          <meshStandardMaterial
            color="#FFE0B0"
            emissive="#FFB95E"
            emissiveIntensity={ledIntensity}
          />
        </mesh>
        {/* Vertical Walnut Privacy Slat Screen (Kitchen / Foyer Threshold) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={i}
            position={[-3.3, 1.85, -1.4 + i * 0.34]}
            castShadow
            material={walnutMat}
          >
            <boxGeometry args={[0.12, 3.4, 0.06]} />
          </mesh>
        ))}
      </group>

      {/* ================= CENTER DOUBLE-HEIGHT FOYER & FLOATING STAIR ================= */}
      <group>
        {/* Rear Foyer Glass & Frame looking out to rear garden */}
        <mesh position={[0, 3.7, -9.8]} material={glassMat}>
          <boxGeometry args={[6.2, 7.2, 0.08]} />
        </mesh>
        {/* Front Foyer Glass Sidelights flanking Walnut Pivot Door */}
        <mesh position={[-2.05, 3.7, 5.0]} material={glassMat}>
          <boxGeometry args={[1.9, 7.1, 0.08]} />
        </mesh>
        <mesh position={[2.05, 3.7, 5.0]} material={glassMat}>
          <boxGeometry args={[1.9, 7.1, 0.08]} />
        </mesh>
        {/* Upper Glass Transom above Pivot Door */}
        <mesh position={[0, 6.1, 5.0]} material={glassMat}>
          <boxGeometry args={[2.2, 2.3, 0.08]} />
        </mesh>
        {/* Charcoal Steel Portal Frames */}
        {[-1.12, 1.12].map((x) => (
          <mesh key={x} position={[x, 3.7, 5.0]} material={charcoalMat}>
            <boxGeometry args={[0.12, 7.2, 0.16]} />
          </mesh>
        ))}
        <mesh position={[0, 4.88, 5.0]} material={charcoalMat}>
          <boxGeometry args={[2.35, 0.14, 0.18]} />
        </mesh>

        {/* ANIMATED MONUMENTAL WALNUT PIVOT DOOR */}
        <group
          ref={doorPivotRef}
          position={[1.05, 0.18, 5.0]}
          onClick={(e) => {
            e.stopPropagation();
            onToggleDoor();
          }}
        >
          <mesh position={[-1.05, 2.3, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[2.1, 4.6, 0.14]} />
          </mesh>
          {/* Brushed Champagne Vertical Pull Handle */}
          <mesh position={[-1.85, 1.9, 0.1]} material={champagneMat}>
            <cylinderGeometry args={[0.025, 0.025, 1.8, 12]} />
          </mesh>
          <mesh position={[-1.85, 1.9, -0.1]} material={champagneMat}>
            <cylinderGeometry args={[0.025, 0.025, 1.8, 12]} />
          </mesh>
        </group>

        {/* Fluted Walnut Right Foyer Wall with Vertical LED Reveals */}
        <mesh position={[3.15, 1.9, 1.4]} material={walnutMat}>
          <boxGeometry args={[0.16, 3.6, 5.8]} />
        </mesh>
        {[0.2, 1.8, 3.4].map((z) => (
          <mesh key={z} position={[3.05, 1.9, z]}>
            <boxGeometry args={[0.03, 3.4, 0.04]} />
            <meshStandardMaterial
              color="#FFD79E"
              emissive="#FFBA66"
              emissiveIntensity={ledIntensity}
            />
          </mesh>
        ))}

        {/* CANTILEVERED FLOATING WALNUT STAIRCASE (Click to go upstairs) */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onNavigateRoom("lounge");
          }}
        >
          {Array.from({ length: 16 }).map((_, idx) => {
            const y = 0.36 + idx * 0.23;
            const z = 2.6 - idx * 0.32;
            return (
              <group key={idx} position={[-2.35, y, z]}>
                <mesh castShadow receiveShadow material={walnutMat}>
                  <boxGeometry args={[1.45, 0.09, 0.34]} />
                </mesh>
                {/* Under-tread recessed LED wash */}
                <mesh position={[0, -0.05, 0]}>
                  <boxGeometry args={[1.35, 0.015, 0.05]} />
                  <meshStandardMaterial
                    color="#FFD9A3"
                    emissive="#FFB95E"
                    emissiveIntensity={ledIntensity}
                  />
                </mesh>
              </group>
            );
          })}
          {/* Angled Glass Balustrade */}
          <mesh
            position={[-1.62, 2.45, 0.2]}
            rotation={[Math.atan2(3.68, 5.12), 0, 0]}
            material={glassMat}
          >
            <boxGeometry args={[0.04, 1.05, 6.4]} />
          </mesh>
        </group>

        {/* 14-Globe Multi-Tier Crystal & Champagne Foyer Chandelier */}
        <group position={[0, 5.4, 0.2]}>
          {/* Ceiling Canopy Plate & Main Drop Rod */}
          <mesh position={[0, 2.05, 0]} material={champagneMat}>
            <cylinderGeometry args={[0.42, 0.42, 0.06, 24]} />
          </mesh>
          <mesh position={[0, 1.0, 0]} material={champagneMat}>
            <cylinderGeometry args={[0.025, 0.025, 2.2, 10]} />
          </mesh>
          {/* Upper & Lower Brushed Champagne Halo Rings */}
          <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={champagneMat}>
            <torusGeometry args={[0.78, 0.022, 10, 40]} />
          </mesh>
          <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]} material={champagneMat}>
            <torusGeometry args={[0.52, 0.02, 10, 32]} />
          </mesh>
          <mesh position={[0, 0, 0]} material={champagneMat}>
            <boxGeometry args={[1.6, 0.03, 0.03]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} material={champagneMat}>
            <boxGeometry args={[0.03, 0.03, 1.4]} />
          </mesh>
          {[
            [-0.75, 0.1, 0],
            [0.75, 0.1, 0],
            [-0.55, 0.25, 0.52],
            [0.55, 0.25, -0.52],
            [-0.35, -0.25, 0.4],
            [0.35, -0.25, -0.4],
            [0, -0.45, 0.65],
            [0, -0.45, -0.65],
            [-0.55, -0.7, -0.2],
            [0.55, -0.7, 0.2],
            [-0.25, -0.82, -0.42],
            [0.25, -0.82, 0.42],
            [0, -0.95, 0],
            [0, -1.18, 0],
          ].map(([gx, gy, gz], idx) => (
            <group key={idx} position={[gx, gy, gz]}>
              <mesh position={[0, 0.14, 0]} material={champagneMat}>
                <cylinderGeometry args={[0.008, 0.008, 0.28, 6]} />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.11, 16, 16]} />
                <meshStandardMaterial
                  color="#FFF5E0"
                  emissive="#FFD18A"
                  emissiveIntensity={isNight ? 2.3 : 0.65}
                  roughness={0.12}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* ================= RIGHT WING (LIVING, DINING, KITCHEN) ================= */}
      <group>
        {/* Double-Height Living Room Front & Side Glass */}
        <mesh position={[7.5, 1.9, 4.45]} material={glassMat}>
          <boxGeometry args={[8.2, 3.3, 0.06]} />
        </mesh>
        <mesh position={[7.5, 5.7, 4.45]} material={glassMat}>
          <boxGeometry args={[8.2, 3.2, 0.06]} />
        </mesh>
        {[3.4, 6.2, 9.0, 11.7].map((x) => (
          <mesh key={x} position={[x, 3.7, 4.46]} material={charcoalMat}>
            <boxGeometry args={[0.12, 7.2, 0.14]} />
          </mesh>
        ))}

        {/* Bookmatched Double-Height Travertine Fireplace Monolith */}
        <group position={[11.55, 3.7, 0.2]}>
          <mesh castShadow receiveShadow material={travMat}>
            <boxGeometry args={[0.65, 7.2, 3.6]} />
          </mesh>
          {/* Media Recess */}
          <mesh position={[-0.33, -1.2, 0]}>
            <boxGeometry args={[0.05, 1.35, 2.3]} />
            <meshStandardMaterial color="#141412" roughness={0.2} metalness={0.4} />
          </mesh>
          {/* Warm Linear Hearth */}
          <mesh position={[-0.33, -2.55, 0]}>
            <boxGeometry args={[0.08, 0.14, 1.9]} />
            <meshStandardMaterial
              color="#FFBF69"
              emissive="#FF8C24"
              emissiveIntensity={isNight ? 3.0 : 1.0}
            />
          </mesh>
          {/* Vertical Grazing LED Strips */}
          {[-1.82, 1.82].map((z) => (
            <mesh key={z} position={[-0.32, 0, z]}>
              <boxGeometry args={[0.04, 7.0, 0.04]} />
              <meshStandardMaterial
                color="#FFD9A3"
                emissive="#FFB95E"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          ))}
        </group>

        {/* Suspended 3-Ring Champagne Halo Chandelier (Living Double-Height) */}
        <group position={[7.4, 5.5, 1.0]}>
          {[
            [1.15, 0.4, 0.15, 0.2],
            [0.88, -0.25, -0.2, -0.15],
            [0.65, -0.85, 0.1, 0.25],
          ].map(([r, y, rx, rz], idx) => (
            <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2 + rx, 0, rz]}>
              <torusGeometry args={[r, 0.025, 12, 48]} />
              <meshStandardMaterial
                color="#EED2A4"
                emissive="#FFC470"
                emissiveIntensity={isNight ? 1.9 : 0.45}
                metalness={0.7}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>

        {/* East Wing Feature Wall Paint (Warm Clay-Taupe Dining & Study Enclosure) */}
        <mesh position={[11.68, 1.9, -4.6]} receiveShadow material={wallPaintClayMat}>
          <boxGeometry args={[0.16, 3.5, 9.6]} />
        </mesh>
        {/* Exterior Champagne Elevation Trims & Sconces on Right Wing Front Mullions */}
        {[3.4, 11.7].map((sx) => (
          <group key={`ext-sconce-r-${sx}`} position={[sx, 2.5, 4.56]}>
            <mesh material={charcoalMat}>
              <boxGeometry args={[0.12, 0.34, 0.08]} />
            </mesh>
            <mesh position={[0, 0.11, 0.03]}>
              <cylinderGeometry args={[0.045, 0.045, 0.08, 12]} />
              <meshStandardMaterial
                color="#FFE5B8"
                emissive="#FFBA66"
                emissiveIntensity={ledIntensity}
              />
            </mesh>
          </group>
        ))}

        {/* Rear-Right Study Library Backlit Walnut Wall (Z = -9.55) */}
        <mesh position={[7.5, 1.85, -9.85]} castShadow material={plasterMat}>
          <boxGeometry args={[8.8, 3.6, 0.3]} />
        </mesh>
        <mesh position={[7.5, 1.85, -9.45]} material={walnutMat}>
          <boxGeometry args={[7.6, 3.4, 0.45]} />
        </mesh>
        {[0.85, 1.65, 2.45, 3.1].map((y) => (
          <mesh key={y} position={[7.5, y, -9.18]}>
            <boxGeometry args={[7.2, 0.03, 0.04]} />
            <meshStandardMaterial
              color="#FFE0B0"
              emissive="#FFB963"
              emissiveIntensity={ledIntensity}
            />
          </mesh>
        ))}
      </group>

      {/* ================= FIRST FLOOR SLAB, MEZZANINE & CANTILEVERS ================= */}
      {/* First Floor Left Wing Slab (Master Suite) */}
      <mesh position={[-7.5, 3.85, -2.5]} castShadow receiveShadow material={plasterMat}>
        <boxGeometry args={[8.6, 0.35, 14.8]} />
      </mesh>
      {/* Rear Mezzanine Lounge Slab strictly behind Z = -2.2 so Foyer & Living double-height voids stay 100% open */}
      <mesh position={[4.3, 3.85, -6.05]} castShadow receiveShadow material={plasterMat}>
        <boxGeometry args={[15.0, 0.35, 7.7]} />
      </mesh>
      {/* East Mezzanine Gallery Walkway connecting Rear Mezzanine to Cantilevered Sky Terrace */}
      <mesh position={[4.2, 3.85, 1.15]} castShadow receiveShadow material={plasterMat}>
        <boxGeometry args={[2.0, 0.35, 6.7]} />
      </mesh>
      {/* Cantilevered Sky Terrace Slab & Walnut Underside Soffit */}
      <group position={[7.5, 3.85, 5.55]}>
        <mesh castShadow receiveShadow material={charcoalMat}>
          <boxGeometry args={[9.4, 0.32, 2.5]} />
        </mesh>
        <mesh position={[0, -0.17, 0]} material={walnutMat}>
          <boxGeometry args={[9.2, 0.04, 2.3]} />
        </mesh>
        {/* Recessed Warm Perimeter LED Soffit */}
        <mesh position={[0, -0.18, 1.1]}>
          <boxGeometry args={[9.0, 0.03, 0.06]} />
          <meshStandardMaterial
            color="#FFD9A3"
            emissive="#FFB95E"
            emissiveIntensity={ledIntensity}
          />
        </mesh>
        {/* Frameless Glass Terrace Railing */}
        <mesh position={[0, 0.68, 1.18]} material={glassMat}>
          <boxGeometry args={[9.2, 1.05, 0.05]} />
        </mesh>
        <mesh position={[4.62, 0.68, 0]} material={glassMat}>
          <boxGeometry args={[0.05, 1.05, 2.4]} />
        </mesh>
      </group>

      {/* Mezzanine Interior Glass Guardrails Overlooking Foyer & Living Double-Height Voids */}
      <mesh position={[0, 4.55, -2.2]} material={glassMat}>
        <boxGeometry args={[6.4, 1.05, 0.05]} />
      </mesh>
      <mesh position={[8.5, 4.55, -2.2]} material={glassMat}>
        <boxGeometry args={[6.6, 1.05, 0.05]} />
      </mesh>
      <mesh position={[3.2, 4.55, 1.15]} material={glassMat}>
        <boxGeometry args={[0.05, 1.05, 6.7]} />
      </mesh>
      <mesh position={[5.2, 4.55, 1.15]} material={glassMat}>
        <boxGeometry args={[0.05, 1.05, 6.7]} />
      </mesh>

      {/* First Floor Painted Mezzanine Lounge Feature Wall (Limestone Slate-Blue) */}
      <mesh position={[7.2, 5.7, -9.65]} receiveShadow material={wallPaintSandMat}>
        <boxGeometry args={[8.4, 3.4, 0.12]} />
      </mesh>
      {/* Master Bedroom Perimeter Wall Paint (Warm Dusty Taupe-Rose flanking Travertine Bed Wall) */}
      <mesh position={[-11.62, 5.7, -6.9]} receiveShadow material={wallPaintDustyRoseMat}>
        <boxGeometry args={[0.06, 3.3, 5.2]} />
      </mesh>
      <mesh position={[-11.62, 5.7, 1.8]} receiveShadow material={wallPaintDustyRoseMat}>
        <boxGeometry args={[0.06, 3.3, 4.4]} />
      </mesh>
      {/* Master Suite Fluted Travertine Headboard Wall & Cove Light */}
      <mesh position={[-11.45, 5.7, -2.5]} material={travMat}>
        <boxGeometry args={[0.3, 3.3, 4.6]} />
      </mesh>
      <mesh position={[-11.25, 7.15, -2.5]}>
        <boxGeometry args={[0.05, 0.05, 4.4]} />
        <meshStandardMaterial
          color="#FFD9A3"
          emissive="#FFB95E"
          emissiveIntensity={ledIntensity}
        />
      </mesh>

      {/* ================= ARCHITECTURAL POP FALSE CEILINGS, COVE LEDS, TIMBER PLANKS & BAFFLES ================= */}
      {!dollhouseMode && (
        <group>
          {/* 1. GROUND FLOOR KITCHEN: Gypsum POP Coffered Tray + Longitudinal Walnut Timber Planks */}
          <group position={[-7.5, 3.62, 1.3]}>
            <mesh material={popGypsumMat}>
              <boxGeometry args={[6.8, 0.08, 0.55]} />
            </mesh>
            {[-2.4, 2.4].map((z) => (
              <mesh key={`kpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[7.2, 0.1, 0.7]} />
              </mesh>
            ))}
            {[-3.2, 3.2].map((x) => (
              <mesh key={`kpop-x-${x}`} position={[x, 0, 0]} material={popGypsumMat}>
                <boxGeometry args={[0.7, 0.1, 4.8]} />
              </mesh>
            ))}
            {/* Timber Ceiling Planks across Central Kitchen Coffer */}
            {Array.from({ length: 7 }).map((_, i) => (
              <mesh key={`kplank-${i}`} position={[-2.1 + i * 0.7, -0.02, 0]} material={walnutMat}>
                <boxGeometry args={[0.48, 0.04, 4.1]} />
              </mesh>
            ))}
            {/* Recessed Perimeter Cove LED Glow */}
            <mesh position={[0, -0.05, 2.04]}>
              <boxGeometry args={[5.8, 0.025, 0.05]} />
              <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
            </mesh>
            <mesh position={[0, -0.05, -2.04]}>
              <boxGeometry args={[5.8, 0.025, 0.05]} />
              <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
            </mesh>
          </group>

          {/* 2. GROUND FLOOR FORMAL DINING: POP Perimeter Drop + 11 Suspended Walnut Timber Baffles */}
          <group position={[7.4, 3.62, -5.4]}>
            {[-1.7, 1.7].map((z) => (
              <mesh key={`dpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[5.4, 0.1, 0.65]} />
              </mesh>
            ))}
            {[-2.35, 2.35].map((x) => (
              <mesh key={`dpop-x-${x}`} position={[x, 0, 0]} material={popGypsumMat}>
                <boxGeometry args={[0.65, 0.1, 3.4]} />
              </mesh>
            ))}
            {/* Linear Suspended Timber Baffles over Dining Table */}
            {Array.from({ length: 11 }).map((_, i) => (
              <mesh key={`dbaffle-${i}`} position={[-1.75 + i * 0.35, -0.04, 0]} castShadow material={walnutMat}>
                <boxGeometry args={[0.05, 0.14, 2.85]} />
              </mesh>
            ))}
            <mesh position={[0, -0.05, 1.38]}>
              <boxGeometry args={[4.1, 0.025, 0.04]} />
              <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
            </mesh>
          </group>

          {/* 3. GROUND FLOOR EXECUTIVE STUDY: Recessed POP Border + Transverse Acoustic Baffles */}
          <group position={[7.5, 3.62, -7.8]}>
            {[-1.4, 1.4].map((z) => (
              <mesh key={`spop-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[6.4, 0.09, 0.55]} />
              </mesh>
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <mesh key={`sbaffle-${i}`} position={[-2.4 + i * 0.6, -0.03, 0]} material={walnutMat}>
                <boxGeometry args={[0.05, 0.12, 2.4]} />
              </mesh>
            ))}
          </group>

          {/* 4. GROUND FLOOR GUEST BEDROOM: Stepped Twin-Tier POP False Ceiling + Cove Glow */}
          <group position={[-8.2, 3.62, -5.8]}>
            {[-2.2, 2.2].map((z) => (
              <mesh key={`gpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[5.4, 0.1, 0.65]} />
              </mesh>
            ))}
            {[-2.4, 2.4].map((x) => (
              <mesh key={`gpop-x-${x}`} position={[x, 0, 0]} material={popGypsumMat}>
                <boxGeometry args={[0.65, 0.1, 4.4]} />
              </mesh>
            ))}
            <mesh position={[-1.4, -0.02, 0]} material={walnutMat}>
              <boxGeometry args={[1.6, 0.04, 3.5]} />
            </mesh>
            <mesh position={[0, -0.05, 1.88]}>
              <boxGeometry args={[4.2, 0.025, 0.04]} />
              <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
            </mesh>
          </group>

          {/* 5. DOUBLE-HEIGHT FOYER & LIVING: Crown POP Tray Coffers + Timber Ceiling Baffles at Y = 7.30 */}
          <group position={[0, 7.3, 0.2]}>
            {[-2.4, 2.4].map((z) => (
              <mesh key={`fpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[5.6, 0.12, 0.7]} />
              </mesh>
            ))}
            {[-2.45, 2.45].map((x) => (
              <mesh key={`fpop-x-${x}`} position={[x, 0, 0]} material={popGypsumMat}>
                <boxGeometry args={[0.7, 0.12, 4.8]} />
              </mesh>
            ))}
            {[-2.05, 2.05].map((z) => (
              <mesh key={`fled-${z}`} position={[0, -0.06, z]}>
                <boxGeometry args={[4.2, 0.03, 0.05]} />
                <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
              </mesh>
            ))}
          </group>

          <group position={[7.5, 7.3, 0.8]}>
            {[-2.6, 2.6].map((z) => (
              <mesh key={`lpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[6.8, 0.12, 0.7]} />
              </mesh>
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <mesh key={`lbaffle-${i}`} position={[-2.7 + i * 0.6, -0.04, 0]} material={walnutMat}>
                <boxGeometry args={[0.06, 0.16, 4.5]} />
              </mesh>
            ))}
          </group>

          {/* 6. FIRST FLOOR MASTER SUITE: POP False Ceiling Frame + Walnut Canopy Planks */}
          <group position={[-8.0, 7.3, -2.5]}>
            {[-4.2, 4.2].map((z) => (
              <mesh key={`mpop-z-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[6.8, 0.12, 0.75]} />
              </mesh>
            ))}
            {[-3.0, 3.0].map((x) => (
              <mesh key={`mpop-x-${x}`} position={[x, 0, 0]} material={popGypsumMat}>
                <boxGeometry args={[0.75, 0.12, 8.4]} />
              </mesh>
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <mesh key={`mplank-${i}`} position={[-1.5 + i * 0.6, -0.02, 0]} material={walnutMat}>
                <boxGeometry args={[0.42, 0.04, 6.2]} />
              </mesh>
            ))}
            <mesh position={[0, -0.06, 3.82]}>
              <boxGeometry args={[5.3, 0.03, 0.05]} />
              <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledIntensity} />
            </mesh>
          </group>

          {/* 7. FIRST FLOOR MEZZANINE LOUNGE: POP Coffer + Timber Baffle Canopy */}
          <group position={[7.2, 7.3, -5.5]}>
            {[-1.7, 1.7].map((z) => (
              <mesh key={`mzpop-${z}`} position={[0, 0, z]} material={popGypsumMat}>
                <boxGeometry args={[5.2, 0.1, 0.6]} />
              </mesh>
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <mesh key={`mzbaffle-${i}`} position={[-2.1 + i * 0.6, -0.03, 0]} material={walnutMat}>
                <boxGeometry args={[0.05, 0.12, 2.8]} />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* ================= CANTILEVERED ROOF SLAB & WARM WALNUT SOFFIT (Hidden in Dollhouse Overview) ================= */}
      {!dollhouseMode && (
        <group position={[0, 7.55, -1.8]}>
          <mesh castShadow receiveShadow material={charcoalMat}>
            <boxGeometry args={[25.4, 0.42, 17.8]} />
          </mesh>
          {/* Walnut Underside Overhang */}
          <mesh position={[4.5, -0.22, 6.2]} material={walnutMat}>
            <boxGeometry args={[15.8, 0.04, 4.8]} />
          </mesh>
          {/* Glowing Facade Crown Strip */}
          <mesh position={[4.5, -0.23, 8.4]}>
            <boxGeometry args={[15.4, 0.03, 0.06]} />
            <meshStandardMaterial
              color="#FFDCA8"
              emissive="#FFBA61"
              emissiveIntensity={ledIntensity}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
