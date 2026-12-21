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

function toFirestoreFields(
  payload: DirectSheetsPayload,
  submittedAt: string
): Record<string, { stringValue: string } | { booleanValue: boolean }> {
  const cleanStr = (val?: string, maxLen = 500) => ({
    stringValue: (val || "").slice(0, maxLen),
  });

  return {
    referenceCode: cleanStr(payload.referenceCode, 40),
    kind: cleanStr(payload.kind, 30),
    fullName: cleanStr(payload.fullName, 120),
    phone: cleanStr(payload.phone, 40),
    email: cleanStr(payload.email, 160),
    preferredDate: cleanStr(payload.preferredDate, 40),
    preferredSlot: cleanStr(payload.preferredSlot, 60),
    propertyType: cleanStr(payload.propertyType, 100),
    location: cleanStr(payload.location, 160),
    areaSqFt: cleanStr(payload.areaSqFt, 40),
    budgetRange: cleanStr(payload.budgetRange, 80),
    preferredStyle: cleanStr(payload.preferredStyle, 100),
    roomInterest: cleanStr(payload.roomInterest, 160),
    notes: cleanStr(payload.notes, 1500),
    marketingConsent: { booleanValue: Boolean(payload.marketingConsent) },
    source: cleanStr(payload.source || "website", 80),
    designBoardSummary: cleanStr(payload.designBoardSummary, 500),
    submittedAt: cleanStr(submittedAt, 50),
  };
}

/**
 * Saves any website Contact Us booking, Project Enquiry, or Privacy Request
 * directly to Firebase Spark Cloud Firestore (`leads` collection via REST)
 * AND Google Sheets (Apps Script Web App / Google Forms), with zero WhatsApp redirect.
 */
export async function submitLeadDirectToGoogleSheets(
  payload: DirectSheetsPayload
): Promise<DirectSheetsResult> {
  const submittedAt = new Date().toISOString();
  const firebaseProjectId = (
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "feray-307c3"
  ).trim();
  const firestoreEnabled =
    process.env.NEXT_PUBLIC_DISABLE_FIRESTORE_LEADS !== "true" &&
    firebaseProjectId.length > 0;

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

  // 1. Save structured text record directly to Firebase Spark Cloud Firestore (`leads` collection)
  if (firestoreEnabled) {
    try {
      const firestoreRes = await fetch(
        `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
          firebaseProjectId
        )}/databases/(default)/documents/leads?documentId=${encodeURIComponent(
          payload.referenceCode
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: toFirestoreFields(payload, submittedAt),
          }),
        }
      );
      if (firestoreRes.ok) {
        firestoreSaved = true;
      }
    } catch {
      // Firestore database may not be initialized yet or offline; continue to Google Sheets fallback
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
