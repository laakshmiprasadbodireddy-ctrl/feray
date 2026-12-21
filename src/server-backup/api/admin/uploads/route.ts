import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { validateUploadMagicBytes, verifyRequestOrigin } from "@/lib/security";
import { prisma } from "@/lib/db";

/**
 * Stores validated media outside Next.js executable routes (`storage/uploads/`)
 * and serves via controlled asset URL or project media library.
 */
export async function POST(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "uploads:write")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing upload file" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const check = validateUploadMagicBytes(buffer);
    if (!check.valid) {
      return NextResponse.json({ error: check.reason }, { status: 400 });
    }

    const safeName = `${Date.now()}-${crypto.randomUUID()}.${check.ext}`;
    const uploadRoot = path.join(process.cwd(), "storage", "uploads");
    await fs.mkdir(uploadRoot, { recursive: true });
    await fs.writeFile(path.join(uploadRoot, safeName), buffer);

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        userEmail: session.email,
        action: "UPLOAD_MEDIA",
        entityType: "MediaAsset",
        entityId: safeName,
        details: `mime=${check.mime}, bytes=${buffer.length}`,
      },
    });

    return NextResponse.json(
      {
        fileName: safeName,
        mime: check.mime,
        sizeBytes: buffer.length,
        url: `/api/media/${safeName}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
