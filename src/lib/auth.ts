import crypto from "node:crypto";
import { cookies } from "next/headers";
import { argon2idAsync } from "@noble/hashes/argon2.js";
import { managedDatabase, prisma } from "@/lib/db";

export type AdminRole = "SUPER_ADMIN" | "CONTENT_MANAGER" | "SALES_TEAM";

export type Permission =
  | "enquiries:read"
  | "enquiries:write"
  | "content:read"
  | "content:write"
  | "catalogue:read"
  | "catalogue:write"
  | "uploads:write"
  | "audit:read"
  | "settings:write"
  | "users:manage";

const ROLE_PERMISSIONS: Record<AdminRole, Permission[]> = {
  SUPER_ADMIN: [
    "enquiries:read",
    "enquiries:write",
    "content:read",
    "content:write",
    "catalogue:read",
    "catalogue:write",
    "uploads:write",
    "audit:read",
    "settings:write",
    "users:manage",
  ],
  CONTENT_MANAGER: [
    "content:read",
    "content:write",
    "catalogue:read",
    "catalogue:write",
    "uploads:write",
  ],
  SALES_TEAM: ["enquiries:read", "enquiries:write", "catalogue:read"],
};

export interface SessionPayload {
  sessionId: string;
  userId: string;
  email: string;
  name: string;
  role: AdminRole;
}

const SESSION_COOKIE = "feray_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

const ARGON_M = 19456; // 19 MiB (OWASP baseline)
const ARGON_T = 2;
const ARGON_P = 1;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16);
  const derived = await argon2idAsync(password, salt, {
    t: ARGON_T,
    m: ARGON_M,
    p: ARGON_P,
    dkLen: 32,
  });
  return `$argon2id$v=19$m=${ARGON_M},t=${ARGON_T},p=${ARGON_P}$${salt.toString(
    "base64"
  )}$${Buffer.from(derived).toString("base64")}`;
}

export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  if (!stored.startsWith("$argon2id$")) return false;
  const parts = stored.split("$");
  // ["", "argon2id", "v=19", "m=...,t=...,p=...", saltB64, hashB64]
  if (parts.length !== 6) return false;

  const params = Object.fromEntries(
    parts[3].split(",").map((kv) => {
      const [k, v] = kv.split("=");
      return [k, Number(v)];
    })
  );
  const salt = Buffer.from(parts[4], "base64");
  const expected = Buffer.from(parts[5], "base64");

  if (!params.m || !params.t || !params.p || expected.length === 0) {
    return false;
  }

  const derived = await argon2idAsync(password, salt, {
    m: params.m,
    t: params.t,
    p: params.p,
    dkLen: expected.length,
  });
  const derivedBuf = Buffer.from(derived);
  if (derivedBuf.length !== expected.length) return false;
  return crypto.timingSafeEqual(derivedBuf, expected);
}

function hashSessionToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

/**
 * Generates an RFC 6238 6-digit TOTP code for optional MFA verification.
 */
export function verifyTotpCode(secretHex: string, code: string): boolean {
  const clean = code.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(clean)) return false;
  const counter = Math.floor(Date.now() / 30000);
  const key = Buffer.from(secretHex, "hex");

  for (const offset of [-1, 0, 1]) {
    const buf = Buffer.alloc(8);
    buf.writeBigUInt64BE(BigInt(counter + offset));
    const hmac = crypto.createHmac("sha1", key).update(buf).digest();
    const pos = hmac[hmac.length - 1] & 0x0f;
    const bin =
      ((hmac[pos] & 0x7f) << 24) |
      ((hmac[pos + 1] & 0xff) << 16) |
      ((hmac[pos + 2] & 0xff) << 8) |
      (hmac[pos + 3] & 0xff);
    const otp = (bin % 1000000).toString().padStart(6, "0");
    if (crypto.timingSafeEqual(Buffer.from(otp), Buffer.from(clean))) {
      return true;
    }
  }
  return false;
}

export async function createServerSession(
  user: { id: string; email: string; name: string; role: AdminRole },
  meta?: { ipAddress?: string; userAgent?: string }
) {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt,
      ipAddress: meta?.ipAddress || "",
      userAgent: (meta?.userAgent || "").slice(0, 240),
    },
  });

  // Always secure in production unless explicit local HTTP override is enabled in .env
  const secureCookie =
    process.env.NODE_ENV === "production" &&
    (managedDatabase !== null || process.env.ALLOW_INSECURE_LOCAL_COOKIES !== "true");

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie,
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function revokeCurrentSession() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE)?.value;
  if (rawToken) {
    await prisma.session.updateMany({
      where: { tokenHash: hashSessionToken(rawToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function revokeAllUserSessions(userId: string) {
  await prisma.session.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE)?.value;
  if (!rawToken) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashSessionToken(rawToken) },
    include: { user: true },
  });

  if (
    !session ||
    session.revokedAt !== null ||
    session.expiresAt.getTime() <= Date.now() ||
    !session.user.isActive ||
    session.user.deletedAt !== null
  ) {
    return null;
  }

  return {
    sessionId: session.id,
    userId: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role as AdminRole,
  };
}

export function hasPermission(role: AdminRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function canAccessModule(
  role: AdminRole,
  module: "enquiries" | "content" | "settings"
): boolean {
  if (module === "enquiries") return hasPermission(role, "enquiries:read");
  if (module === "content") return hasPermission(role, "content:read");
  return hasPermission(role, "settings:write");
}
