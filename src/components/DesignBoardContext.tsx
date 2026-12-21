"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Bookmark, X, Trash2, Sparkles } from "lucide-react";
import {
  initFirebaseAnalytics,
  logFirebaseEvent,
} from "@/lib/firebase-client";

export interface DesignCustomizerState {
  countertop: "calacatta" | "quartz" | "granite";
  cabinetry: "walnut" | "ivory" | "charcoal";
  wallFinish: "travertine" | "plaster" | "walnut";
  floorFinish: "travertine" | "marble" | "oak";
}

export interface SavedDesignBoard {
  boardToken: string;
  rooms: string[];
  hotspots: string[];
  materials: string[];
  collections: string[];
  customizer: DesignCustomizerState;
  notes: string;
}

interface DesignBoardContextValue {
  board: SavedDesignBoard;
  boardOpen: boolean;
  setBoardOpen: (v: boolean) => void;
  toggleRoom: (roomName: string) => void;
  toggleHotspot: (title: string) => void;
  toggleMaterial: (name: string) => void;
  toggleCollection: (name: string) => void;
  updateCustomizer: (patch: Partial<DesignCustomizerState>) => void;
  analyticsConsent: boolean;
  setAnalyticsConsent: (granted: boolean) => void;
  trackEvent: (
    eventName:
      | "experience_started"
      | "room_visited"
      | "floor_changed"
      | "hotspot_opened"
      | "design_saved"
      | "project_viewed"
      | "budget_estimator_used"
      | "enquiry_started"
      | "enquiry_submitted"
      | "consultation_booked",
    roomId?: string,
    metadata?: Record<string, string | number | boolean>
  ) => void;
  totalSavedCount: number;
}

const DEFAULT_CUSTOMIZER: DesignCustomizerState = {
  countertop: "calacatta",
  cabinetry: "charcoal",
  wallFinish: "travertine",
  floorFinish: "travertine",
};

