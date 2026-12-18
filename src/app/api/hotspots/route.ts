import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const hotspots = await prisma.villaHotspot.findMany({
    where: { active: true },
    include: {
      furniture: true,
      catalogueMat: true,
    },
  });
  return NextResponse.json({ hotspots });
}
