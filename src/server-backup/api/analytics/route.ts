import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { analyticsEventSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/security";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`analytics:${ip}`, 60, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: true }); // Drop silently on burst
  }

  try {
    const body = await req.json();
    const parsed = analyticsEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid event" }, { status: 400 });
    }

    const d = parsed.data;
    // Respect consent: only persist session-correlated analytics when consent is granted
    if (!d.consentGranted) {
      return NextResponse.json({ recorded: false, reason: "consent_not_granted" });
    }

    await prisma.analyticsEvent.create({
      data: {
        eventName: d.eventName,
        sessionHash: d.sessionHash || hashIp(ip),
        roomId: d.roomId,
        metadataJson: JSON.stringify(d.metadata),
        consentGranted: true,
      },
    });

    return NextResponse.json({ recorded: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
