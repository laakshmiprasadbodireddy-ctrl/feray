"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  Sun,
  Moon,
  DoorOpen,
  Shield,
  Maximize2,
  Minimize2,
  Sparkles,
  ArrowRight,
  Layers,
  X,
  Eye,
  EyeOff,
  Compass,
  FastForward,
  Box,
  Bookmark,
  Palette,
  Lightbulb,
  Sunset,
  Map as MapIcon,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  CloudRain,
  Snowflake,
  CloudSun,
} from "lucide-react";
import {
  VILLA_ROOMS,
  DEFAULT_HOTSPOTS,
  ROOM_SUB_VIEWS,
  ROOM_PORTALS,
  TOUR_WAYPOINTS,
  type RoomId,
  type FloorLevel,
  type RoomSubView,
} from "@/lib/villa-data";
import { createVillaTextures } from "./materials";
import { VillaLighting, type LightingMode } from "./VillaLighting";
import { VillaArchitecture } from "./VillaArchitecture";
import { VillaFurniture } from "./VillaFurniture";
import { WeatherEnvironment } from "./WeatherEnvironment";
import { ExteriorParkLandscape } from "./ExteriorParkLandscape";
import { CameraRig, type WalkInputState } from "./CameraRig";
import {
  resolveSeasonAndWeather,
  type WeatherCondition,
  type WeatherResponsePayload,
} from "@/lib/weather";

interface NavigationSnapshot {
  roomId: RoomId;
  subViewId: string | null;
}

const FALLBACK_BACK_ROOM: Partial<Record<RoomId, RoomId>> = {
  foyer: "arrival",
  living: "foyer",
  kitchen: "foyer",
  dining: "foyer",
  study: "dining",
  guest: "foyer",
  garden: "arrival",
  lounge: "foyer",
  master: "lounge",
  terrace: "lounge",
};
import { HotspotMarkers, type HotspotItem } from "./HotspotMarkers";
import { VillaFloorPlanDrawer } from "./VillaFloorPlanDrawer";
import { useEnquiryModal } from "../EnquiryContext";
import { useDesignBoard } from "../DesignBoardContext";

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function VillaScene({
  activeRoom,
  transitionKey,
  lightingMode,
  weatherCondition,
  roomLightsOn,
  gateOpen,
  doorOpen,
  dollhouseMode,
  showHotspots,
  highQuality,
  hotspots,
  selectedHotspot,
  countertopFinish,
  cabinetryFinish,
  floorFinish,
  onToggleGate,
  onToggleDoor,
  onToggleLights,
  onNavigateRoom,
  onSelectHotspot,
  overrideCamera,
  walkInputRef,
}: {
  activeRoom: RoomId;
  transitionKey: number;
  lightingMode: LightingMode;
  weatherCondition: WeatherCondition;
  roomLightsOn: boolean;
  gateOpen: boolean;
  doorOpen: boolean;
  dollhouseMode: boolean;
  showHotspots: boolean;
  highQuality: boolean;
  hotspots: HotspotItem[];
  selectedHotspot: HotspotItem | null;
  countertopFinish: "calacatta" | "quartz" | "granite";
  cabinetryFinish: "walnut" | "ivory" | "charcoal";
  floorFinish: "travertine" | "marble" | "oak";
  onToggleGate: () => void;
  onToggleDoor: () => void;
  onToggleLights: () => void;
  onNavigateRoom: (roomId: RoomId) => void;
  onSelectHotspot: (spot: HotspotItem) => void;
  overrideCamera: {
    pos: [number, number, number];
    target: [number, number, number];
    fov: number;
  } | null;
  walkInputRef: React.MutableRefObject<WalkInputState>;
}) {
  const textures = useMemo(() => createVillaTextures(), []);

  useEffect(() => {
    return () => {
      textures.travertine.dispose();
      textures.travertineBump.dispose();
      textures.marble.dispose();
      textures.walnut.dispose();
      textures.walnutBump.dispose();
      textures.oak.dispose();
      textures.boucle.dispose();
      textures.tileGrid.dispose();
      textures.hallTile.dispose();
      textures.bathTile.dispose();
      textures.linenWeave.dispose();
    };
  }, [textures]);

  const roomConfig =
    VILLA_ROOMS.find((r) => r.id === activeRoom) || VILLA_ROOMS[0];

  const cameraPos: [number, number, number] = dollhouseMode
    ? [18.5, 16.5, 22.0]
    : overrideCamera
      ? overrideCamera.pos
      : roomConfig.cameraPos;

  const target: [number, number, number] = dollhouseMode
    ? [0.0, 2.2, -1.5]
    : overrideCamera
      ? overrideCamera.target
      : roomConfig.target;

  const fov = dollhouseMode
    ? 40
    : overrideCamera
      ? overrideCamera.fov
      : roomConfig.fov;

  return (
    <>
      <VillaLighting
        mode={lightingMode}
        weatherCondition={weatherCondition}
        roomLightsOn={roomLightsOn}
        highQuality={highQuality}
      />
      <CameraRig
        cameraPos={cameraPos}
        target={target}
        fov={fov}
        transitionKey={transitionKey}
        walkInputRef={walkInputRef}
      />
      <VillaArchitecture
        textures={textures}
        mode={lightingMode}
        weatherCondition={weatherCondition}
        gateOpen={gateOpen}
        doorOpen={doorOpen}
        dollhouseMode={dollhouseMode}
        roomLightsOn={roomLightsOn}
        cabinetryFinish={cabinetryFinish}
        floorFinish={floorFinish}
        onToggleGate={onToggleGate}
        onToggleDoor={onToggleDoor}
        onNavigateRoom={onNavigateRoom}
      />
      <ExteriorParkLandscape
        textures={textures}
        mode={lightingMode}
        weatherCondition={weatherCondition}
        roomLightsOn={roomLightsOn}
      />
      <VillaFurniture
        textures={textures}
        hotspots={hotspots}
        mode={lightingMode}
        countertopFinish={countertopFinish}
        cabinetryFinish={cabinetryFinish}
        onToggleLights={onToggleLights}
        onSelectHotspot={onSelectHotspot}
      />
      <WeatherEnvironment condition={weatherCondition} />
      {showHotspots && (
        <HotspotMarkers
          hotspots={hotspots}
          activeRoom={activeRoom}
          dollhouseMode={dollhouseMode}
          selectedSlug={selectedHotspot?.slug ?? null}
          onSelect={onSelectHotspot}
          onNavigateRoom={onNavigateRoom}
        />
      )}
    </>
  );
}

