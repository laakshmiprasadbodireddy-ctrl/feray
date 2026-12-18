import crypto from "node:crypto";

interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now > existing.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSec: 0,
  };
}

export function resetRateLimitsForTests() {
  buckets.clear();
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "127.0.0.1";
}

export function hashIp(ip: string): string {
  const salt = process.env.AUTH_SECRET || "moonlight-ip-salt";
  return crypto.createHmac("sha256", salt).update(ip).digest("hex").slice(0, 24);
}

/**
 * Verifies same-origin for browser state-changing requests to mitigate CSRF.
 */
export function verifyRequestOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser API clients / same-origin fetch without Origin

  const host = req.headers.get("host");
  const configured = process.env.NEXT_PUBLIC_SITE_URL;

  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;
    if (configured && originHost === new URL(configured).host) return true;
  } catch {
    return false;
  }
  return false;
}

export type ValidatedUploadKind = "image/jpeg" | "image/png" | "image/webp" | "model/gltf-binary" | "application/pdf";

export function validateUploadMagicBytes(
  buffer: Buffer
): { valid: true; mime: ValidatedUploadKind; ext: string } | { valid: false; reason: string } {
  if (buffer.length < 12) {
    return { valid: false, reason: "File is empty or too small." };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    if (buffer.length > 5 * 1024 * 1024) return { valid: false, reason: "Image exceeds 5MB limit." };
    return { valid: true, mime: "image/jpeg", ext: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    if (buffer.length > 5 * 1024 * 1024) return { valid: false, reason: "Image exceeds 5MB limit." };
    return { valid: true, mime: "image/png", ext: "png" };
  }

  // WEBP: RIFF .... WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    if (buffer.length > 5 * 1024 * 1024) return { valid: false, reason: "Image exceeds 5MB limit." };
    return { valid: true, mime: "image/webp", ext: "webp" };
  }

  // GLB: "glTF" (0x67 0x6C 0x54 0x46)
  if (buffer.subarray(0, 4).toString("ascii") === "glTF") {
    if (buffer.length > 25 * 1024 * 1024) return { valid: false, reason: "GLB exceeds 25MB limit." };
    return { valid: true, mime: "model/gltf-binary", ext: "glb" };
  }

  // PDF: "%PDF-"
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    if (buffer.length > 10 * 1024 * 1024) return { valid: false, reason: "PDF exceeds 10MB limit." };
    return { valid: true, mime: "application/pdf", ext: "pdf" };
  }

  return { valid: false, reason: "Unsupported or disguised file signature." };
}
