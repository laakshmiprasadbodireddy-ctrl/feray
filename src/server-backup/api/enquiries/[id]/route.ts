import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { enquiryUpdateSchema } from "@/lib/validation";
import { getAdminSession, hasPermission } from "@/lib/auth";
import { verifyRequestOrigin } from "@/lib/security";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyRequestOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const session = await getAdminSession();
  if (!session || !hasPermission(session.role, "enquiries:write")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = enquiryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
    }

    const updated = await prisma.enquiry.update({
      where: { id },
      data: parsed.data,
    });

    await prisma.auditLog.create({
      data: {
        userId: session.userId,
        userEmail: session.email,
        action: "UPDATE_ENQUIRY",
        entityType: "Enquiry",
        entityId: id,
        details: JSON.stringify(parsed.data),
      },
    });

    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    console.error("Enquiry PATCH error:", err);
    return NextResponse.json({ error: "Enquiry update failed" }, { status: 500 });
  }
}
