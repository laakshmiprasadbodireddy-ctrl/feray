"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export interface WalkInputState {
  forward: number;
  strafe: number;
  pulseForward?: number;
  pulseStrafe?: number;
  pulseUntil?: number;
}

export function CameraRig({
  cameraPos,
  target,
  fov,
  transitionKey,
  walkInputRef,
}: {
  cameraPos: [number, number, number];
  target: [number, number, number];
  fov: number;
  transitionKey: number;
  walkInputRef?: React.MutableRefObject<WalkInputState>;
}) {
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...cameraPos));
  const desiredTarget = useRef(new THREE.Vector3(...target));
  const isAnimating = useRef(false);
  const animTimer = useRef(0);
  const keysPressed = useRef<Set<string>>(new Set());

  useEffect(() => {
    desiredPos.current.set(...cameraPos);
    desiredTarget.current.set(...target);
    isAnimating.current = true;
    animTimer.current = 0;

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [cameraPos, target, fov, transitionKey, camera]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const k = e.key.toLowerCase();
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        keysPressed.current.add(k);
        isAnimating.current = false;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key.toLowerCase());
    };
    const onBlur = () => {
      keysPressed.current.clear();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;

    // Collect manual WASD / Arrow / On-screen Walk D-Pad input first so walking cancels glides
    let forward = 0;
    let strafe = 0;
    const keys = keysPressed.current;
    if (keys.has("w") || keys.has("arrowup")) forward += 1;
    if (keys.has("s") || keys.has("arrowdown")) forward -= 1;
    if (keys.has("d") || keys.has("arrowright")) strafe += 1;
    if (keys.has("a") || keys.has("arrowleft")) strafe -= 1;

    if (walkInputRef) {
      const w = walkInputRef.current;
      forward += w.forward;
      strafe += w.strafe;
      if (w.pulseUntil && performance.now() < w.pulseUntil) {
        if (w.forward === 0) forward += w.pulseForward ?? 0;
        if (w.strafe === 0) strafe += w.pulseStrafe ?? 0;
      } else if (w.pulseUntil) {
        w.pulseForward = 0;
        w.pulseStrafe = 0;
        w.pulseUntil = 0;
      }
    }

    if (forward !== 0 || strafe !== 0) {
      isAnimating.current = false;
    }

    // 1. Waypoint smooth glide
    if (isAnimating.current) {
      animTimer.current += delta;
      const speed = Math.min(1, delta * 3.4);

      camera.position.lerp(desiredPos.current, speed);
      controlsRef.current.target.lerp(desiredTarget.current, speed);
      controlsRef.current.update();

      const posDist = camera.position.distanceTo(desiredPos.current);
      const tgtDist = controlsRef.current.target.distanceTo(desiredTarget.current);

      if ((posDist < 0.04 && tgtDist < 0.04) || animTimer.current > 2.4) {
        isAnimating.current = false;
      }
      return;
    }

    // 2. WASD / Arrow / On-screen Walk Pad free-exploration movement
    if (forward !== 0 || strafe !== 0) {
      const moveSpeed = 4.5 * Math.min(delta, 0.05);
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      dir.y = 0;
      if (dir.lengthSq() > 0.0001) dir.normalize();

      const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      const move = new THREE.Vector3()
        .addScaledVector(dir, forward * moveSpeed)
        .addScaledVector(right, strafe * moveSpeed);

      const nextX = THREE.MathUtils.clamp(camera.position.x + move.x, -22.5, 22.5);
      const nextZ = THREE.MathUtils.clamp(camera.position.z + move.z, -15.0, 26.0);
      const clampedDx = nextX - camera.position.x;
      const clampedDz = nextZ - camera.position.z;

      camera.position.x += clampedDx;
      camera.position.z += clampedDz;
      controlsRef.current.target.x += clampedDx;
      controlsRef.current.target.z += clampedDz;
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={1.4}
      maxDistance={32}
      maxPolarAngle={Math.PI / 2 - 0.03}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}
