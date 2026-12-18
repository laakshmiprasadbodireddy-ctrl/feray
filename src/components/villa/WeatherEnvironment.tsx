"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { WeatherCondition } from "@/lib/weather";

function createSoftFlakeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.45, "rgba(240, 247, 255, 0.8)");
  grad.addColorStop(1, "rgba(240, 247, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function WeatherEnvironment({
  condition,
}: {
  condition: WeatherCondition;
}) {
  const rainRef = useRef<THREE.LineSegments>(null);
  const snowRef = useRef<THREE.Points>(null);
  const ripplesRef = useRef<THREE.Group>(null);

  const RAIN_COUNT = 1200;
  const SNOW_COUNT = 850;

  // Rain streaks geometry (each drop = 2 vertices = 6 floats)
  const rainPositions = useMemo(() => {
    const arr = new Float32Array(RAIN_COUNT * 6);
    for (let i = 0; i < RAIN_COUNT; i++) {
      const x = (Math.random() - 0.5) * 48;
      const y = Math.random() * 19;
      const z = -16 + Math.random() * 44;
      const len = 0.55 + Math.random() * 0.35;
      const idx = i * 6;
      arr[idx] = x;
      arr[idx + 1] = y;
      arr[idx + 2] = z;
      arr[idx + 3] = x - 0.08;
      arr[idx + 4] = y - len;
      arr[idx + 5] = z - 0.04;
    }
    return arr;
  }, []);

  // Snowflakes geometry
  const { snowPositions, snowSeeds } = useMemo(() => {
    const pos = new Float32Array(SNOW_COUNT * 3);
    const seeds = new Float32Array(SNOW_COUNT * 2);
    for (let i = 0; i < SNOW_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = Math.random() * 18;
      pos[i * 3 + 2] = -16 + Math.random() * 45;
      seeds[i * 2] = Math.random() * Math.PI * 2;
      seeds[i * 2 + 1] = 0.8 + Math.random() * 1.1;
    }
    return { snowPositions: pos, snowSeeds: seeds };
  }, []);

  const flakeTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createSoftFlakeTexture();
  }, []);

  const rippleCoords = useMemo(
    () => [
      [5.4, 7.6, 0.0],
      [7.8, 9.5, 0.4],
      [9.4, 11.0, 0.8],
      [6.2, 10.6, 1.2],
      [8.6, 7.8, 1.6],
      [0.2, 9.8, 2.0],
      [-1.0, 12.6, 2.4],
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (condition === "rain" && rainRef.current) {
      const attr = rainRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const fallSpeed = 20 * dt;
      const windX = -2.2 * dt;

      for (let i = 0; i < RAIN_COUNT; i++) {
        const idx = i * 6;
        arr[idx] += windX;
        arr[idx + 1] -= fallSpeed;
        arr[idx + 3] += windX;
        arr[idx + 4] -= fallSpeed;
        if (arr[idx + 1] < 0) {
          const resetY = 17 + Math.random() * 2;
          const resetX = (Math.random() - 0.5) * 48;
          const resetZ = -16 + Math.random() * 44;
          const len = 0.65;
          arr[idx] = resetX;
          arr[idx + 1] = resetY;
          arr[idx + 2] = resetZ;
          arr[idx + 3] = resetX - 0.08;
          arr[idx + 4] = resetY - len;
          arr[idx + 5] = resetZ - 0.04;
        }
      }
      attr.needsUpdate = true;

      if (ripplesRef.current) {
        ripplesRef.current.children.forEach((child, idx) => {
          const phase = (state.clock.elapsedTime * 1.45 + idx * 0.37) % 1;
          const scale = 0.25 + phase * 1.25;
          child.scale.set(scale, scale, 1);
          const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
          if (mat) mat.opacity = (1 - phase) * 0.45;
        });
      }
    }

    if (condition === "snow" && snowRef.current) {
      const attr = snowRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const elapsed = state.clock.elapsedTime;

      for (let i = 0; i < SNOW_COUNT; i++) {
        const idx = i * 3;
        const phase = snowSeeds[i * 2];
        const speedMult = snowSeeds[i * 2 + 1];
        arr[idx + 1] -= 1.35 * speedMult * dt;
        arr[idx] += Math.sin(elapsed * 0.9 + phase) * 0.55 * dt;
        arr[idx + 2] += Math.cos(elapsed * 0.7 + phase) * 0.35 * dt;

        if (arr[idx + 1] < 0.05) {
          arr[idx + 1] = 17.5 + Math.random() * 1.5;
          arr[idx] = (Math.random() - 0.5) * 50;
          arr[idx + 2] = -16 + Math.random() * 45;
        }
      }
      attr.needsUpdate = true;
    }
  });

  if (condition === "rain") {
    return (
      <group>
        <lineSegments ref={rainRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[rainPositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#B8D4EA"
            transparent
            opacity={0.48}
            depthWrite={false}
          />
        </lineSegments>

        {/* Pool & Courtyard Rain Splash Ripples */}
        <group ref={ripplesRef}>
          {rippleCoords.map(([x, z], i) => (
            <mesh
              key={i}
              position={[x, z > 6 && x > 3 ? 0.27 : 0.09, z]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[0.14, 0.17, 20]} />
              <meshBasicMaterial
                color="#D5EAF7"
                transparent
                opacity={0.35}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  if (condition === "snow") {
    return (
      <group>
        <points ref={snowRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[snowPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            map={flakeTex ?? undefined}
            color="#F5F9FF"
            size={0.22}
            sizeAttenuation
            transparent
            opacity={0.88}
            depthWrite={false}
            alphaTest={0.02}
          />
        </points>
        {/* Subtle Winter Frost Ground Veil */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 4]} receiveShadow>
          <planeGeometry args={[86, 86]} />
          <meshStandardMaterial
            color="#E8F0F8"
            transparent
            opacity={0.24}
            roughness={0.85}
            depthWrite={false}
          />
        </mesh>
      </group>
    );
  }

  return null;
}
