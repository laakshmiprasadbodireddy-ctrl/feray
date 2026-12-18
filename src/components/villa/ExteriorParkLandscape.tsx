"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { VillaTextures } from "./materials";
import type { LightingMode } from "./VillaLighting";
import type { WeatherCondition } from "@/lib/weather";

function LuxuryCarModel({
  position,
  rotationY,
  paintColor,
  isSuv = false,
  isNight,
}: {
  position: [number, number, number];
  rotationY: number;
  paintColor: string;
  isSuv?: boolean;
  isNight: boolean;
}) {
  const bodyPaint = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: paintColor,
        metalness: 0.88,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    [paintColor]
  );

  const cabinGlass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#0C1117",
        metalness: 0.25,
        roughness: 0.04,
        clearcoat: 1.0,
      }),
    []
  );

  const alloyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#D8DCE2",
        metalness: 0.94,
        roughness: 0.15,
      }),
    []
  );

  const tireMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#151618",
        roughness: 0.88,
      }),
    []
  );

  const length = isSuv ? 4.8 : 4.75;
  const width = isSuv ? 1.98 : 1.9;

  // Sculpted aerodynamic side-profile ExtrudeGeometry rotated onto X-axis extrusion centered around Z/X
  const chassisGeom = useMemo(() => {
    const s = new THREE.Shape();
    if (isSuv) {
      s.moveTo(-2.3, 0.28);
      s.lineTo(2.3, 0.28);
      s.quadraticCurveTo(2.42, 0.45, 2.35, 0.78);
      s.quadraticCurveTo(2.1, 0.96, 1.35, 1.02);
      s.lineTo(0.75, 1.56);
      s.quadraticCurveTo(-0.35, 1.62, -1.65, 1.52);
      s.quadraticCurveTo(-2.15, 1.28, -2.35, 0.92);
      s.lineTo(-2.35, 0.42);
      s.closePath();
    } else {
      // Sleek fastback luxury GT silhouette
      s.moveTo(-2.3, 0.24);
      s.lineTo(2.32, 0.24);
      s.quadraticCurveTo(2.44, 0.42, 2.32, 0.66);
      s.quadraticCurveTo(1.92, 0.82, 1.12, 0.88);
      s.lineTo(0.45, 1.34);
      s.quadraticCurveTo(-0.55, 1.38, -1.45, 1.06);
      s.quadraticCurveTo(-2.05, 0.88, -2.32, 0.76);
      s.lineTo(-2.34, 0.36);
      s.closePath();
    }
    const geom = new THREE.ExtrudeGeometry(s, {
      depth: width - 0.14,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.07,
      bevelThickness: 0.07,
    });
    geom.translate(0, 0, -(width - 0.14) / 2);
    geom.rotateY(-Math.PI / 2); // Forward is +Z
    geom.computeVertexNormals();
    return geom;
  }, [isSuv, width]);

  const greenhouseGeom = useMemo(() => {
    const s = new THREE.Shape();
    if (isSuv) {
      s.moveTo(-1.82, 1.02);
      s.lineTo(1.18, 1.02);
      s.lineTo(0.72, 1.49);
      s.lineTo(-1.55, 1.46);
      s.closePath();
    } else {
      s.moveTo(-1.35, 0.89);
      s.lineTo(0.95, 0.89);
      s.lineTo(0.42, 1.28);
      s.lineTo(-0.95, 1.26);
      s.closePath();
    }
    const geom = new THREE.ExtrudeGeometry(s, {
      depth: width - 0.24,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    geom.translate(0, 0, -(width - 0.24) / 2);
    geom.rotateY(-Math.PI / 2);
    geom.computeVertexNormals();
    return geom;
  }, [isSuv, width]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Sculpted Clearcoat Body */}
      <mesh geometry={chassisGeom} castShadow receiveShadow material={bodyPaint} />
      {/* Flush Glazed Greenhouse */}
      <mesh geometry={greenhouseGeom} material={cabinGlass} />

      {/* Satin Chrome Lower Trim & Side Mirrors */}
      {[-width * 0.51, width * 0.51].map((mx, idx) => (
        <mesh
          key={idx}
          position={[mx, isSuv ? 1.04 : 0.9, length * 0.14]}
          material={bodyPaint}
        >
          <boxGeometry args={[0.16, 0.08, 0.18]} />
        </mesh>
      ))}

      {/* Front Chrome Grille & Diffuser Lip */}
      <mesh position={[0, 0.45, length * 0.49]} material={alloyMat}>
        <boxGeometry args={[width * 0.56, 0.2, 0.04]} />
      </mesh>
      <mesh position={[0, 0.25, length * 0.48]}>
        <boxGeometry args={[width * 0.9, 0.05, 0.06]} />
        <meshStandardMaterial color="#1E1F22" metalness={0.6} roughness={0.28} />
      </mesh>

      {/* Matrix LED Headlamps */}
      {[-width * 0.34, width * 0.34].map((hx, idx) => (
        <mesh key={idx} position={[hx, isSuv ? 0.68 : 0.56, length * 0.495]}>
          <boxGeometry args={[0.38, 0.055, 0.04]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#FFF3DC"
            emissiveIntensity={isNight ? 2.8 : 0.65}
          />
        </mesh>
      ))}

      {/* Full-Width Crimson OLED Rear Tail Bar */}
      <mesh position={[0, isSuv ? 0.82 : 0.7, -length * 0.485]}>
        <boxGeometry args={[width * 0.84, 0.05, 0.04]} />
        <meshStandardMaterial
          color="#D92027"
          emissive="#FF2E38"
          emissiveIntensity={isNight ? 2.4 : 0.55}
        />
      </mesh>

      {/* 4 Multi-Spoke Wheels with Tires & Hub Caps */}
      {[
        [-width * 0.47, length * 0.31],
        [width * 0.47, length * 0.31],
        [-width * 0.47, -length * 0.32],
        [width * 0.47, -length * 0.32],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.35, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow material={tireMat}>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 28]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={alloyMat}>
            <cylinderGeometry args={[0.24, 0.24, 0.26, 20]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.27, 12]} />
            <meshStandardMaterial color="#252522" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function OrganicCanopyTree({
  position,
  scale = 1,
  foliageColor,
  isNight,
  isWinter,
}: {
  position: [number, number, number];
  scale?: number;
  foliageColor: string;
  isNight: boolean;
  isWinter: boolean;
}) {
  const leafColor = isWinter ? "#D5E2EC" : foliageColor;
  const secondaryLeaf = isWinter ? "#C2D3E0" : "#243D28";
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Tapered Trunk + Forked Primary Limbs */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.25, 2.7, 12]} />
        <meshStandardMaterial color="#4A382B" roughness={0.92} />
      </mesh>
      <mesh position={[-0.35, 2.45, 0.15]} rotation={[0, 0, 0.38]} castShadow>
        <cylinderGeometry args={[0.06, 0.11, 1.1, 8]} />
        <meshStandardMaterial color="#4A382B" roughness={0.92} />
      </mesh>
      <mesh position={[0.38, 2.5, -0.15]} rotation={[0, 0, -0.35]} castShadow>
        <cylinderGeometry args={[0.06, 0.11, 1.1, 8]} />
        <meshStandardMaterial color="#4A382B" roughness={0.92} />
      </mesh>
      {/* Smooth Organic Overlapping Botanical Leaf Clusters */}
      {[
        [0, 3.45, 0, 1.32, true],
        [-0.85, 2.95, 0.52, 0.96, false],
        [0.88, 3.05, -0.42, 1.02, true],
        [0.32, 3.92, 0.48, 0.94, false],
        [-0.52, 3.68, -0.62, 0.9, true],
        [0.12, 3.15, 0.88, 0.82, false],
      ].map(([cx, cy, cz, r, primary], i) => (
        <mesh key={i} position={[cx as number, cy as number, cz as number]} castShadow receiveShadow>
          <sphereGeometry args={[r as number, 16, 12]} />
          <meshStandardMaterial
            color={primary ? leafColor : secondaryLeaf}
            roughness={isNight ? 0.86 : 0.8}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ExteriorParkLandscape({
  textures,
  mode,
  weatherCondition,
  roomLightsOn = true,
}: {
  textures: VillaTextures;
  mode: LightingMode;
  weatherCondition: WeatherCondition;
  roomLightsOn?: boolean;
}) {
  const fountainJetRef = useRef<THREE.Mesh>(null);
  const isNight = mode === "night" || mode === "evening";
  const isRain = weatherCondition === "rain";
  const isWinter = weatherCondition === "snow";
  const glow = !roomLightsOn ? 0.1 : isNight ? 2.1 : 0.3;

  const stoneMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.travertine,
        bumpMap: textures.travertineBump,
        bumpScale: 0.02,
        roughness: isRain ? 0.18 : 0.65,
        metalness: isRain ? 0.12 : 0.03,
      }),
    [textures.travertine, textures.travertineBump, isRain]
  );

  const basaltMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2E3033",
        roughness: isRain ? 0.16 : 0.62,
        metalness: isRain ? 0.15 : 0.05,
      }),
    [isRain]
  );

  const walnutMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.walnut,
        roughness: isRain ? 0.25 : 0.45,
      }),
    [textures.walnut, isRain]
  );

  useFrame((state) => {
    if (fountainJetRef.current) {
      fountainJetRef.current.scale.y =
        0.92 + Math.sin(state.clock.elapsedTime * 5.2) * 0.12;
    }
  });

  return (
    <group>
      {/* 1. STREET FORECOURT & MOTOR BAY APRON */}
      {/* Exterior Street Apron outside main gate (Z = 15.8..24.5) */}
      <mesh position={[0, 0.015, 20.2]} receiveShadow material={basaltMat}>
        <boxGeometry args={[34.0, 0.04, 8.6]} />
      </mesh>
      {/* Curbed Interior Motor Bay on Left Courtyard (X = -11.5..-4.2, Z = 6.2..14.6) */}
      <mesh position={[-7.8, 0.03, 10.4]} receiveShadow material={basaltMat}>
        <boxGeometry args={[7.4, 0.06, 8.4]} />
      </mesh>
      <mesh position={[-7.8, 0.05, 6.25]} material={stoneMat}>
        <boxGeometry args={[7.6, 0.08, 0.18]} />
      </mesh>

      {/* 2. LUXURY VEHICLES (Exterior Forecourt Sedan + Courtyard Champagne SUV) */}
      <LuxuryCarModel
        position={[-7.2, 0.02, 19.2]}
        rotationY={Math.PI * 0.36}
        paintColor="#17191D"
        isSuv={false}
        isNight={isNight}
      />
      <LuxuryCarModel
        position={[-7.9, 0.04, 10.4]}
        rotationY={Math.PI * 0.06}
        paintColor="#B69F7D"
        isSuv={true}
        isNight={isNight}
      />

      {/* 3. EAST ARCHITECTURAL VILLA PARK & PERGOLA GARDEN (X: 13..22.5, Z: -2..14) */}
      <group position={[16.8, 0, 5.2]}>
        {/* Sculpted Park Travertine Terrace Pad & Stepping Stones */}
        <mesh position={[0, 0.04, 0]} receiveShadow material={stoneMat}>
          <boxGeometry args={[5.8, 0.08, 12.2]} />
        </mesh>

        {/* Stepping-stone trail linking Infinity Pool Deck to Park Pergola */}
        {[-3.4, -2.4, -1.4].map((x, idx) => (
          <mesh key={idx} position={[x, 0.05, 2.2 - idx * 0.4]} receiveShadow material={stoneMat}>
            <boxGeometry args={[0.75, 0.08, 0.95]} />
          </mesh>
        ))}

        {/* Architectural Walnut Pergola Pavilion */}
        <group position={[0.4, 0, -2.4]}>
          {[
            [-1.8, -1.8],
            [1.8, -1.8],
            [-1.8, 1.8],
            [1.8, 1.8],
          ].map(([px, pz], idx) => (
            <mesh key={idx} position={[px, 1.5, pz]} castShadow material={basaltMat}>
              <boxGeometry args={[0.14, 3.0, 0.14]} />
            </mesh>
          ))}
          {/* Pergola Roof Louvers */}
          {Array.from({ length: 11 }).map((_, idx) => (
            <mesh key={idx} position={[0, 3.02, -1.8 + idx * 0.36]} castShadow material={walnutMat}>
              <boxGeometry args={[4.1, 0.12, 0.08]} />
            </mesh>
          ))}
          {/* Warm Recessed Pergola Overhead Strip */}
          <mesh position={[0, 2.94, 0]}>
            <boxGeometry args={[3.4, 0.03, 0.05]} />
            <meshStandardMaterial
              color="#FFE2B3"
              emissive="#FFBA66"
              emissiveIntensity={glow}
            />
          </mesh>
          {/* Sunken Park Timber Bench */}
          <mesh position={[0, 0.45, -1.1]} castShadow material={walnutMat}>
            <boxGeometry args={[2.5, 0.08, 0.65]} />
          </mesh>
          <mesh position={[-1.0, 0.22, -1.1]} material={basaltMat}>
            <boxGeometry args={[0.14, 0.42, 0.55]} />
          </mesh>
          <mesh position={[1.0, 0.22, -1.1]} material={basaltMat}>
            <boxGeometry args={[0.14, 0.42, 0.55]} />
          </mesh>
        </group>

        {/* Tiered Cascading Stone Water Fountain */}
        <group position={[-0.4, 0.08, 2.8]}>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow material={basaltMat}>
            <cylinderGeometry args={[1.45, 1.55, 0.36, 24]} />
          </mesh>
          <mesh position={[0, 0.37, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.32, 24]} />
            <meshStandardMaterial
              color={isNight ? "#1E4B5A" : "#3E8CA1"}
              emissive="#25677A"
              emissiveIntensity={isNight ? 0.55 : 0.15}
              roughness={0.08}
              metalness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow material={stoneMat}>
            <cylinderGeometry args={[0.55, 0.72, 0.65, 18]} />
          </mesh>
          <mesh ref={fountainJetRef} position={[0, 1.05, 0]}>
            <cylinderGeometry args={[0.04, 0.14, 0.55, 12]} />
            <meshStandardMaterial
              color="#DDF4FF"
              emissive="#8FD3F4"
              emissiveIntensity={isNight ? 1.0 : 0.3}
              transparent
              opacity={0.72}
            />
          </mesh>
        </group>

        {/* Sculpted Park Perimeter Hedgerows */}
        <mesh position={[2.5, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.65, 0.85, 11.4]} />
          <meshStandardMaterial
            color={isWinter ? "#CBD8D5" : "#284029"}
            roughness={0.92}
          />
        </mesh>
      </group>

      {/* 4. BOTANICAL GROVE OF ORGANIC CANOPY TREES (Framing Both Wings, Park & Skyline) */}
      <OrganicCanopyTree position={[-15.2, 0, 11.5]} scale={1.15} foliageColor="#2B462F" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[-16.4, 0, 2.2]} scale={1.28} foliageColor="#355237" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[-15.5, 0, -7.2]} scale={1.12} foliageColor="#2A422D" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[-15.8, 0, 20.6]} scale={0.98} foliageColor="#5C4D72" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[14.8, 0, -4.8]} scale={1.22} foliageColor="#2F4A32" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[20.5, 0, 0.5]} scale={1.32} foliageColor="#365738" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[20.8, 0, 10.6]} scale={1.18} foliageColor="#5C4D72" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[14.2, 0, 19.6]} scale={1.08} foliageColor="#2B462F" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[-5.4, 0, -13.6]} scale={1.25} foliageColor="#253B27" isNight={isNight} isWinter={isWinter} />
      <OrganicCanopyTree position={[5.6, 0, -13.8]} scale={1.3} foliageColor="#2D4830" isNight={isNight} isWinter={isWinter} />
    </group>
  );
}
