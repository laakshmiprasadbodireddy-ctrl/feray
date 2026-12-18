import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientIp, verifyRequestOrigin } from "@/lib/security";

const deletionSchema = z.object({
  referenceCode: z.string().trim().min(5).max(40),
  phoneOrEmail: z.string().trim().min(5).max(120),
});

/**
 * Privacy deletion / anonymization workflow for customer enquiries.
 * Requires both the reference code and matching phone/email.
 */
export async function POST(req: Request) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`privacy:${ip}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const parsed = deletionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid deletion request" }, { status: 400 });
    }

    const { referenceCode, phoneOrEmail } = parsed.data;
    const match = await prisma.enquiry.findFirst({
      where: {
        referenceCode,
        deletedAt: null,
        OR: [
          { phone: phoneOrEmail },
          { email: phoneOrEmail.toLowerCase() },
        ],
      },
    });

    if (!match) {
      return NextResponse.json(
        { error: "No matching active record found" },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.enquiry.update({
        where: { id: match.id },
        data: {
          fullName: "[REDACTED BY PRIVACY REQUEST]",
          phone: "[REDACTED]",
          email: "",
          notes: "[REDACTED]",
          deletedAt: new Date(),
        },
      });

      if (match.customerId) {
        await tx.consentRecord.updateMany({
          where: { customerId: match.customerId, revokedAt: null },
          data: { revokedAt: new Date(), marketingConsent: false },
        });
      }

      await tx.auditLog.create({
        data: {
          userEmail: "privacy-portal",
          action: "CUSTOMER_DATA_REDACTION",
          entityType: "Enquiry",
          entityId: match.id,
          details: `Ref=${referenceCode}`,
        },
      });
    });

    return NextResponse.json({
      redacted: true,
      referenceCode,
      message: "Personal details associated with this reference have been anonymized.",
    });
  } catch (err) {
    console.error("Privacy deletion error:", err);
    return NextResponse.json({ error: "Unable to process privacy request" }, { status: 500 });
  }
}
