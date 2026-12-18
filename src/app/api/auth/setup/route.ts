import { NextResponse } from "next/server";
import { z } from "zod";
import { managedDatabase, prisma } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { checkRateLimit, getClientIp, verifyRequestOrigin } from "@/lib/security";

const setupSchema = z.object({
  email: z.string().trim().email(),
  name: z.string().trim().min(2).max(120),
  password: z.string().min(12, "Password must be at least 12 characters").max(128),
});

/**
 * One-time initial Super Admin bootstrap endpoint.
 * Permanently refuses requests once any User exists or if ADMIN_SETUP_TOKEN is not configured.
 */
export async function POST(req: Request) {
  if (managedDatabase || process.env.NETLIFY === "true") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`setup:${ip}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many setup attempts" }, { status: 429 });
  }

  const requiredToken = process.env.ADMIN_SETUP_TOKEN;
  const providedToken = req.headers.get("x-setup-token");
  if (!requiredToken || providedToken !== requiredToken) {
    return NextResponse.json({ error: "Setup forbidden" }, { status: 403 });
  }

  const existingUsers = await prisma.user.count();
  if (existingUsers > 0) {
    return NextResponse.json(
      { error: "Initial administrator already provisioned" },
      { status: 409 }
    );
  }

  try {
    const body = await req.json();
    const parsed = setupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        email: parsed.data.email.toLowerCase(),
        name: parsed.data.name,
        role: "SUPER_ADMIN",
        passwordHash,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        userEmail: user.email,
        action: "BOOTSTRAP_SUPER_ADMIN",
        entityType: "User",
        entityId: user.id,
        ipAddress: ip,
      },
    });

    return NextResponse.json(
      { user: { id: user.id, email: user.email, role: user.role } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Setup error:", err);
    return NextResponse.json({ error: "Setup failed" }, { status: 500 });
  }
}