function makeToken() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `ml-${crypto.randomUUID()}`;
  }
  return `ml-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const DesignBoardContext = createContext<DesignBoardContextValue | null>(null);

export function useDesignBoard() {
  const ctx = useContext(DesignBoardContext);
  if (!ctx) {
    throw new Error("useDesignBoard must be used inside DesignBoardProvider");
  }
  return ctx;
}

export function DesignBoardProvider({
  children,
  onRequestProposal,
}: {
  children: React.ReactNode;
  onRequestProposal?: (board: SavedDesignBoard) => void;
}) {
  const [boardOpen, setBoardOpen] = useState(false);
  const [analyticsConsent, setAnalyticsConsentState] = useState(false);
  const [consentBannerDismissed, setConsentBannerDismissed] = useState(true);
  const [board, setBoard] = useState<SavedDesignBoard>({
    boardToken: "",
    rooms: [],
    hotspots: [],
    materials: [],
    collections: [],
    customizer: DEFAULT_CUSTOMIZER,
    notes: "",
  });

  useEffect(() => {
    let token = localStorage.getItem("feray_board_token");
    if (!token || token.length < 8) {
      token = makeToken();
      localStorage.setItem("feray_board_token", token);
    }

    const storedConsent = localStorage.getItem("feray_analytics_consent");
    if (storedConsent === "granted") {
      setAnalyticsConsentState(true);
      setConsentBannerDismissed(true);
      void initFirebaseAnalytics();
    } else if (storedConsent === "essential") {
      setAnalyticsConsentState(false);
      setConsentBannerDismissed(true);
    } else {
      setConsentBannerDismissed(false);
    }

    setBoard((prev) => ({ ...prev, boardToken: token! }));

    try {
      const savedRaw = localStorage.getItem("feray_design_board_v1");
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw);
        if (parsed && typeof parsed === "object") {
          setBoard({
            boardToken: token!,
            rooms: Array.isArray(parsed.rooms) ? parsed.rooms : [],
            hotspots: Array.isArray(parsed.hotspots) ? parsed.hotspots : [],
            materials: Array.isArray(parsed.materials) ? parsed.materials : [],
            collections: Array.isArray(parsed.collections)
              ? parsed.collections
              : [],
            customizer: {
              ...DEFAULT_CUSTOMIZER,
              ...(parsed.customizer || {}),
            },
            notes: typeof parsed.notes === "string" ? parsed.notes : "",
          });
        }
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  const persistBoard = (next: SavedDesignBoard) => {
    setBoard(next);
    try {
      localStorage.setItem("feray_design_board_v1", JSON.stringify(next));
    } catch {
      // Ignore storage quota restrictions
    }
  };

  const trackEvent: DesignBoardContextValue["trackEvent"] = (
    eventName,
    roomId = "",
    metadata = {}
  ) => {
    if (!analyticsConsent) return;
    void logFirebaseEvent(eventName, {
      room_id: roomId,
      ...(Object.fromEntries(
        Object.entries(metadata).map(([k, v]) => [k, String(v)])
      ) as Record<string, string>),
    });
  };

  const setAnalyticsConsent = (granted: boolean) => {
    setAnalyticsConsentState(granted);
    setConsentBannerDismissed(true);
    localStorage.setItem(
      "feray_analytics_consent",
      granted ? "granted" : "essential"
    );
    if (granted) {
      void initFirebaseAnalytics();
    }
  };

  const toggleItem = (
    field: "rooms" | "hotspots" | "materials" | "collections",
    value: string
  ) => {
    const current = board[field];
    const exists = current.includes(value);
    const updated = exists
      ? current.filter((i) => i !== value)
      : [...current, value];
    persistBoard({ ...board, [field]: updated });
    if (!exists) trackEvent("design_saved", value, { category: field });
  };

  const updateCustomizer = (patch: Partial<DesignCustomizerState>) => {
    persistBoard({
      ...board,
      customizer: { ...board.customizer, ...patch },
    });
  };

  const totalSavedCount =
    board.rooms.length +
    board.hotspots.length +
    board.materials.length +
    board.collections.length;

  return (
    <DesignBoardContext.Provider
      value={{
        board,
        boardOpen,
        setBoardOpen,
        toggleRoom: (v) => toggleItem("rooms", v),
        toggleHotspot: (v) => toggleItem("hotspots", v),
        toggleMaterial: (v) => toggleItem("materials", v),
        toggleCollection: (v) => toggleItem("collections", v),
        updateCustomizer,
        analyticsConsent,
        setAnalyticsConsent,
        trackEvent,
        totalSavedCount,
      }}
    >
      {children}

      {/* Floating Design Board Drawer */}
      {boardOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#252522]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="My Feray Interiors Design Board"
        >
          <div className="w-full max-w-md bg-[#F7F4EE] text-[#252522] border-l border-[#D4C6B2] h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-[#D4C6B2] pb-4">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#49382D] flex items-center gap-1.5 font-semibold">
                    <Bookmark className="w-3.5 h-3.5 text-[#B49A78]" />
                    Personal Shortlist
                  </p>
                  <h2 className="font-editorial text-3xl text-[#252522] mt-1">
                    My Feray Interiors Design Board
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBoardOpen(false)}
                  className="p-2 text-[#49382D] hover:text-[#252522]"
                  aria-label="Close design board"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {totalSavedCount === 0 ? (
                <div className="mt-8 bg-[#E7DED0]/60 border border-[#D4C6B2] p-6 text-sm text-[#49382D]">
                  Explore the 3D Villa or Collections and save rooms, furniture,
                  or material palettes to attach them directly to your enquiry.
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  {(
                    [
                      ["Saved Rooms", "rooms", board.rooms],
                      ["Furniture & Architecture", "hotspots", board.hotspots],
                      ["Materials & Finishes", "materials", board.materials],
                      ["Collections", "collections", board.collections],
                    ] as const
                  ).map(
                    ([label, field, list]) =>
                      list.length > 0 && (
                        <div key={field}>
                          <p className="text-[11px] uppercase tracking-[0.16em] text-[#49382D] font-semibold mb-2">
                            {label}
                          </p>
                          <div className="space-y-1.5">
                            {list.map((item) => (
                              <div
                                key={item}
                                className="flex items-center justify-between bg-[#E7DED0]/60 border border-[#D4C6B2] px-3 py-2 text-xs"
                              >
                                <span>{item}</span>
                                <button
                                  type="button"
                                  onClick={() => toggleItem(field, item)}
                                  className="text-[#49382D]/70 hover:text-[#252522]"
                                  aria-label={`Remove ${item}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                  )}
                </div>
              )}

              <div className="mt-6 bg-[#E7DED0]/50 border border-[#D4C6B2] p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#49382D] font-semibold">
                  3D Finish Configuration
                </p>
                <p className="text-xs text-[#252522] mt-1.5">
                  Countertop:{" "}
                  <strong className="capitalize">
                    {board.customizer.countertop}
                  </strong>{" "}
                  · Cabinetry:{" "}
                  <strong className="capitalize">
                    {board.customizer.cabinetry}
                  </strong>
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D4C6B2] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setBoardOpen(false);
                  onRequestProposal?.(board);
                }}
                className="w-full bg-[#49382D] text-[#F7F4EE] py-3.5 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#252522] transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B49A78]" />
                Request My Design Proposal
              </button>
              <p className="text-[11px] text-[#49382D]/75 text-center">
                Saved without personal data until you submit an enquiry.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Consent-Aware Privacy & Analytics Pill */}
      {!consentBannerDismissed && (
        <div className="fixed bottom-4 left-4 z-40 max-w-sm bg-[#252522]/95 text-[#F7F4EE] border border-[#D4C6B2]/30 p-4 shadow-xl text-xs">
          <p className="font-medium text-[#F7F4EE]">
            Privacy & First-Party Experience Analytics
          </p>
          <p className="text-[#D4C6B2] mt-1 leading-relaxed">
            Allow anonymous room and material interest metrics to help improve
            our villa studio, or choose essential storage only.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAnalyticsConsent(true)}
              className="bg-[#49382D] text-[#F7F4EE] px-3 py-1.5 text-[11px] uppercase tracking-wider hover:bg-[#B49A78] hover:text-[#252522] transition-colors"
            >
              Allow Analytics
            </button>
            <button
              type="button"
              onClick={() => setAnalyticsConsent(false)}
              className="border border-[#D4C6B2]/40 text-[#E7DED0] px-3 py-1.5 text-[11px] uppercase tracking-wider hover:border-[#F7F4EE]"
            >
              Essential Only
            </button>
          </div>
        </div>
      )}
    </DesignBoardContext.Provider>
  );
}
