"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function CeilingFan({
  position,
  walnutMat,
  champagneMat,
  ledGlow,
}: {
  position: [number, number, number];
  walnutMat: THREE.Material;
  champagneMat: THREE.Material;
  ledGlow: number;
}) {
  const rotorRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (rotorRef.current) {
      rotorRef.current.rotation.y += delta * 1.6;
    }
  });

  return (
    <group position={position}>
      {/* Canopy & Downrod */}
      <mesh position={[0, 0.16, 0]} material={champagneMat}>
        <cylinderGeometry args={[0.09, 0.09, 0.05, 16]} />
      </mesh>
      <mesh position={[0, 0, 0]} material={champagneMat}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 12]} />
      </mesh>
      {/* Motor Housing + Spinning Blades */}
      <group ref={rotorRef} position={[0, -0.14, 0]}>
        <mesh material={champagneMat}>
          <cylinderGeometry args={[0.14, 0.14, 0.1, 20]} />
        </mesh>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, i) => (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh position={[0.42, 0, 0]} rotation={[0.08, 0, 0]} material={walnutMat}>
              <boxGeometry args={[0.68, 0.02, 0.14]} />
            </mesh>
          </group>
        ))}
        {/* Integrated Warm LED Ring */}
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.025, 16]} />
          <meshStandardMaterial
            color="#FFF5E0"
            emissive="#FFD18A"
            emissiveIntensity={ledGlow * 0.7}
          />
        </mesh>
      </group>
    </group>
  );
}

