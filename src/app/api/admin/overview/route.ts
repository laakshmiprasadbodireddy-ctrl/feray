import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAdminSession, hasPermission } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const canEnquiries = hasPermission(session.role, "enquiries:read");
  const canContent = hasPermission(session.role, "content:read");
  const canCatalogue = hasPermission(session.role, "catalogue:read");
  const canAudit = hasPermission(session.role, "audit:read");
  const canSettings = hasPermission(session.role, "settings:write");

  const [
    enquiryCount,
    newEnquiries,
    consultationCount,
    customerCount,
    projectCount,
    hotspotCount,
    materialCount,
    furnitureCount,
    enquiries,
    consultations,
    customers,
    projects,
    materials,
    furniture,
    hotspots,
    auditLogs,
    analyticsSummary,
    siteSettings,
  ] = await Promise.all([
    canEnquiries ? prisma.enquiry.count({ where: { deletedAt: null } }) : Promise.resolve(0),
    canEnquiries
      ? prisma.enquiry.count({ where: { status: "NEW", deletedAt: null } })
      : Promise.resolve(0),
    canEnquiries
      ? prisma.consultation.count({ where: { deletedAt: null } })
      : Promise.resolve(0),
    canEnquiries
      ? prisma.customer.count({ where: { deletedAt: null } })
      : Promise.resolve(0),
    canContent ? prisma.project.count({ where: { deletedAt: null } }) : Promise.resolve(0),
    canContent ? prisma.villaHotspot.count() : Promise.resolve(0),
    canCatalogue ? prisma.material.count({ where: { active: true } }) : Promise.resolve(0),
    canCatalogue ? prisma.furniture.count({ where: { active: true } }) : Promise.resolve(0),
    canEnquiries
      ? prisma.enquiry.findMany({
          where: { deletedAt: null },
          include: {
            customer: { select: { id: true, name: true, city: true, preferredStyle: true } },
            savedDesign: { select: { boardToken: true, hotspotsJson: true, materialsJson: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 50,
        })
      : Promise.resolve([]),
    canEnquiries
      ? prisma.consultation.findMany({
          where: { deletedAt: null },
          orderBy: { createdAt: "desc" },
          take: 30,
        })
      : Promise.resolve([]),
    canEnquiries
      ? prisma.customer.findMany({
          where: { deletedAt: null },
          include: {
            consents: { orderBy: { grantedAt: "desc" }, take: 1 },
            _count: { select: { enquiries: true, consultations: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 50,
        })
      : Promise.resolve([]),
    canContent
      ? prisma.project.findMany({
          where: { deletedAt: null },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        })
      : Promise.resolve([]),
    canCatalogue
      ? prisma.material.findMany({ orderBy: { category: "asc" } })
      : Promise.resolve([]),
    canCatalogue
      ? prisma.furniture.findMany({
          include: { primaryMaterial: { select: { id: true, name: true, code: true } } },
          orderBy: { category: "asc" },
        })
      : Promise.resolve([]),
    canContent ? prisma.villaHotspot.findMany() : Promise.resolve([]),
    canAudit
      ? prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 30 })
      : Promise.resolve([]),
    canAudit
      ? prisma.analyticsEvent.groupBy({
          by: ["eventName"],
          _count: { eventName: true },
        })
      : Promise.resolve([]),
    canSettings
      ? prisma.siteSetting.findMany({ orderBy: { key: "asc" } })
      : Promise.resolve([]),
  ]);

  return NextResponse.json({
    user: session,
    permissions: {
      enquiries: canEnquiries,
      content: canContent,
      catalogue: canCatalogue,
      audit: canAudit,
      settings: canSettings,
    },
    stats: {
      enquiryCount,
      newEnquiries,
      consultationCount,
      customerCount,
      projectCount,
      hotspotCount,
      materialCount,
      furnitureCount,
    },
    enquiries,
    consultations,
    customers,
    projects,
    materials,
    furniture,
    hotspots,
    auditLogs,
    analyticsSummary,
    siteSettings: Object.fromEntries(siteSettings.map((s) => [s.key, s.value])),
  });
}