export function VillaExperience({
  initialHotspots,
}: {
  initialHotspots?: HotspotItem[];
}) {
  const { openEnquiry } = useEnquiryModal();
  const {
    board,
    toggleRoom,
    toggleHotspot,
    updateCustomizer,
    trackEvent,
  } = useDesignBoard();
  const containerRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomId>("arrival");
  const [activeFloor, setActiveFloor] = useState<FloorLevel>("exterior");
  const [transitionKey, setTransitionKey] = useState(0);
  const [lightingMode, setLightingMode] = useState<LightingMode>("night");
  const [roomLightsOn, setRoomLightsOn] = useState(true);
  const [gateOpen, setGateOpen] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [dollhouseMode, setDollhouseMode] = useState(false);
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [activeSubViewId, setActiveSubViewId] = useState<string | null>(null);
  const [weatherMode, setWeatherMode] = useState<"auto" | WeatherCondition>("auto");
  const [autoWeather, setAutoWeather] = useState<WeatherResponsePayload | null>(null);
  const [historyStack, setHistoryStack] = useState<NavigationSnapshot[]>([]);
  const [showCustomizer, setShowCustomizer] = useState(false);
  const walkInputRef = useRef<WalkInputState>({ forward: 0, strafe: 0 });
  const [showHotspots, setShowHotspots] = useState(true);
  const [highQuality, setHighQuality] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [heroDismissed, setHeroDismissed] = useState(false);
  const [launchRevealed, setLaunchRevealed] = useState(false);
  const [isSequencing, setIsSequencing] = useState(false);
  const [welcomeBanner, setWelcomeBanner] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(
    null
  );
  const [overrideCamera, setOverrideCamera] = useState<{
    pos: [number, number, number];
    target: [number, number, number];
    fov: number;
  } | null>(null);

  const sequenceTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const hotspots: HotspotItem[] = useMemo(() => {
    if (initialHotspots && initialHotspots.length > 0) return initialHotspots;
    return DEFAULT_HOTSPOTS;
  }, [initialHotspots]);

  useEffect(() => {
    setMounted(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setGateOpen(true);
      setLaunchRevealed(true);
      return;
    }

    // Initial launch sequence: start facing closed dual-leaf gates, then swing left & right gates open
    setOverrideCamera({
      pos: [0.0, 2.25, 21.6],
      target: [0.0, 2.2, 10.0],
      fov: 42,
    });

    const openTimer = setTimeout(() => {
      setGateOpen(true);
      setOverrideCamera({
        pos: [0.0, 2.4, 18.8],
        target: [0.0, 2.8, 0.0],
        fov: 42,
      });
      setTransitionKey((k) => k + 1);
    }, 450);

    const revealTimer = setTimeout(() => {
      setOverrideCamera(null);
      setLaunchRevealed(true);
    }, 1350);

    sequenceTimersRef.current = [openTimer, revealTimer];

    return () => {
      sequenceTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  // Auto-detect location & real-time seasonal weather for 3D exterior layer
  useEffect(() => {
    let active = true;
    const fetchWeather = async (coords?: { lat: number; lon: number }) => {
      const lat = coords?.lat ?? 12.9716;
      const lon = coords?.lon ?? 77.5946;
      const city = coords ? "Live Location" : "Bengaluru";
      const country = "India";
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(
            4
          )}&longitude=${lon.toFixed(4)}&current=temperature_2m,precipitation,weather_code`
        );
        if (res.ok) {
          const om = await res.json();
          const current = om?.current;
          const tempC =
            typeof current?.temperature_2m === "number"
              ? current.temperature_2m
              : null;
          const resolved = resolveSeasonAndWeather({
            latitude: lat,
            longitude: lon,
            wmoCode:
              typeof current?.weather_code === "number"
                ? current.weather_code
                : undefined,
            temperatureC: tempC,
            precipitationMm:
              typeof current?.precipitation === "number"
                ? current.precipitation
                : undefined,
          });
          if (active) {
            setAutoWeather({
              ...resolved,
              city,
              country,
              temperatureC: tempC,
              latitude: lat,
              longitude: lon,
              source: "live-open-meteo",
            });
          }
          return;
        }
      } catch {
        // Fallback to pure local seasonal detection
      }
      if (active) {
        const fallback = resolveSeasonAndWeather({ latitude: lat, longitude: lon });
        setAutoWeather({
          ...fallback,
          city,
          country,
          temperatureC: null,
          latitude: lat,
          longitude: lon,
          source: "seasonal-fallback",
        });
      }
    };

    fetchWeather();

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      try {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            if (active) {
              fetchWeather({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
              });
            }
          },
          () => {
            // Permission denied or unavailable — keep IP / seasonal detection
          },
          { timeout: 3500, maximumAge: 600000 }
        );
      } catch {
        // Ignore geolocation blocks
      }
    }

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const applyTourWaypoint = (idx: number) => {
    const safeIdx = ((idx % TOUR_WAYPOINTS.length) + TOUR_WAYPOINTS.length) % TOUR_WAYPOINTS.length;
    const wp = TOUR_WAYPOINTS[safeIdx];
    const room = VILLA_ROOMS.find((r) => r.id === wp.roomId) || VILLA_ROOMS[0];
    setTourIndex(safeIdx);
    setDollhouseMode(false);
    setHeroDismissed(true);
    setWelcomeBanner(false);
    setSelectedHotspot(null);
    setGateOpen(true);
    setDoorOpen(true);
    setActiveRoom(room.id);
    setActiveFloor(room.floor);

    if (wp.subViewId) {
      const sub = ROOM_SUB_VIEWS.find((s) => s.id === wp.subViewId);
      if (sub) {
        setActiveSubViewId(sub.id);
        setOverrideCamera({ pos: sub.cameraPos, target: sub.target, fov: sub.fov });
        setTransitionKey((k) => k + 1);
        return;
      }
    }
    setActiveSubViewId(null);
    setOverrideCamera(null);
    setTransitionKey((k) => k + 1);
  };

  const applyTourWaypointRef = useRef(applyTourWaypoint);
  applyTourWaypointRef.current = applyTourWaypoint;

  useEffect(() => {
    if (!autoTour) return;
    const id = setInterval(() => {
      setTourIndex((prev) => {
        const nextIdx = (prev + 1) % TOUR_WAYPOINTS.length;
        applyTourWaypointRef.current(nextIdx);
        return nextIdx;
      });
    }, 3400);
    return () => clearInterval(id);
  }, [autoTour]);

  const toggleFullTour = () => {
    clearTimers();
    setIsSequencing(false);
    if (autoTour) {
      setAutoTour(false);
      return;
    }
    const startIdx =
      activeRoom === "arrival"
        ? 0
        : Math.max(
            0,
            TOUR_WAYPOINTS.findIndex((w) => w.roomId === activeRoom)
          );
    applyTourWaypoint(startIdx);
    setAutoTour(true);
  };

  const clearTimers = () => {
    sequenceTimersRef.current.forEach(clearTimeout);
    sequenceTimersRef.current = [];
  };

  const pushHistory = (snapshot: NavigationSnapshot) => {
    setHistoryStack((prev) => {
      const last = prev[prev.length - 1];
      if (
        last &&
        last.roomId === snapshot.roomId &&
        last.subViewId === snapshot.subViewId
      ) {
        return prev;
      }
      return [...prev.slice(-29), snapshot];
    });
  };

  const navigateToRoom = (
    roomId: RoomId,
    options?: { recordHistory?: boolean }
  ) => {
    const recordHistory = options?.recordHistory ?? true;
    clearTimers();
    setIsSequencing(false);
    setOverrideCamera(null);
    setDollhouseMode(false);
    setHeroDismissed(true);
    setWelcomeBanner(false);
    setSelectedHotspot(null);

    const room = VILLA_ROOMS.find((r) => r.id === roomId) || VILLA_ROOMS[0];
    if (recordHistory && (room.id !== activeRoom || activeSubViewId !== null)) {
      pushHistory({ roomId: activeRoom, subViewId: activeSubViewId });
    }

    setActiveSubViewId(null);
    setActiveRoom(room.id);
    setActiveFloor(room.floor);
    if (room.floor !== "exterior") {
      setGateOpen(true);
      setDoorOpen(true);
    }
    setTransitionKey((k) => k + 1);
    trackEvent("room_visited", room.id, { floor: room.floor });
  };

  const navigateToSubView = (
    sub: RoomSubView,
    options?: { recordHistory?: boolean }
  ) => {
    const recordHistory = options?.recordHistory ?? true;
    clearTimers();
    setAutoTour(false);
    setIsSequencing(false);
    setDollhouseMode(false);
    setHeroDismissed(true);
    setWelcomeBanner(false);
    setSelectedHotspot(null);

    const parent = VILLA_ROOMS.find((r) => r.id === sub.roomId) || VILLA_ROOMS[0];
    if (recordHistory && (parent.id !== activeRoom || sub.id !== activeSubViewId)) {
      pushHistory({ roomId: activeRoom, subViewId: activeSubViewId });
    }

    setActiveRoom(parent.id);
    setActiveFloor(parent.floor);
    if (parent.floor !== "exterior") {
      setGateOpen(true);
      setDoorOpen(true);
    }
    setActiveSubViewId(sub.id);
    setOverrideCamera({
      pos: sub.cameraPos,
      target: sub.target,
      fov: sub.fov,
    });
    setTransitionKey((k) => k + 1);
    trackEvent("room_visited", `${parent.id}:${sub.id}`, { floor: parent.floor });
  };

  const fallbackBackId = FALLBACK_BACK_ROOM[activeRoom] ?? null;
  const backSnapshot: NavigationSnapshot | null =
    historyStack.length > 0
      ? historyStack[historyStack.length - 1]
      : fallbackBackId
        ? { roomId: fallbackBackId, subViewId: null }
        : null;
  const backRoomObj = backSnapshot
    ? VILLA_ROOMS.find((r) => r.id === backSnapshot.roomId) || null
    : null;

  const goBack = () => {
    clearTimers();
    setAutoTour(false);
    setWelcomeBanner(false);
    if (historyStack.length > 0) {
      const prevSnap = historyStack[historyStack.length - 1];
      setHistoryStack((prev) => prev.slice(0, -1));
      if (prevSnap.subViewId) {
        const sub = ROOM_SUB_VIEWS.find((s) => s.id === prevSnap.subViewId);
        if (sub) {
          navigateToSubView(sub, { recordHistory: false });
          return;
        }
      }
      navigateToRoom(prevSnap.roomId, { recordHistory: false });
      return;
    }

    if (fallbackBackId) {
      navigateToRoom(fallbackBackId, { recordHistory: false });
    }
  };

  const goBackRef = useRef(goBack);
  goBackRef.current = goBack;

  useEffect(() => {
    const onBackKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "Backspace" || (e.altKey && e.key === "ArrowLeft")) {
        e.preventDefault();
        goBackRef.current();
      }
    };
    window.addEventListener("keydown", onBackKey);
    return () => window.removeEventListener("keydown", onBackKey);
  }, []);

  const stepRoom = (dir: -1 | 1) => {
    setAutoTour(false);
    const idx = VILLA_ROOMS.findIndex((r) => r.id === activeRoom);
    const nextIdx = (idx + dir + VILLA_ROOMS.length) % VILLA_ROOMS.length;
    navigateToRoom(VILLA_ROOMS[nextIdx].id);
  };

  const toggleDollhouse = () => {
    clearTimers();
    setIsSequencing(false);
    setHeroDismissed(true);
    setSelectedHotspot(null);
    setDollhouseMode((prev) => !prev);
    setTransitionKey((k) => k + 1);
  };

  const startArrivalSequence = () => {
    clearTimers();
    setDollhouseMode(false);
    setHeroDismissed(true);
    setIsSequencing(true);
    setGateOpen(true);
    setOverrideCamera({
      pos: [0.0, 2.2, 12.2],
      target: [0.0, 2.6, 2.0],
      fov: 45,
    });
    setTransitionKey((k) => k + 1);
    trackEvent("experience_started", "arrival");

    const t1 = setTimeout(() => setDoorOpen(true), 900);
    const t2 = setTimeout(() => {
      pushHistory({ roomId: "arrival", subViewId: null });
      setOverrideCamera(null);
      setActiveRoom("foyer");
      setActiveFloor("ground");
      setTransitionKey((k) => k + 1);
      setIsSequencing(false);
      setWelcomeBanner(true);
      trackEvent("room_visited", "foyer", { floor: "ground" });
    }, 2400);
    const t3 = setTimeout(() => setWelcomeBanner(false), 8500);

    sequenceTimersRef.current = [t1, t2, t3];
  };

  const skipSequence = () => {
    clearTimers();
    pushHistory({ roomId: "arrival", subViewId: null });
    setOverrideCamera(null);
    setGateOpen(true);
    setDoorOpen(true);
    setIsSequencing(false);
    setActiveRoom("foyer");
    setActiveFloor("ground");
    setTransitionKey((k) => k + 1);
    setWelcomeBanner(true);
  };

  const startWalkHold = (forward: number, strafe: number) => {
    walkInputRef.current.forward = forward;
    walkInputRef.current.strafe = strafe;
    walkInputRef.current.pulseForward = forward;
    walkInputRef.current.pulseStrafe = strafe;
    walkInputRef.current.pulseUntil = performance.now() + 240;
  };

  const stopWalkHold = () => {
    walkInputRef.current.forward = 0;
    walkInputRef.current.strafe = 0;
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  };

  const currentRoom =
    VILLA_ROOMS.find((r) => r.id === activeRoom) || VILLA_ROOMS[0];
  const currentRoomIndex = VILLA_ROOMS.findIndex((r) => r.id === activeRoom);
  const roomSubViews = ROOM_SUB_VIEWS.filter((s) => s.roomId === activeRoom);
  const backPortals = ROOM_PORTALS.filter(
    (p) => p.fromRoom === activeRoom && p.direction === "back"
  );
  const floorRooms = VILLA_ROOMS.filter((r) => r.floor === activeFloor);
  const isRoomSaved = board.rooms.includes(currentRoom.name);

  const monthIdx = new Date().getMonth();
  const fallbackSeasonCondition: WeatherCondition =
    monthIdx === 11 || monthIdx === 0 || monthIdx === 1
      ? "snow"
      : monthIdx >= 5 && monthIdx <= 8
        ? "rain"
        : "clear";

  const activeWeatherCondition: WeatherCondition =
    weatherMode === "auto"
      ? (autoWeather?.condition ?? fallbackSeasonCondition)
      : weatherMode;

  const weatherShortLabel =
    weatherMode === "auto"
      ? autoWeather
        ? `${autoWeather.season} · ${
            activeWeatherCondition === "snow"
              ? "Snow"
              : activeWeatherCondition === "rain"
                ? "Rain"
                : activeWeatherCondition === "mist"
                  ? "Mist"
                  : "Clear"
          }`
        : "Auto"
      : weatherMode === "rain"
        ? "Rainy"
        : weatherMode === "snow"
          ? "Snow"
          : "Clear";

  const currentTourStop = TOUR_WAYPOINTS[tourIndex] || TOUR_WAYPOINTS[0];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen min-h-[680px] bg-[#16171C] overflow-hidden select-none"
    >
      <WebGLErrorBoundary
        fallback={
          <div className="absolute inset-0 bg-[#252522] text-[#F7F4EE] flex flex-col items-center justify-center p-8 text-center">
            <img
              src="/images/villa/exterior-dusk.jpg"
              alt="Feray Interiors Villa twilight exterior"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-lg bg-[#252522]/90 border border-[#D4C6B2]/40 p-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#B49A78]">
                Architectural Fallback Mode
              </p>
              <h2 className="font-editorial text-3xl mt-2">
                Feray Interiors Villa
              </h2>
              <p className="text-sm text-[#D4C6B2] mt-2">
                WebGL hardware acceleration is unavailable in this browser
                session. You can still browse all curated rooms, projects, and
                consultation tools.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 mt-5 bg-[#49382D] text-[#F7F4EE] px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-semibold"
              >
                Explore Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        }
      >
        {mounted && (
          <Canvas
            shadows={highQuality}
            dpr={highQuality ? [1, 2] : [1, 1.25]}
            camera={{ position: [0, 2.25, 21.6], fov: 42, near: 0.1, far: 160 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.06,
            }}
          >
            <VillaScene
              activeRoom={activeRoom}
              transitionKey={transitionKey}
              lightingMode={lightingMode}
              weatherCondition={activeWeatherCondition}
              roomLightsOn={roomLightsOn}
              gateOpen={gateOpen}
              doorOpen={doorOpen}
              dollhouseMode={dollhouseMode}
              showHotspots={showHotspots && heroDismissed}
              highQuality={highQuality}
              hotspots={hotspots}
              selectedHotspot={selectedHotspot}
              countertopFinish={board.customizer.countertop}
              cabinetryFinish={board.customizer.cabinetry}
              floorFinish={board.customizer.floorFinish || "travertine"}
              onToggleGate={() => setGateOpen((v) => !v)}
              onToggleDoor={() => setDoorOpen((v) => !v)}
              onToggleLights={() => setRoomLightsOn((v) => !v)}
              onNavigateRoom={navigateToRoom}
              onSelectHotspot={(spot) => {
                setHeroDismissed(true);
                setSelectedHotspot(spot);
                trackEvent("hotspot_opened", spot.roomId, { slug: spot.slug });
              }}
              overrideCamera={overrideCamera}
              walkInputRef={walkInputRef}
            />
          </Canvas>
        )}
      </WebGLErrorBoundary>

      {/* SCENE 01 — RESTRAINED HERO OVERLAY (Fades in cleanly as Left & Right 3D Gates swing open) */}
      {!heroDismissed && (
        <div
          className={`absolute inset-0 z-20 pointer-events-none flex items-end sm:items-center bg-gradient-to-r from-[#181715]/75 via-[#181715]/20 to-transparent transition-opacity duration-700 ${
            launchRevealed ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="pointer-events-auto max-w-xl mx-4 sm:ml-12 lg:ml-18 mb-24 sm:mb-0 p-6 sm:p-8 bg-[#252522]/75 backdrop-blur-md border border-[#D4C6B2]/25 text-[#F7F4EE]">
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#D4C6B2] font-medium">
              Feray Interiors
            </p>
            <h1 className="font-editorial font-medium mt-2 text-[#F7F4EE]">
              Beyond Interiors. <br />
              <span className="italic text-[#E7DED0]">Into Living.</span>
            </h1>
            <p className="text-sm text-[#D4C6B2] mt-3 max-w-md leading-relaxed">
              Step inside our two-storey architectural villa crafted in honed
              travertine, walnut, and warm illumination—or jump straight to our
              projects and services.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startArrivalSequence}
                className="inline-flex items-center gap-2.5 bg-[#49382D] text-[#F7F4EE] px-6 py-3 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#B49A78] hover:text-[#252522] transition-colors shadow-lg"
              >
                <DoorOpen className="w-4 h-4" />
                Explore the Villa
              </button>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-[#D4C6B2]/45 text-[#F7F4EE] px-5 py-3 text-xs tracking-[0.16em] uppercase hover:border-[#B49A78] transition-colors"
              >
                View Our Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-[10px] text-[#D4C6B2]/70 mt-4">
              Interactive 3D Spatial Concept · Procedural Architectural Proxy
              (Blender GLB Pipeline Ready)
            </p>
          </div>
        </div>
      )}

      {/* SKIP SEQUENCE */}
      {isSequencing && (
        <div className="absolute bottom-24 right-6 z-30">
          <button
            type="button"
            onClick={skipSequence}
            className="inline-flex items-center gap-2 bg-[#252522]/90 text-[#F7F4EE] border border-[#D4C6B2]/50 px-4 py-2 text-xs tracking-[0.16em] uppercase hover:bg-[#49382D] transition-colors"
          >
            <FastForward className="w-3.5 h-3.5" />
            Skip Sequence
          </button>
        </div>
      )}

      {/* FOYER WELCOME TOAST */}
      {welcomeBanner && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-xl bg-[#252522]/90 backdrop-blur-md border border-[#D4C6B2]/40 text-[#F7F4EE] px-6 py-3.5 text-center shadow-2xl">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#B49A78]">
            Welcome to Feray Interiors
          </p>
          <p className="font-editorial text-xl sm:text-2xl italic text-[#E7DED0] mt-1">
            &ldquo;Where every space finds its light.&rdquo;
          </p>
        </div>
      )}

      {/* TOP-LEFT BACKWARD & FOYER QUICK-RETURN PILL (Desktop Wide) */}
      {heroDismissed && !dollhouseMode && backRoomObj && (
        <div className="hidden xl:flex items-center gap-1.5 absolute top-20 left-6 z-30">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 bg-[#252522]/88 backdrop-blur-md border border-[#B49A78]/70 text-[#F7F4EE] px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase font-medium hover:bg-[#49382D] transition-colors shadow-lg"
            title="Move backward to previous space (Backspace or Alt + Left)"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#B49A78]" />
            <span>Back to {backRoomObj.name}</span>
          </button>
          {activeRoom !== "foyer" &&
            activeRoom !== "arrival" &&
            backRoomObj.id !== "foyer" && (
              <button
                type="button"
                onClick={() => navigateToRoom("foyer")}
                className="inline-flex items-center gap-1 bg-[#252522]/80 backdrop-blur-md border border-[#D4C6B2]/35 text-[#E7DED0] px-2.5 py-1.5 text-[10px] tracking-[0.12em] uppercase hover:border-[#B49A78] hover:text-[#F7F4EE] transition-colors"
                title="Return directly to Entrance Foyer"
              >
                <ArrowLeft className="w-3 h-3 text-[#B49A78]" />
                <span>Entrance Foyer</span>
              </button>
            )}
        </div>
      )}

      {/* TOP-RIGHT INTERACTIVE CONTROLS */}
      <div className="absolute top-20 right-4 sm:right-6 z-30 flex flex-col gap-2 items-end">
        <div className="flex flex-wrap justify-end gap-1 bg-[#252522]/85 backdrop-blur-md border border-[#D4C6B2]/30 p-1">
          <button
            type="button"
            onClick={() => setShowFloorPlan(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
              showFloorPlan
                ? "bg-[#49382D] text-[#F7F4EE]"
                : "text-[#E7DED0] hover:text-[#F7F4EE]"
            }`}
            title="Open Interactive 2-Floor Blueprint Map"
          >
            <MapIcon className="w-3.5 h-3.5 text-[#B49A78]" />
            <span>Floor Plan</span>
          </button>

          <button
            type="button"
            onClick={toggleDollhouse}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
              dollhouseMode
                ? "bg-[#49382D] text-[#F7F4EE]"
                : "text-[#E7DED0] hover:text-[#F7F4EE]"
            }`}
            title="Toggle Two-Storey Dollhouse Overview"
          >
            <Box className="w-3.5 h-3.5 text-[#B49A78]" />
            <span>Dollhouse</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCustomizer((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
              showCustomizer
                ? "bg-[#49382D] text-[#F7F4EE]"
                : "text-[#E7DED0] hover:text-[#F7F4EE]"
            }`}
            title="Switch Countertop & Cabinetry Finishes"
          >
            <Palette className="w-3.5 h-3.5 text-[#B49A78]" />
            <span className="hidden sm:inline">Finishes</span>
          </button>

          <button
            type="button"
            onClick={toggleFullTour}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
              autoTour
                ? "bg-[#B49A78] text-[#1D1C19] font-semibold"
                : "text-[#E7DED0] hover:text-[#F7F4EE]"
            }`}
            title="Start automatic guided tour through every room, bathroom, kitchen, car bay & park"
          >
            {autoTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-[#B49A78]" />}
            <span>{autoTour ? "Stop Tour" : "Auto Tour"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setWeatherMode((w) =>
                w === "auto"
                  ? "rain"
                  : w === "rain"
                    ? "snow"
                    : w === "snow"
                      ? "clear"
                      : "auto"
              )
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
              weatherMode !== "auto"
                ? "bg-[#49382D] text-[#F7F4EE]"
                : "text-[#E7DED0] hover:text-[#F7F4EE]"
            }`}
            title={
              autoWeather
                ? `Weather: ${autoWeather.city} (${autoWeather.weatherLabel}${
                    autoWeather.temperatureC !== null
                      ? `, ${autoWeather.temperatureC}°C`
                      : ""
                  }). Click to cycle Auto / Rain / Snow / Clear.`
                : "Cycle Auto Season / Rain / Snow / Clear Weather"
            }
          >
            {activeWeatherCondition === "rain" ? (
              <CloudRain className="w-3.5 h-3.5 text-[#9CC7EC]" />
            ) : activeWeatherCondition === "snow" ? (
              <Snowflake className="w-3.5 h-3.5 text-[#DCEBFF]" />
            ) : (
              <CloudSun className="w-3.5 h-3.5 text-[#B49A78]" />
            )}
            <span className="hidden md:inline">{weatherShortLabel}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setLightingMode((m) =>
                m === "night" ? "evening" : m === "evening" ? "day" : "night"
              )
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase text-[#E7DED0] hover:text-[#F7F4EE] transition-colors"
            title="Cycle Feray Night / Evening / Day Lighting"
          >
            {lightingMode === "night" ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[#B49A78]" />
                <span className="hidden sm:inline">Night</span>
              </>
            ) : lightingMode === "evening" ? (
              <>
                <Sunset className="w-3.5 h-3.5 text-[#B49A78]" />
                <span className="hidden sm:inline">Evening</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#B49A78]" />
                <span className="hidden sm:inline">Day</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setRoomLightsOn((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase ${
              roomLightsOn ? "bg-[#49382D]/80 text-[#F7F4EE]" : "text-[#D4C6B2]"
            }`}
            title="Toggle Interior Room Lights"
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#B49A78]" />
          </button>

          <button
            type="button"
            onClick={() => setGateOpen((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase ${
              gateOpen ? "bg-[#49382D]/80 text-[#F7F4EE]" : "text-[#D4C6B2]"
            }`}
            title="Open / Close Entrance Gate"
          >
            <Shield className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setDoorOpen((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] tracking-[0.12em] uppercase ${
              doorOpen ? "bg-[#49382D]/80 text-[#F7F4EE]" : "text-[#D4C6B2]"
            }`}
            title="Open / Close Pivot Door"
          >
            <DoorOpen className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowHotspots((v) => !v)}
            className="inline-flex items-center px-2 py-1.5 text-[#D4C6B2] hover:text-[#F7F4EE]"
            title="Toggle Object Hotspots"
          >
            {showHotspots ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setHighQuality((v) => !v)}
            className="hidden sm:inline-flex items-center px-2 py-1.5 text-[10px] tracking-[0.12em] uppercase text-[#D4C6B2] hover:text-[#F7F4EE]"
          >
            {highQuality ? "HQ" : "Lite"}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center px-2 py-1.5 text-[#D4C6B2] hover:text-[#F7F4EE]"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Interactive Material Comparison Panel */}
        {showCustomizer && (
          <div className="w-64 bg-[#F7F4EE]/95 backdrop-blur-md text-[#252522] border border-[#D4C6B2] p-4 shadow-xl text-xs space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#49382D]">
                Live Material Switcher
              </span>
              <button
                type="button"
                onClick={() => setShowCustomizer(false)}
                aria-label="Close material switcher"
              >
                <X className="w-3.5 h-3.5 text-[#49382D]" />
              </button>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#49382D]/80 mb-1">
                Kitchen Countertop
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(["calacatta", "quartz", "granite"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateCustomizer({ countertop: c })}
                    className={`py-1.5 text-[10px] uppercase border ${
                      board.customizer.countertop === c
                        ? "bg-[#49382D] text-[#F7F4EE] border-[#49382D]"
                        : "border-[#D4C6B2] text-[#252522]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#49382D]/80 mb-1">
                Cabinetry Finish
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(["walnut", "ivory", "charcoal"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateCustomizer({ cabinetry: c })}
                    className={`py-1.5 text-[10px] uppercase border ${
                      board.customizer.cabinetry === c
                        ? "bg-[#49382D] text-[#F7F4EE] border-[#49382D]"
                        : "border-[#D4C6B2] text-[#252522]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#49382D]/80 mb-1">
                Flooring Material
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(["travertine", "marble", "oak"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => updateCustomizer({ floorFinish: f })}
                    className={`py-1.5 text-[10px] uppercase border ${
                      (board.customizer.floorFinish || "travertine") === f
                        ? "bg-[#49382D] text-[#F7F4EE] border-[#49382D]"
                        : "border-[#D4C6B2] text-[#252522]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            trackEvent("enquiry_started", currentRoom.id);
            openEnquiry({
              roomInterest: `${currentRoom.name} (${currentRoom.floorLabel})`,
              source: `3d-villa-${currentRoom.id}`,
            });
          }}
          className="inline-flex items-center gap-2 bg-[#F7F4EE] text-[#252522] border border-[#D4C6B2] px-4 py-2 text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-[#49382D] hover:text-[#F7F4EE] transition-colors shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B49A78]" />
          Create a Space Like This
        </button>
      </div>

      {/* BOTTOM NAVIGATION: FLOOR SELECTOR + ROOM PILLS + ACTIVE ROOM CARD */}
      {heroDismissed && (
        <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-col lg:flex-row lg:items-end justify-between gap-3 pointer-events-none">
          <div className="pointer-events-auto max-w-md bg-[#252522]/88 backdrop-blur-md border border-[#D4C6B2]/30 text-[#F7F4EE] p-4 sm:p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#B49A78]">
                {dollhouseMode
                  ? "Dollhouse Overview · Click Any Pin"
                  : `${currentRoom.floorLabel} · ${currentRoom.sectionLabel}`}
              </span>
              <span className="text-[10px] text-[#D4C6B2]">
                {currentRoom.dimensions}
              </span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F7F4EE] mt-1">
              {dollhouseMode ? "Two-Storey Villa Plan" : currentRoom.name}
            </h2>
            <p className="text-xs text-[#D4C6B2] mt-1.5 leading-relaxed line-clamp-2">
              {currentRoom.description}
            </p>

            {autoTour && (
              <div className="mt-2 px-2.5 py-1 bg-[#B49A78]/20 border border-[#B49A78]/60 text-[10px] tracking-[0.12em] uppercase text-[#F7F4EE] flex items-center justify-between gap-2">
                <span>
                  Tour {String(tourIndex + 1).padStart(2, "0")}/{TOUR_WAYPOINTS.length} ·{" "}
                  {currentTourStop.label}
                </span>
                <button
                  type="button"
                  onClick={() => applyTourWaypoint((tourIndex + 1) % TOUR_WAYPOINTS.length)}
                  className="text-[#B49A78] hover:text-[#F7F4EE] underline"
                >
                  Skip
                </button>
              </div>
            )}

            {/* Sub-Zone Camera Chips for Inspecting Every Corner of This Room */}
            {roomSubViews.length > 0 && !dollhouseMode && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {roomSubViews.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => navigateToSubView(sub)}
                    className={`px-2 py-1 text-[10px] tracking-[0.1em] uppercase border transition-colors ${
                      activeSubViewId === sub.id
                        ? "bg-[#B49A78] text-[#1D1C19] border-[#B49A78] font-semibold"
                        : "border-[#D4C6B2]/35 text-[#E7DED0] hover:border-[#B49A78]"
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}

            {/* Quick Return Doorways so Moving Backward Works From Any Room Angle */}
            {backPortals.length > 0 && !dollhouseMode && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {backPortals.map((portal) => (
                  <button
                    key={`card-back-${portal.fromRoom}-${portal.toRoom}`}
                    type="button"
                    onClick={() => navigateToRoom(portal.toRoom)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase border border-[#B49A78]/50 bg-[#1B1A17]/80 text-[#E7DED0] hover:bg-[#B49A78] hover:text-[#1D1C19] transition-colors"
                    title={`Move backward to ${portal.label}`}
                  >
                    <ArrowLeft className="w-2.5 h-2.5" />
                    <span>{portal.label}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {backRoomObj && !dollhouseMode && (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#B49A78] bg-[#B49A78]/15 text-[#F7F4EE] hover:bg-[#B49A78] hover:text-[#1D1C19] transition-colors font-medium"
                    title={`Back to ${backRoomObj.name} (Backspace / Alt+Left)`}
                    aria-label="Go back to previous room"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Back</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleRoom(currentRoom.name)}
                  className={`inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border transition-colors ${
                    isRoomSaved
                      ? "bg-[#49382D] border-[#B49A78] text-[#F7F4EE]"
                      : "border-[#D4C6B2]/40 text-[#E7DED0] hover:border-[#B49A78]"
                  }`}
                >
                  <Bookmark className="w-3 h-3" />
                  {isRoomSaved ? "Saved" : "Save Room"}
                </button>
                <button
                  type="button"
                  onClick={() => stepRoom(-1)}
                  className="p-1 border border-[#D4C6B2]/35 text-[#E7DED0] hover:border-[#B49A78]"
                  title="Previous Villa Part"
                  aria-label="Previous Villa Part"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono text-[#D4C6B2] px-1">
                  {String(currentRoomIndex + 1).padStart(2, "0")}/{VILLA_ROOMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepRoom(1)}
                  className="p-1 border border-[#D4C6B2]/35 text-[#E7DED0] hover:border-[#B49A78]"
                  title="Next Villa Part"
                  aria-label="Next Villa Part"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullTour}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-wider border ${
                    autoTour
                      ? "bg-[#B49A78] text-[#1D1C19] border-[#B49A78] font-semibold"
                      : "border-[#D4C6B2]/35 text-[#E7DED0]"
                  }`}
                  title="Auto-tour every room, bathroom, kitchen zone, car bay & park"
                >
                  {autoTour ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>Tour</span>
                </button>
              </div>
              <Link
                href={currentRoom.sectionHref}
                className="inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#B49A78] hover:text-[#F7F4EE]"
              >
                {currentRoom.sectionLabel}
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          <div className="pointer-events-auto flex items-end gap-2 max-w-full">
            {/* Compact Mobile Forward/Backward Step Controls */}
            <div className="flex sm:hidden flex-col items-center gap-1 bg-[#252522]/88 backdrop-blur-md border border-[#D4C6B2]/30 p-1 text-[#E7DED0] shrink-0">
              <button
                type="button"
                onPointerDown={() => startWalkHold(1, 0)}
                onPointerUp={stopWalkHold}
                onPointerLeave={stopWalkHold}
                onPointerCancel={stopWalkHold}
                className="p-1.5 hover:text-[#B49A78]"
                aria-label="Mobile walk forward"
                title="Walk forward"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onPointerDown={() => startWalkHold(-1, 0)}
                onPointerUp={stopWalkHold}
                onPointerLeave={stopWalkHold}
                onPointerCancel={stopWalkHold}
                className="p-1.5 hover:text-[#B49A78]"
                aria-label="Mobile walk backward"
                title="Walk backward"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compact On-Screen Free-Walk D-Pad (also supports WASD / Arrow keys) */}
            <div
              className="hidden sm:flex flex-col items-center gap-1 bg-[#252522]/88 backdrop-blur-md border border-[#D4C6B2]/30 p-1.5 text-[#E7DED0] shrink-0"
              title="Walk freely (or use WASD / Arrow Keys)"
            >
              <button
                type="button"
                onPointerDown={() => startWalkHold(1, 0)}
                onPointerUp={stopWalkHold}
                onPointerLeave={stopWalkHold}
                onPointerCancel={stopWalkHold}
                className="p-1 hover:text-[#B49A78]"
                aria-label="Walk forward"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <div className="flex gap-1">
                <button
                  type="button"
                  onPointerDown={() => startWalkHold(0, -1)}
                  onPointerUp={stopWalkHold}
                  onPointerLeave={stopWalkHold}
                  onPointerCancel={stopWalkHold}
                  className="p-1 hover:text-[#B49A78]"
                  aria-label="Walk left"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[8px] uppercase tracking-wider self-center text-[#B49A78] px-0.5">
                  Walk
                </span>
                <button
                  type="button"
                  onPointerDown={() => startWalkHold(0, 1)}
                  onPointerUp={stopWalkHold}
                  onPointerLeave={stopWalkHold}
                  onPointerCancel={stopWalkHold}
                  className="p-1 hover:text-[#B49A78]"
                  aria-label="Walk right"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onPointerDown={() => startWalkHold(-1, 0)}
                onPointerUp={stopWalkHold}
                onPointerLeave={stopWalkHold}
                onPointerCancel={stopWalkHold}
                className="p-1 hover:text-[#B49A78]"
                aria-label="Walk backward"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-[#252522]/88 backdrop-blur-md border border-[#D4C6B2]/30 p-2.5 flex flex-col gap-2 max-w-full overflow-x-auto">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#B49A78] px-2 flex items-center gap-1 shrink-0">
                <Layers className="w-3 h-3" /> Floor
              </span>
              {(
                [
                  ["exterior", "Exterior"],
                  ["ground", "Ground Floor"],
                  ["first", "First Floor"],
                ] as [FloorLevel, string][]
              ).map(([fl, label]) => (
                <button
                  key={fl}
                  type="button"
                  onClick={() => {
                    setActiveFloor(fl);
                    trackEvent("floor_changed", fl);
                    const firstInFloor = VILLA_ROOMS.find((r) => r.floor === fl);
                    if (firstInFloor) navigateToRoom(firstInFloor.id);
                  }}
                  className={`px-3 py-1 text-[11px] tracking-[0.14em] uppercase transition-colors shrink-0 ${
                    activeFloor === fl
                      ? "bg-[#49382D] text-[#F7F4EE] font-medium"
                      : "text-[#D4C6B2] hover:text-[#F7F4EE]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {floorRooms.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => navigateToRoom(r.id)}
                  className={`px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase border transition-colors shrink-0 ${
                    activeRoom === r.id
                      ? "border-[#B49A78] bg-[#49382D] text-[#F7F4EE]"
                      : "border-[#49382D]/70 text-[#D4C6B2] hover:border-[#B49A78]/60 hover:text-[#F7F4EE]"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE OBJECT DISCOVERY DRAWER */}
      {selectedHotspot && (
        <aside
          className="absolute top-20 left-4 sm:left-6 z-40 w-[calc(100%-2rem)] max-w-sm bg-[#F7F4EE]/95 backdrop-blur-md text-[#252522] border border-[#D4C6B2] shadow-2xl p-6"
          aria-label="Object design specifications"
        >
          <button
            type="button"
            onClick={() => setSelectedHotspot(null)}
            className="absolute right-4 top-4 p-1 text-[#49382D] hover:text-[#252522]"
            aria-label="Close object inspector"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-[10px] tracking-[0.22em] uppercase text-[#49382D] font-semibold">
            {selectedHotspot.category}
          </p>
          <h3 className="font-editorial text-2xl font-medium text-[#252522] mt-1 pr-6">
            {selectedHotspot.title}
          </h3>
          <p className="text-xs text-[#49382D] mt-2 leading-relaxed">
            {selectedHotspot.description}
          </p>

          <dl className="mt-4 space-y-2 text-xs border-t border-[#D4C6B2] pt-3">
            <div className="flex justify-between gap-3">
              <dt className="text-[#49382D]/75 uppercase tracking-wider text-[10px]">
                Style
              </dt>
              <dd className="font-medium text-right">{selectedHotspot.style}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#49382D]/75 uppercase tracking-wider text-[10px]">
                Material
              </dt>
              <dd className="font-medium text-right">
                {selectedHotspot.material}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#49382D]/75 uppercase tracking-wider text-[10px]">
                Finish
              </dt>
              <dd className="font-medium text-right">{selectedHotspot.finish}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#49382D]/75 uppercase tracking-wider text-[10px]">
                Dimensions
              </dt>
              <dd className="font-medium text-right">
                {selectedHotspot.dimensions}
              </dd>
            </div>
            <div className="pt-1">
              <dt className="text-[#49382D]/75 uppercase tracking-wider text-[10px]">
                Bespoke Customization
              </dt>
              <dd className="text-[#252522] mt-0.5">
                {selectedHotspot.customizable}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => toggleHotspot(selectedHotspot.title)}
              className="w-full border border-[#49382D] text-[#49382D] py-2 px-4 text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-[#E7DED0] transition-colors flex items-center justify-center gap-2"
            >
              <Bookmark className="w-3.5 h-3.5" />
              {board.hotspots.includes(selectedHotspot.title)
                ? "Saved on My Design Board"
                : "Save to My Design Board"}
            </button>
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  roomInterest: selectedHotspot.title,
                  source: `hotspot-${selectedHotspot.slug}`,
                  notes: `Interested in custom design similar to: ${selectedHotspot.title} (${selectedHotspot.material}).`,
                })
              }
              className="w-full bg-[#49382D] text-[#F7F4EE] py-2.5 px-4 text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-[#252522] transition-colors flex items-center justify-center gap-2"
            >
              <Compass className="w-3.5 h-3.5 text-[#B49A78]" />
              Request Similar Design
            </button>
          </div>
        </aside>
      )}

      <VillaFloorPlanDrawer
        open={showFloorPlan}
        activeRoom={activeRoom}
        onClose={() => setShowFloorPlan(false)}
        onSelectRoom={navigateToRoom}
        onSelectSubView={navigateToSubView}
      />
    </div>
  );
}
