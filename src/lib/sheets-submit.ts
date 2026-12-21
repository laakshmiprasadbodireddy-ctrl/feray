import { doc, setDoc } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase-client";
import {
  normalizeGoogleFormUrl,
  buildGoogleFormParams,
  type GoogleFormEntriesMap,
} from "@/lib/google-forms-helpers";

export interface DirectSheetsPayload {
  kind: "consultation" | "enquiry" | "privacy_request";
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  preferredDate?: string;
  preferredSlot?: string;
  propertyType?: string;
  location?: string;
  areaSqFt?: string;
  budgetRange?: string;
  preferredStyle?: string;
  roomInterest?: string;
  notes?: string;
  marketingConsent?: boolean;
  source?: string;
  designBoardSummary?: string;
}

export interface DirectSheetsResult {
  status: "SAVED" | "PENDING_CONFIG" | "FAILED";
  firestoreSaved: boolean;
  sheetsSaved: boolean;
  referenceCode: string;
  prefilledFormUrl?: string;
  error?: string;
}

export function generateClientRefCode(prefix: "CON" | "MLI" | "DEL"): string {
  const yr = new Date().getFullYear().toString().slice(-2);
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${yr}-${rand}`;
}

function buildLeadDocument(payload: DirectSheetsPayload, submittedAt: string) {
  const clamp = (val: string | undefined, max: number) => (val || "").slice(0, max);
  return {
    referenceCode: clamp(payload.referenceCode, 40),
    kind: clamp(payload.kind, 30),
    fullName: clamp(payload.fullName.trim() || "Visitor", 120),
    phone: clamp(payload.phone, 40),
    email: clamp(payload.email, 160),
    preferredDate: clamp(payload.preferredDate, 40),
    preferredSlot: clamp(payload.preferredSlot, 60),
    propertyType: clamp(payload.propertyType, 100),
    location: clamp(payload.location, 160),
    areaSqFt: clamp(payload.areaSqFt, 40),
    budgetRange: clamp(payload.budgetRange, 80),
    preferredStyle: clamp(payload.preferredStyle, 100),
    roomInterest: clamp(payload.roomInterest, 160),
    notes: clamp(payload.notes, 1500),
    marketingConsent: Boolean(payload.marketingConsent),
    source: clamp(payload.source || "website", 80),
    designBoardSummary: clamp(payload.designBoardSummary, 500),
    submittedAt: clamp(submittedAt, 50),
  };
}

/**
 * Saves any website Contact Us booking, Project Enquiry, or Privacy Request
 * directly to Firebase Cloud Firestore (`feray-307c3` via modular SDK)
 * AND Google Sheets (Apps Script Web App / Google Forms), with zero WhatsApp redirect.
 */
export async function submitLeadDirectToGoogleSheets(
  payload: DirectSheetsPayload
): Promise<DirectSheetsResult> {
  const submittedAt = new Date().toISOString();
  const firestoreEnabled =
    typeof window !== "undefined" &&
    process.env.NEXT_PUBLIC_DISABLE_FIRESTORE_LEADS !== "true";

  const webhookUrl = (
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL || ""
  ).trim();
  const formUrl = (process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "").trim();
  const rawEntries = (
    process.env.NEXT_PUBLIC_GOOGLE_FORM_ENTRIES || ""
  ).trim();

  let firestoreSaved = false;
  let sheetsSaved = false;
  let prefilledFormUrl: string | undefined;

  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("feray_recent_submissions") || "[]"
      );
      if (Array.isArray(existing)) {
        existing.unshift({ ...payload, submittedAt });
        window.localStorage.setItem(
          "feray_recent_submissions",
          JSON.stringify(existing.slice(0, 10))
        );
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  // 1. Save structured text record directly to Firebase Cloud Firestore via Modular SDK (`leads/{referenceCode}`)
  if (firestoreEnabled) {
    try {
      const db = getFirebaseDb();
      const leadDoc = buildLeadDocument(payload, submittedAt);
      const writePromise = setDoc(doc(db, "leads", payload.referenceCode), leadDoc);
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Firestore write timeout")), 6000)
      );
      await Promise.race([writePromise, timeoutPromise]);
      firestoreSaved = true;
    } catch {
      // Firestore may not be initialized or rules not deployed yet; continue to Google Sheets fallback
    }
  }

  // 2. Direct Google Sheets Apps Script Web App POST (`no-cors`)
  if (webhookUrl && webhookUrl.startsWith("https://")) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          ...payload,
          studioBrand: "Feray Interiors",
          submittedAt,
        }),
      });
      sheetsSaved = true;
    } catch {
      // Continue cleanly
    }
  }

  // 3. Direct Google Forms -> Linked Google Sheet POST (`formResponse`)
  if (formUrl) {
    const { actionUrl, viewUrl } = normalizeGoogleFormUrl(formUrl);
    let entriesMap: GoogleFormEntriesMap = {};
    if (rawEntries) {
      try {
        entriesMap = JSON.parse(rawEntries) as GoogleFormEntriesMap;
      } catch {
        entriesMap = {};
      }
    }
    const params = buildGoogleFormParams(entriesMap, {
      referenceCode: payload.referenceCode,
      fullName: payload.fullName,
      phone: payload.phone,
      email: payload.email,
      preferredDate: payload.preferredDate,
      preferredSlot: payload.preferredSlot,
      propertyType: payload.propertyType,
      location: payload.location,
      budgetRange: payload.budgetRange,
      notes: [
        payload.roomInterest ? `Scope: ${payload.roomInterest}` : "",
        payload.areaSqFt ? `Area: ${payload.areaSqFt} sq.ft.` : "",
        payload.notes || "",
        payload.designBoardSummary || "",
      ]
        .filter(Boolean)
        .join(" | "),
    });

    if (viewUrl) {
      prefilledFormUrl = params.toString()
        ? `${viewUrl}?usp=pp_url&${params.toString()}`
        : viewUrl;
    }

    if (actionUrl && Array.from(params.keys()).length > 0) {
      try {
        await fetch(actionUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          },
          body: params.toString(),
        });
        sheetsSaved = true;
      } catch {
        // Ignore if blocked offline
      }
    }
  }

  return {
    status: firestoreSaved || sheetsSaved ? "SAVED" : "PENDING_CONFIG",
    firestoreSaved,
    sheetsSaved,
    referenceCode: payload.referenceCode,
    prefilledFormUrl,
  };
}
