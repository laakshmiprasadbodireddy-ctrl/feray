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
  status: "SENT_TO_SHEETS" | "PENDING_CONFIG" | "FAILED";
  referenceCode: string;
  prefilledFormUrl?: string;
  channelUsed?: "google-sheets-webapp" | "google-forms" | "both";
  error?: string;
}

export function generateClientRefCode(prefix: "CON" | "MLI" | "DEL"): string {
  const yr = new Date().getFullYear().toString().slice(-2);
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${yr}-${rand}`;
}

/**
 * Saves any website lead, consultation booking, or privacy request directly
 * into Google Sheets (via Google Apps Script Web App URL and/or Google Form
 * `formResponse` endpoint) cleanly from static browser hosting without redirecting.
 */
export async function submitLeadDirectToGoogleSheets(
  payload: DirectSheetsPayload
): Promise<DirectSheetsResult> {
  const webhookUrl = (
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL || ""
  ).trim();
  const formUrl = (process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "").trim();
  const rawEntries = (
    process.env.NEXT_PUBLIC_GOOGLE_FORM_ENTRIES || ""
  ).trim();

  let sentSheetsWebhook = false;
  let sentGoogleForm = false;
  let prefilledFormUrl: string | undefined;

  // Store local copy safely in session/local browser history for reference
  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("feray_recent_submissions") || "[]"
      );
      if (Array.isArray(existing)) {
        existing.unshift({
          ...payload,
          submittedAt: new Date().toISOString(),
        });
        window.localStorage.setItem(
          "feray_recent_submissions",
          JSON.stringify(existing.slice(0, 10))
        );
      }
    } catch {
      // Ignore storage quota restrictions
    }
  }

  // 1. Direct Google Sheets Apps Script Web App POST (no-cors opaque send)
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
          submittedAt: new Date().toISOString(),
        }),
      });
      sentSheetsWebhook = true;
    } catch {
      // Handled below if neither channel succeeds
    }
  }

  // 2. Direct Google Forms -> Linked Google Sheet POST (`formResponse`)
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
        sentGoogleForm = true;
      } catch {
        // Ignore if blocked offline
      }
    }
  }

  if (sentSheetsWebhook || sentGoogleForm) {
    return {
      status: "SENT_TO_SHEETS",
      referenceCode: payload.referenceCode,
      prefilledFormUrl,
      channelUsed:
        sentSheetsWebhook && sentGoogleForm
          ? "both"
          : sentSheetsWebhook
            ? "google-sheets-webapp"
            : "google-forms",
    };
  }

  return {
    status: "PENDING_CONFIG",
    referenceCode: payload.referenceCode,
    prefilledFormUrl,
  };
}
