import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { savedDesignSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp, verifyRequestOrigin } from "@/lib/security";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const boardToken = searchParams.get("token")?.trim();
  if (!boardToken || boardToken.length < 8) {
    return NextResponse.json({ error: "Missing board token" }, { status: 400 });
  }

  const board = await prisma.savedDesign.findUnique({
    where: { boardToken },
  });

  if (!board) {
    return NextResponse.json({
      board: {
        boardToken,
        rooms: [],
        hotspots: [],
        materials: [],
        collections: [],
        customizer: {},
        notes: "",
      },
    });
  }

  return NextResponse.json({
    board: {
      boardToken: board.boardToken,
      rooms: JSON.parse(board.roomsJson),
      hotspots: JSON.parse(board.hotspotsJson),
      materials: JSON.parse(board.materialsJson),
      collections: JSON.parse(board.collectionsJson),
      customizer: JSON.parse(board.customizerJson),
      notes: board.notes,
    },
  });
}

export async function POST(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`board:${ip}`, 30, 5 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = savedDesignSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid design board payload" }, { status: 400 });
    }

    const d = parsed.data;
    const saved = await prisma.savedDesign.upsert({
      where: { boardToken: d.boardToken },
      update: {
        roomsJson: JSON.stringify(d.rooms),
        hotspotsJson: JSON.stringify(d.hotspots),
        materialsJson: JSON.stringify(d.materials),
        collectionsJson: JSON.stringify(d.collections),
        customizerJson: JSON.stringify(d.customizer),
        notes: d.notes,
      },
      create: {
        boardToken: d.boardToken,
        roomsJson: JSON.stringify(d.rooms),
        hotspotsJson: JSON.stringify(d.hotspots),
        materialsJson: JSON.stringify(d.materials),
        collectionsJson: JSON.stringify(d.collections),
        customizerJson: JSON.stringify(d.customizer),
        notes: d.notes,
      },
    });

    return NextResponse.json({ id: saved.id, boardToken: saved.boardToken });
  } catch (err) {
    console.error("Design board error:", err);
    return NextResponse.json({ error: "Unable to save design board" }, { status: 500 });
  }
}
