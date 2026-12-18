import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { provisionInitialAdmin } from "@/lib/admin-bootstrap";
import {
  createServerSession,
  revokeCurrentSession,
  getAdminSession,
  verifyPassword,
  verifyTotpCode,
  type AdminRole,
} from "@/lib/auth";
import { checkRateLimit, getClientIp, verifyRequestOrigin } from "@/lib/security";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}

export async function POST(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Retry in ${rate.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const { email, password, totpCode } = (await req.json()) as {
      email?: string;
      password?: string;
      totpCode?: string;
    };

    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password || password.length > 128) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    const user = existingUser ?? await provisionInitialAdmin(normalizedEmail, password, ip);

    if (!user || !user.isActive || user.deletedAt !== null) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      return NextResponse.json(
        { error: "Account temporarily locked due to repeated failed attempts." },
        { status: 423 }
      );
    }

    const passwordValid = await verifyPassword(password, user.passwordHash);
    if (!passwordValid) {
      const attempts = user.failedLoginAttempts + 1;
      const shouldLock = attempts >= MAX_FAILED_ATTEMPTS;

      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: shouldLock ? 0 : attempts,
          lockedUntil: shouldLock ? new Date(Date.now() + LOCKOUT_MS) : null,
        },
      });

      await prisma.auditLog.create({
        data: {
          userId: user.id,
          userEmail: user.email,
          action: shouldLock ? "LOGIN_LOCKOUT" : "LOGIN_FAILED",
          entityType: "User",
          entityId: user.id,
          ipAddress: ip,
        },
      });

      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    if (user.mfaEnabled && user.mfaSecret) {
      if (!totpCode) {
        return NextResponse.json(
          { error: "MFA verification code required", mfaRequired: true },
          { status: 401 }
        );
      }
      if (!verifyTotpCode(user.mfaSecret, totpCode)) {
        return NextResponse.json(
          { error: "Invalid MFA verification code", mfaRequired: true },
          { status: 401 }
        );
      }
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { failedLoginAttempts: 0, lockedUntil: null },
    });

    await createServerSession(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role as AdminRole,
      },
      {
        ipAddress: ip,
        userAgent: req.headers.get("user-agent") || "",
      }
    );

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        userEmail: user.email,
        action: "ADMIN_LOGIN",
        entityType: "User",
        entityId: user.id,
        ipAddress: ip,
      },
    });

    return NextResponse.json({
      user: {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }
  const session = await getAdminSession();
  await revokeCurrentSession();
  if (session) {
    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        userEmail: session.email,
        action: "ADMIN_LOGOUT",
        entityType: "Session",
        entityId: session.sessionId,
      },
    });
  }
  return NextResponse.json({ ok: true });
}
