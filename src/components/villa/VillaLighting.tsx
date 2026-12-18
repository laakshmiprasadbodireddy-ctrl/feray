"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { WeatherCondition } from "@/lib/weather";

export type LightingMode = "night" | "evening" | "day";

const SKY_VERTEX = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  varying vec3 vWorldPosition;
  void main() {
    float h = normalize(vWorldPosition).y;
    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.05, 0.25, h));
    col = mix(col, uTopColor, smoothstep(0.22, 0.85, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function VillaLighting({
  mode,
  weatherCondition = "clear",
  roomLightsOn = true,
  highQuality = true,
}: {
  mode: LightingMode;
  weatherCondition?: WeatherCondition;
  roomLightsOn?: boolean;
  highQuality?: boolean;
}) {
  const skyUniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color("#0B1120") },
      uMidColor: { value: new THREE.Color("#252942") },
      uHorizonColor: { value: new THREE.Color("#6B5360") },
    }),
    []
  );

  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const foyerLightRef = useRef<THREE.PointLight>(null);
  const livingLightRef = useRef<THREE.PointLight>(null);
  const kitchenLightRef = useRef<THREE.PointLight>(null);
  const masterLightRef = useRef<THREE.PointLight>(null);
  const studyLightRef = useRef<THREE.PointLight>(null);
  const guestLightRef = useRef<THREE.PointLight>(null);

  const targetPalette = useMemo(() => {
    const lightMult = roomLightsOn ? 1 : 0.12;
    const isRain = weatherCondition === "rain";
    const isSnow = weatherCondition === "snow";
    if (mode === "night") {
      return {
        top: new THREE.Color(isRain ? "#0D151E" : isSnow ? "#101B2E" : "#0B1222"),
        mid: new THREE.Color(isRain ? "#212D3B" : isSnow ? "#2B3D57" : "#262D48"),
        horizon: new THREE.Color(isRain ? "#445160" : isSnow ? "#6C7D94" : "#7E6068"),
        dirColor: new THREE.Color(isSnow ? "#CCE0FA" : "#A8C0E6"),
        dirIntensity: isRain ? 0.58 : isSnow ? 0.92 : 0.82,
        ambientIntensity: (roomLightsOn ? 0.45 : 0.25) + (isSnow ? 0.14 : 0),
        interiorIntensity: (isRain ? 21 : 18) * lightMult,
      };
    }
    if (mode === "evening") {
      return {
        top: new THREE.Color(isRain ? "#1E2B38" : isSnow ? "#283B58" : "#223254"),
        mid: new THREE.Color(isRain ? "#455362" : isSnow ? "#647692" : "#63526E"),
        horizon: new THREE.Color(isRain ? "#757A82" : isSnow ? "#BCC7D6" : "#D49876"),
        dirColor: new THREE.Color(isSnow ? "#DCE8F6" : "#FFB980"),
        dirIntensity: isRain ? 0.92 : 1.38,
        ambientIntensity: isSnow ? 0.72 : 0.62,
        interiorIntensity: (isRain ? 17 : 14) * lightMult,
      };
    }
    return {
      top: new THREE.Color(isRain ? "#4B5D6E" : isSnow ? "#94B3D6" : "#7CA6D4"),
      mid: new THREE.Color(isRain ? "#738391" : isSnow ? "#C9DBEE" : "#BCD3EA"),
      horizon: new THREE.Color(isRain ? "#9FAAB3" : isSnow ? "#EDF3FA" : "#F4ECE1"),
      dirColor: new THREE.Color(isRain ? "#CFDCE8" : isSnow ? "#F2F7FF" : "#FFF4E2"),
      dirIntensity: isRain ? 1.25 : 2.35,
      ambientIntensity: isRain ? 0.72 : 0.88,
      interiorIntensity: (isRain ? 9.5 : 4.8) * lightMult,
    };
  }, [mode, weatherCondition, roomLightsOn]);

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 3.2);
    skyUniforms.uTopColor.value.lerp(targetPalette.top, t);
    skyUniforms.uMidColor.value.lerp(targetPalette.mid, t);
    skyUniforms.uHorizonColor.value.lerp(targetPalette.horizon, t);

    if (dirLightRef.current) {
      dirLightRef.current.color.lerp(targetPalette.dirColor, t);
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        targetPalette.dirIntensity,
        t
      );
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        targetPalette.ambientIntensity,
        t
      );
    }

    const innerLights = [
      foyerLightRef.current,
      livingLightRef.current,
      kitchenLightRef.current,
      masterLightRef.current,
      studyLightRef.current,
      guestLightRef.current,
    ];
    for (const l of innerLights) {
      if (l) {
        l.intensity = THREE.MathUtils.lerp(
          l.intensity,
          targetPalette.interiorIntensity,
          t
        );
      }
    }
  });

  const fogColor =
    weatherCondition === "rain"
      ? mode === "day"
        ? "#8897A6"
        : "#242D38"
      : weatherCondition === "snow"
        ? mode === "day"
          ? "#DAE5F0"
          : "#253042"
        : mode === "night"
          ? "#1E2233"
          : mode === "evening"
            ? "#574854"
            : "#EAE4DC";

  return (
    <>
      <fog
        attach="fog"
        args={[
          fogColor,
          weatherCondition === "rain" || weatherCondition === "mist" ? 26 : 36,
          weatherCondition === "rain" || weatherCondition === "mist" ? 78 : 102,
        ]}
      />

      {/* Procedural Architectural HDRI Studio Reflections (V-Ray / Lumion Gloss Speculars) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={mode === "day" ? 2.4 : 1.1}
          color={weatherCondition === "snow" ? "#DCEBFF" : "#FFF2DF"}
          scale={[26, 8, 1]}
          position={[0, 14, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={mode === "night" ? 1.8 : 2.2}
          color="#FFD8A8"
          scale={[24, 4, 1]}
          position={[0, 3, -18]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color={mode === "day" ? "#CFE2F7" : "#8FA9CE"}
          scale={[18, 6, 1]}
          position={[-18, 6, 6]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#FFE3BA"
          scale={8}
          position={[14, 9, 14]}
          target={[0, 1, 0]}
        />
      </Environment>

      <mesh scale={[92, 92, 92]}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          vertexShader={SKY_VERTEX}
          fragmentShader={SKY_FRAGMENT}
          uniforms={skyUniforms}
        />
      </mesh>

      <ambientLight ref={ambientRef} intensity={0.45} color="#EDE5D8" />
      <hemisphereLight
        args={[
          mode === "night" ? "#6F88B8" : mode === "evening" ? "#C59882" : "#E8F0F8",
          mode === "night" ? "#2E241C" : "#B8A996",
          mode === "night" ? 0.45 : 0.72,
        ]}
      />

      <directionalLight
        ref={dirLightRef}
        position={mode === "night" ? [-16, 22, 18] : mode === "evening" ? [-22, 14, 16] : [20, 26, 22]}
        intensity={0.78}
        castShadow={highQuality}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={76}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />

      {/* Warm 2700K Interior Architectural Lighting */}
      <pointLight ref={foyerLightRef} position={[0, 5.6, 1.2]} color="#FFD49A" intensity={18} distance={16} decay={1.8} />
      <pointLight ref={livingLightRef} position={[7.5, 5.2, 0.2]} color="#FFD090" intensity={18} distance={18} decay={1.8} />
      <pointLight ref={kitchenLightRef} position={[-7.2, 3.1, 1.2]} color="#FFE2B8" intensity={15} distance={14} decay={1.8} />
      <pointLight ref={studyLightRef} position={[7.5, 3.1, -8.2]} color="#FFCA88" intensity={15} distance={14} decay={1.8} />
      <pointLight ref={guestLightRef} position={[-7.5, 3.1, -5.8]} color="#FFD194" intensity={14} distance={14} decay={1.8} />
      <pointLight ref={masterLightRef} position={[-7.5, 6.7, -2.5]} color="#FFD39B" intensity={16} distance={16} decay={1.8} />

      <pointLight
        position={[0, 1.6, 8.5]}
        color="#FFCA84"
        intensity={mode === "night" ? 9 : mode === "evening" ? 6 : 1.5}
        distance={16}
        decay={2}
      />
      <pointLight
        position={[7.5, 1.0, 9.2]}
        color="#8EE0E8"
        intensity={mode === "night" ? 6 : 1.5}
        distance={11}
        decay={2}
      />
    </>
  );
}
