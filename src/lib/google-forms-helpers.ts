export interface GoogleFormEntriesMap {
  referenceCode?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
  preferredSlot?: string;
  propertyType?: string;
  location?: string;
  budgetRange?: string;
  notes?: string;
}

/**
 * Converts a Google Form viewform/edit link into its direct POST `formResponse` endpoint.
 */
export function normalizeGoogleFormUrl(rawUrl: string): {
  actionUrl: string | null;
  viewUrl: string | null;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { actionUrl: null, viewUrl: null };
  try {
    const parsed = new URL(trimmed);
    if (
      !parsed.hostname.endsWith("docs.google.com") &&
      !parsed.hostname.endsWith("forms.gle")
    ) {
      return { actionUrl: null, viewUrl: null };
    }
    if (parsed.hostname === "forms.gle") {
      return { actionUrl: null, viewUrl: trimmed };
    }
    const base = `${parsed.origin}${parsed.pathname}`.replace(
      /\/(viewform|edit|formResponse)$/,
      ""
    );
    return {
      actionUrl: `${base}/formResponse`,
      viewUrl: `${base}/viewform`,
    };
  } catch {
    return { actionUrl: null, viewUrl: null };
  }
}

function sanitizeEntryKey(key?: string): string | null {
  if (!key) return null;
  const trimmed = key.trim();
  if (/^entry\.\d+$/.test(trimmed)) return trimmed;
  if (/^\d+$/.test(trimmed)) return `entry.${trimmed}`;
  return null;
}

export function buildGoogleFormParams(
  entriesMap: GoogleFormEntriesMap,
  payload: Record<string, string | undefined>
): URLSearchParams {
  const params = new URLSearchParams();
  (Object.keys(entriesMap) as Array<keyof GoogleFormEntriesMap>).forEach(
    (field) => {
      const entryKey = sanitizeEntryKey(entriesMap[field]);
      const val = payload[field];
      if (entryKey && val) {
        params.append(entryKey, val);
      }
    }
  );
  return params;
}