export function Switchboard({
  position,
  rotation = [0, 0, 0],
  onToggleLights,
  plateMat,
  accentMat,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  onToggleLights?: () => void;
  plateMat: THREE.Material;
  accentMat: THREE.Material;
}) {
  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (onToggleLights) {
          e.stopPropagation();
          onToggleLights();
        }
      }}
    >
      {/* Outer Architectural Plate */}
      <mesh material={plateMat}>
        <boxGeometry args={[0.22, 0.11, 0.015]} />
      </mesh>
      {/* Individual Light Rocker Switches */}
      {[-0.07, -0.04, -0.01].map((x) => (
        <mesh key={x} position={[x, 0.015, 0.01]} material={accentMat}>
          <boxGeometry args={[0.018, 0.036, 0.008]} />
        </mesh>
      ))}
      {/* Rotary Fan Regulator / Dimmer */}
      <mesh position={[0.028, 0.015, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={accentMat}>
        <cylinderGeometry args={[0.014, 0.014, 0.012, 12]} />
      </mesh>
      {/* Power Socket + USB Charging Ports */}
      <mesh position={[0.072, -0.01, 0.009]}>
        <boxGeometry args={[0.038, 0.042, 0.006]} />
        <meshStandardMaterial color="#1B1A18" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function ACSlotGrille({
  position,
  rotation = [0, 0, 0],
  length = 1.6,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[length, 0.04, 0.14]} />
        <meshStandardMaterial color="#1D1C1A" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, -0.01, 0]}>
        <boxGeometry args={[length - 0.08, 0.01, 0.04]} />
        <meshStandardMaterial color="#4A4742" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function CurtainsAndSheers({
  position,
  rotation = [0, 0, 0],
  width = 3.6,
  height = 3.1,
  drapeMat,
  trackMat,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  drapeMat: THREE.Material;
  trackMat: THREE.Material;
}) {
  const panelW = Math.min(0.75, width * 0.22);
  const sheerW = width - panelW * 2;
  return (
    <group position={position} rotation={rotation}>
      {/* Concealed Ceiling Track */}
      <mesh position={[0, height / 2 + 0.03, 0]} material={trackMat}>
        <boxGeometry args={[width, 0.04, 0.08]} />
      </mesh>
      {/* Left & Right Pleated Blackout Curtains */}
      {[-width / 2 + panelW / 2, width / 2 - panelW / 2].map((x, idx) => (
        <group key={idx} position={[x, 0, 0.02]}>
          {Array.from({ length: 4 }).map((_, p) => (
            <mesh
              key={p}
              position={[(p - 1.5) * (panelW / 4.2), 0, (p % 2) * 0.025]}
              castShadow
              material={drapeMat}
            >
              <cylinderGeometry args={[0.07, 0.085, height, 10]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Center Translucent Linen Sheer */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[Math.max(0.5, sheerW), height - 0.04, 0.02]} />
        <meshStandardMaterial
          color="#F7F4EE"
          transparent
          opacity={0.42}
          roughness={0.92}
        />
      </mesh>
    </group>
  );
}

export function IndoorPlant({
  position,
  scale = 1,
  potMat,
  isNight = true,
}: {
  position: [number, number, number];
  scale?: number;
  potMat: THREE.Material;
  isNight?: boolean;
}) {
  const leafColor = isNight ? "#2B442E" : "#3E6342";
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Sculpted Ceramic / Travertine Planter */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow material={potMat}>
        <cylinderGeometry args={[0.24, 0.18, 0.48, 16]} />
      </mesh>
      <mesh position={[0, 0.47, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.03, 14]} />
        <meshStandardMaterial color="#2D231C" roughness={0.95} />
      </mesh>
      {/* Stems & Layered Organic Foliage */}
      {[
        [0, 0.95, 0, 0.16, 0.2],
        [-0.12, 0.82, 0.1, 0.22, -0.35],
        [0.14, 0.88, -0.08, -0.25, 0.28],
        [0.05, 1.08, 0.12, 0.1, 0.18],
      ].map(([x, y, z, rx, rz], idx) => (
        <group key={idx} position={[x, y, z]} rotation={[rx, idx * 1.1, rz]}>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.012, 0.018, 0.36, 6]} />
            <meshStandardMaterial color="#4A3B2A" roughness={0.9} />
          </mesh>
          <mesh castShadow>
            <dodecahedronGeometry args={[0.17, 1]} />
            <meshStandardMaterial color={leafColor} roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WallSconce({
  position,
  rotation = [0, 0, 0],
  champagneMat,
  ledGlow,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  champagneMat: THREE.Material;
  ledGlow: number;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={champagneMat}>
        <boxGeometry args={[0.06, 0.26, 0.04]} />
      </mesh>
      <mesh position={[0, 0.06, 0.05]}>
        <cylinderGeometry args={[0.035, 0.035, 0.24, 12]} />
        <meshStandardMaterial
          color="#FFF5E0"
          emissive="#FFD18A"
          emissiveIntensity={ledGlow}
        />
      </mesh>
    </group>
  );
}

/**
 * Money Plant (Epipremnum aureum) — Trailing Pothos with cascading heart leaves
 */
export function MoneyPlant({
  position,
  scale = 1,
  potMat,
  trailing = true,
}: {
  position: [number, number, number];
  scale?: number;
  potMat: THREE.Material;
  trailing?: boolean;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Ribbed ceramic planter & soil */}
      <mesh position={[0, 0.14, 0]} castShadow material={potMat}>
        <cylinderGeometry args={[0.16, 0.12, 0.28, 16]} />
      </mesh>
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.145, 0.145, 0.02, 14]} />
        <meshStandardMaterial color="#382A20" roughness={0.95} />
      </mesh>
      {/* Moss pole core for lush upper crown */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.03, 0.035, 0.2, 8]} />
        <meshStandardMaterial color="#4D3D2B" roughness={0.95} />
      </mesh>
      {/* Rosette crown leaves */}
      {[
        [0, 0.36, 0.04, 0.3, 0, 0.2],
        [-0.08, 0.39, -0.02, -0.2, 0.8, 0.35],
        [0.08, 0.38, -0.03, 0.25, -0.9, -0.3],
        [0.02, 0.44, 0.01, -0.3, 1.8, 0.15],
        [-0.04, 0.42, 0.07, 0.4, -0.4, 0.25],
      ].map(([lx, ly, lz, rx, ry, rz], idx) => (
        <mesh
          key={`crown-${idx}`}
          position={[lx, ly, lz]}
          rotation={[rx, ry, rz]}
          castShadow
        >
          <boxGeometry args={[0.11, 0.012, 0.14]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#3A6E3F" : "#6A9648"}
            roughness={0.55}
          />
        </mesh>
      ))}
      {/* Cascading Money Plant Vines draping downward over planter lip */}
      {trailing &&
        [
          { angle: 0.2, length: 0.46 },
          { angle: 1.7, length: 0.38 },
          { angle: 3.3, length: 0.52 },
          { angle: 4.8, length: 0.42 },
        ].map((vine, vIdx) => (
          <group key={`vine-${vIdx}`} rotation={[0, vine.angle, 0]}>
            {[0.0, 0.11, 0.22, 0.34, 0.44].map((step, sIdx) => {
              if (step > vine.length) return null;
              const yPos = 0.3 - step * 0.85;
              const zPos = 0.15 + Math.sin(step * 4) * 0.035;
              return (
                <group key={sIdx} position={[0, yPos, zPos]}>
                  <mesh rotation={[0.6 + sIdx * 0.12, sIdx % 2 === 0 ? 0.3 : -0.3, 0]}>
                    <boxGeometry args={[0.09, 0.008, 0.11]} />
                    <meshStandardMaterial
                      color={sIdx % 2 === 0 ? "#3F7844" : "#8AB257"}
                      roughness={0.5}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        ))}
    </group>
  );
}

/**
 * Snake Plant (Sansevieria Trifasciata) — Sculptural vertical sword-leaf clusters
 */
export function SnakePlant({
  position,
  scale = 1,
  potMat,
}: {
  position: [number, number, number];
  scale?: number;
  potMat: THREE.Material;
}) {
  const blades: [number, number, number, number, number, number, number][] = [
    // [x, z, height, rotX, rotY, rotZ, isVariegatedEdge]
    [0, 0, 0.78, 0.04, 0.1, -0.05, 0],
    [-0.07, 0.04, 0.68, 0.14, 0.6, 0.12, 1],
    [0.07, -0.04, 0.72, -0.12, -0.5, -0.14, 0],
    [-0.04, -0.08, 0.62, -0.18, 0.25, 0.08, 1],
    [0.08, 0.06, 0.58, 0.16, -0.7, -0.16, 1],
    [-0.1, -0.01, 0.52, 0.06, 0.9, 0.22, 0],
    [0.01, 0.09, 0.48, 0.22, -0.15, 0.04, 1],
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.18, 0]} castShadow material={potMat}>
        <cylinderGeometry args={[0.18, 0.15, 0.36, 18]} />
      </mesh>
      <mesh position={[0, 0.355, 0]}>
        <cylinderGeometry args={[0.165, 0.165, 0.02, 16]} />
        <meshStandardMaterial color="#382B21" roughness={0.95} />
      </mesh>
      {blades.map(([bx, bz, bh, rx, ry, rz, variegated], idx) => (
        <group
          key={idx}
          position={[bx, 0.36 + bh * 0.45, bz]}
          rotation={[rx, ry, rz]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.075, bh, 0.014]} />
            <meshStandardMaterial
              color={variegated ? "#3D6E42" : "#284E2E"}
              roughness={0.55}
            />
          </mesh>
          {variegated === 1 && (
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.086, bh * 0.96, 0.008]} />
              <meshStandardMaterial color="#A8BF5B" roughness={0.6} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Aloe Vera Plant — Radial succulent rosette in stoneware planter
 */
export function AloeVeraPlant({
  position,
  scale = 1,
  potMat,
}: {
  position: [number, number, number];
  scale?: number;
  potMat: THREE.Material;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.1, 0]} castShadow material={potMat}>
        <cylinderGeometry args={[0.17, 0.11, 0.2, 16]} />
      </mesh>
      <mesh position={[0, 0.195, 0]}>
        <cylinderGeometry args={[0.155, 0.155, 0.02, 14]} />
        <meshStandardMaterial color="#4A3B2D" roughness={0.95} />
      </mesh>
      {/* Outer ring of 8 spiky aloe leaves */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = (idx * Math.PI) / 4;
        return (
          <group key={`outer-${idx}`} rotation={[0, angle, 0]}>
            <mesh position={[0, 0.32, 0.09]} rotation={[0.58, 0, 0]} castShadow>
              <coneGeometry args={[0.036, 0.32, 5]} />
              <meshStandardMaterial color="#4E8354" roughness={0.52} />
            </mesh>
          </group>
        );
      })}
      {/* Inner upright crown of 5 aloe leaves */}
      {Array.from({ length: 5 }).map((_, idx) => {
        const angle = (idx * Math.PI * 2) / 5 + 0.3;
        return (
          <group key={`inner-${idx}`} rotation={[0, angle, 0]}>
            <mesh position={[0, 0.34, 0.04]} rotation={[0.24, 0, 0]} castShadow>
              <coneGeometry args={[0.028, 0.28, 5]} />
              <meshStandardMaterial color="#679D68" roughness={0.48} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Architectural Woven Floor Mat / Rug with Perimeter Frame Trim
 */
export function WovenFloorMat({
  position,
  size = [1.5, 0.9],
  baseColor = "#CBBBA3",
  borderColor = "#49382D",
  rotationY = 0,
}: {
  position: [number, number, number];
  size?: [number, number];
  baseColor?: string;
  borderColor?: string;
  rotationY?: number;
}) {
  const [w, d] = size;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.008, 0]} receiveShadow>
        <boxGeometry args={[w, 0.016, d]} />
        <meshStandardMaterial color={borderColor} roughness={0.94} />
      </mesh>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[w - 0.14, 0.018, d - 0.14]} />
        <meshStandardMaterial color={baseColor} roughness={0.96} />
      </mesh>
      {/* Subtle cross-woven accent stripes */}
      {[-0.28, 0.28].map((offset) => (
        <mesh key={offset} position={[offset * (w * 0.5), 0.014, 0]} receiveShadow>
          <boxGeometry args={[0.035, 0.019, d - 0.16]} />
          <meshStandardMaterial color={borderColor} roughness={0.94} />
        </mesh>
      ))}
    </group>
  );
}
