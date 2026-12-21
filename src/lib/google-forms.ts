import { prisma } from "@/lib/db";

import {
  normalizeGoogleFormUrl,
  buildGoogleFormParams,
  type GoogleFormEntriesMap,
} from "@/lib/google-forms-helpers";
export {
  normalizeGoogleFormUrl,
  buildGoogleFormParams,
  type GoogleFormEntriesMap,
};

export interface GoogleFormSubmissionResult {
  status: "SENT" | "PENDING_CONFIG" | "SKIPPED_TEST" | "FAILED";
  prefilledUrl?: string;
  error?: string;
}

async function loadGoogleFormConfig(): Promise<{
  rawUrl: string;
  entriesMap: GoogleFormEntriesMap;
}> {
  let rawUrl = process.env.GOOGLE_FORM_URL || process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "";
  let rawEntries = process.env.GOOGLE_FORM_ENTRIES || "";

  try {
    const rows = await prisma.siteSetting.findMany({
      where: { key: { in: ["google_form_url", "google_form_entries"] } },
    });
    for (const row of rows) {
      if (row.key === "google_form_url" && row.value.trim()) {
        rawUrl = row.value.trim();
      }
      if (row.key === "google_form_entries" && row.value.trim()) {
        rawEntries = row.value.trim();
      }
    }
  } catch {
    // Fallback strictly to env vars if DB settings lookup fails
  }

  let entriesMap: GoogleFormEntriesMap = {};
  if (rawEntries) {
    try {
      const parsed = JSON.parse(rawEntries);
      if (parsed && typeof parsed === "object") {
        entriesMap = parsed as GoogleFormEntriesMap;
      }
    } catch {
      entriesMap = {};
    }
  }

  return { rawUrl, entriesMap };
}

export async function buildStudioWhatsappUrl(
  lines: Array<string | null | undefined>
): Promise<string> {
  let digits = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+918618369768"
  ).replace(/[^0-9]/g, "");
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: "whatsapp" },
    });
    if (row?.value) {
      digits = row.value.replace(/[^0-9]/g, "");
    }
  } catch {
    // Fallback strictly to env/default
  }
  const text = lines.filter(Boolean).join("\n");
  return `https://wa.me/${digits || "918618369768"}?text=${encodeURIComponent(text)}`;
}

export async function submitToGoogleForm(
  payload: Record<string, string | undefined>,
  options?: { isTestEnv?: boolean }
): Promise<GoogleFormSubmissionResult> {
  const { rawUrl, entriesMap } = await loadGoogleFormConfig();
  const { actionUrl, viewUrl } = normalizeGoogleFormUrl(rawUrl);

  const params = buildGoogleFormParams(entriesMap, payload);
  const prefilledUrl =
    viewUrl && params.toString()
      ? `${viewUrl}?usp=pp_url&${params.toString()}`
      : viewUrl || undefined;

  if (options?.isTestEnv) {
    return { status: "SKIPPED_TEST", prefilledUrl };
  }

  if (!actionUrl || Array.from(params.keys()).length === 0) {
    return {
      status: "PENDING_CONFIG",
      prefilledUrl,
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(actionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: params.toString(),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok || res.status === 200 || res.status === 302) {
      return { status: "SENT", prefilledUrl };
    }
    return {
      status: "FAILED",
      prefilledUrl,
      error: `Google Form HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      status: "FAILED",
      prefilledUrl,
      error: err instanceof Error ? err.message : "Network timeout",
    };
  }
}
