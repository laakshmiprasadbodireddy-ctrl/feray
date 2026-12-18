import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { materialSchema, furnitureSchema } from "@/lib/validation";
import { verifyRequestOrigin } from "@/lib/security";

export async function GET() {
  const [materials, furniture, collections] = await Promise.all([
    prisma.material.findMany({
      where: { active: true },
      orderBy: { category: "asc" },
    }),
    prisma.furniture.findMany({
      where: { active: true },
      include: { primaryMaterial: true },
      orderBy: { category: "asc" },
    }),
    prisma.designCollection.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return NextResponse.json({ materials, furniture, collections });
}

export async function POST(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "catalogue:write")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const kind = body.kind as "material" | "furniture";

    if (kind === "material") {
      const parsed = materialSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }
      const material = await prisma.material.create({ data: parsed.data });
      await prisma.auditLog.create({
        data: {
          userId: session.userId,
          userEmail: session.email,
          action: "CREATE_MATERIAL",
          entityType: "Material",
          entityId: material.id,
          details: `${material.code} - ${material.name}`,
        },
      });
      return NextResponse.json({ material }, { status: 201 });
    }

    if (kind === "furniture") {
      const parsed = furnitureSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }
      const furniture = await prisma.furniture.create({ data: parsed.data });
      await prisma.auditLog.create({
        data: {
          userId: session.userId,
          userEmail: session.email,
          action: "CREATE_FURNITURE",
          entityType: "Furniture",
          entityId: furniture.id,
          details: `${furniture.code} - ${furniture.name}`,
        },
      });
      return NextResponse.json({ furniture }, { status: 201 });
    }

    return NextResponse.json({ error: "Invalid catalogue item kind" }, { status: 400 });
  } catch (err) {
    console.error("Catalogue POST error:", err);
    return NextResponse.json({ error: "Unable to create catalogue item" }, { status: 500 });
  }
}
