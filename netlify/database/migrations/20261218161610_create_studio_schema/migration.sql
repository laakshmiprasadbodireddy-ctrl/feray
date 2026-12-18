CREATE TABLE "AnalyticsEvent" (
	"id" text PRIMARY KEY,
	"eventName" text NOT NULL,
	"sessionHash" text DEFAULT '' NOT NULL,
	"roomId" text DEFAULT '' NOT NULL,
	"metadataJson" text DEFAULT '{}' NOT NULL,
	"consentGranted" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "AuditLog" (
	"id" text PRIMARY KEY,
	"userId" text,
	"userEmail" text NOT NULL,
	"action" text NOT NULL,
	"entityType" text NOT NULL,
	"entityId" text NOT NULL,
	"details" text DEFAULT '' NOT NULL,
	"ipAddress" text DEFAULT '' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ConsentRecord" (
	"id" text PRIMARY KEY,
	"customerId" text NOT NULL,
	"enquiryConsent" boolean DEFAULT true NOT NULL,
	"marketingConsent" boolean DEFAULT false NOT NULL,
	"policyVersion" text DEFAULT 'v1.0' NOT NULL,
	"ipHash" text DEFAULT '' NOT NULL,
	"grantedAt" timestamp(3) DEFAULT now() NOT NULL,
	"revokedAt" timestamp(3)
);
--> statement-breakpoint
CREATE TABLE "Consultation" (
	"id" text PRIMARY KEY,
	"referenceCode" text NOT NULL,
	"customerId" text,
	"savedDesignId" text,
	"fullName" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"preferredDate" text NOT NULL,
	"preferredSlot" text NOT NULL,
	"propertyType" text NOT NULL,
	"location" text NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'PENDING' NOT NULL,
	"deletedAt" timestamp(3),
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Customer" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"city" text DEFAULT '' NOT NULL,
	"propertyType" text DEFAULT 'Residential' NOT NULL,
	"areaSqFt" integer,
	"preferredStyle" text DEFAULT 'Warm Architectural Luxury' NOT NULL,
	"leadSource" text DEFAULT 'website' NOT NULL,
	"assignedStaffId" text,
	"deletedAt" timestamp(3),
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "DesignCollection" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"subtitle" text NOT NULL,
	"paletteJson" text NOT NULL,
	"materialsJson" text NOT NULL,
	"description" text NOT NULL,
	"imageUrl" text NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Enquiry" (
	"id" text PRIMARY KEY,
	"referenceCode" text NOT NULL,
	"customerId" text,
	"assignedToId" text,
	"savedDesignId" text,
	"fullName" text NOT NULL,
	"phone" text NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"projectType" text NOT NULL,
	"location" text DEFAULT '' NOT NULL,
	"areaSqFt" text DEFAULT '' NOT NULL,
	"areaNumeric" integer,
	"budgetRange" text NOT NULL,
	"preferredStyle" text DEFAULT 'Warm Architectural Luxury' NOT NULL,
	"roomInterest" text DEFAULT 'General' NOT NULL,
	"notes" text NOT NULL,
	"status" text DEFAULT 'NEW' NOT NULL,
	"followUpNotes" text DEFAULT '' NOT NULL,
	"source" text DEFAULT 'website' NOT NULL,
	"isDuplicate" boolean DEFAULT false NOT NULL,
	"deletedAt" timestamp(3),
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Furniture" (
	"id" text PRIMARY KEY,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"style" text NOT NULL,
	"dimensions" text NOT NULL,
	"description" text NOT NULL,
	"customizable" text NOT NULL,
	"basePriceMinor" integer DEFAULT 0 NOT NULL,
	"currency" text DEFAULT 'INR' NOT NULL,
	"materialId" text,
	"imageUrl" text DEFAULT '' NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Material" (
	"id" text PRIMARY KEY,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"materialType" text NOT NULL,
	"colour" text NOT NULL,
	"finish" text NOT NULL,
	"textureHex" text DEFAULT '#D4C6B2' NOT NULL,
	"manufacturer" text DEFAULT '' NOT NULL,
	"supplier" text DEFAULT '' NOT NULL,
	"unit" text DEFAULT 'sq. ft.' NOT NULL,
	"unitPriceMinor" integer DEFAULT 0 NOT NULL,
	"currency" text DEFAULT 'INR' NOT NULL,
	"availability" text DEFAULT 'In Stock' NOT NULL,
	"maintenance" text DEFAULT '' NOT NULL,
	"warranty" text DEFAULT '' NOT NULL,
	"imageUrl" text DEFAULT '' NOT NULL,
	"specDocUrl" text DEFAULT '' NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Notification" (
	"id" text PRIMARY KEY,
	"channel" text NOT NULL,
	"recipient" text NOT NULL,
	"template" text NOT NULL,
	"payloadJson" text NOT NULL,
	"status" text DEFAULT 'QUEUED' NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"lastError" text DEFAULT '' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"sentAt" timestamp(3)
);
--> statement-breakpoint
CREATE TABLE "Project" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"category" text NOT NULL,
	"location" text NOT NULL,
	"areaSqFt" integer NOT NULL,
	"scope" text NOT NULL,
	"summary" text NOT NULL,
	"heroImage" text NOT NULL,
	"beforeImage" text NOT NULL,
	"afterImage" text NOT NULL,
	"status" text DEFAULT 'PUBLISHED' NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"deletedAt" timestamp(3),
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ProjectImage" (
	"id" text PRIMARY KEY,
	"projectId" text NOT NULL,
	"url" text NOT NULL,
	"caption" text DEFAULT '' NOT NULL,
	"kind" text DEFAULT 'GALLERY' NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ProjectMilestone" (
	"id" text PRIMARY KEY,
	"quoteId" text NOT NULL,
	"title" text NOT NULL,
	"stage" text NOT NULL,
	"dueDate" timestamp(3),
	"completedAt" timestamp(3),
	"status" text DEFAULT 'PENDING' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Quote" (
	"id" text PRIMARY KEY,
	"quoteCode" text NOT NULL,
	"customerId" text NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"subtotalMinor" integer DEFAULT 0 NOT NULL,
	"taxMinor" integer DEFAULT 0 NOT NULL,
	"totalMinor" integer DEFAULT 0 NOT NULL,
	"currency" text DEFAULT 'INR' NOT NULL,
	"status" text DEFAULT 'DRAFT' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "QuoteItem" (
	"id" text PRIMARY KEY,
	"quoteId" text NOT NULL,
	"title" text NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unitPriceMinor" integer DEFAULT 0 NOT NULL,
	"lineTotalMinor" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "RolePermission" (
	"id" text PRIMARY KEY,
	"role" text NOT NULL,
	"permission" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "SavedDesign" (
	"id" text PRIMARY KEY,
	"boardToken" text NOT NULL,
	"roomsJson" text DEFAULT '[]' NOT NULL,
	"hotspotsJson" text DEFAULT '[]' NOT NULL,
	"materialsJson" text DEFAULT '[]' NOT NULL,
	"collectionsJson" text DEFAULT '[]' NOT NULL,
	"customizerJson" text DEFAULT '{}' NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Scene" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"floor" text NOT NULL,
	"floorLabel" text NOT NULL,
	"sectionLabel" text NOT NULL,
	"sectionHref" text NOT NULL,
	"dimensions" text NOT NULL,
	"tagline" text NOT NULL,
	"description" text NOT NULL,
	"cameraPosJson" text NOT NULL,
	"targetJson" text NOT NULL,
	"fov" integer DEFAULT 48 NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "SceneAsset" (
	"id" text PRIMARY KEY,
	"sceneId" text NOT NULL,
	"name" text NOT NULL,
	"assetType" text DEFAULT 'PROCEDURAL_PROXY' NOT NULL,
	"url" text DEFAULT '' NOT NULL,
	"lodLevel" text DEFAULT 'HIGH' NOT NULL,
	"byteSize" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Service" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"subtitle" text NOT NULL,
	"summary" text NOT NULL,
	"deliverables" text NOT NULL,
	"roomLink" text DEFAULT 'living' NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Session" (
	"id" text PRIMARY KEY,
	"tokenHash" text NOT NULL,
	"userId" text NOT NULL,
	"expiresAt" timestamp(3) NOT NULL,
	"revokedAt" timestamp(3),
	"ipAddress" text DEFAULT '' NOT NULL,
	"userAgent" text DEFAULT '' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "SiteSetting" (
	"key" text PRIMARY KEY,
	"value" text NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "SiteVisit" (
	"id" text PRIMARY KEY,
	"customerId" text NOT NULL,
	"visitDate" timestamp(3) NOT NULL,
	"measurements" text DEFAULT '' NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'SCHEDULED' NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "TeamMember" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"role" text NOT NULL,
	"responsibility" text NOT NULL,
	"bio" text NOT NULL,
	"imageUrl" text NOT NULL,
	"isPlaceholder" boolean DEFAULT true NOT NULL,
	"sortOrder" integer DEFAULT 0 NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Testimonial" (
	"id" text PRIMARY KEY,
	"clientName" text NOT NULL,
	"projectTitle" text NOT NULL,
	"location" text NOT NULL,
	"quote" text NOT NULL,
	"rating" integer DEFAULT 5 NOT NULL,
	"approved" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp(3) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "User" (
	"id" text PRIMARY KEY,
	"email" text NOT NULL,
	"name" text NOT NULL,
	"role" text DEFAULT 'SALES_TEAM' NOT NULL,
	"passwordHash" text NOT NULL,
	"failedLoginAttempts" integer DEFAULT 0 NOT NULL,
	"lockedUntil" timestamp(3),
	"mfaEnabled" boolean DEFAULT false NOT NULL,
	"mfaSecret" text,
	"isActive" boolean DEFAULT true NOT NULL,
	"deletedAt" timestamp(3),
	"createdAt" timestamp(3) DEFAULT now() NOT NULL,
	"updatedAt" timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "VillaHotspot" (
	"id" text PRIMARY KEY,
	"slug" text NOT NULL,
	"roomId" text NOT NULL,
	"sceneId" text,
	"furnitureId" text,
	"materialId" text,
	"title" text NOT NULL,
	"category" text NOT NULL,
	"style" text NOT NULL,
	"material" text NOT NULL,
	"finish" text NOT NULL,
	"dimensions" text NOT NULL,
	"customizable" text NOT NULL,
	"description" text NOT NULL,
	"positionX" double precision NOT NULL,
	"positionY" double precision NOT NULL,
	"positionZ" double precision NOT NULL,
	"active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE INDEX "AnalyticsEvent_eventName_createdAt_idx" ON "AnalyticsEvent" ("eventName","createdAt");--> statement-breakpoint
CREATE INDEX "AuditLog_entityType_createdAt_idx" ON "AuditLog" ("entityType","createdAt");--> statement-breakpoint
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog" ("userId");--> statement-breakpoint
CREATE INDEX "ConsentRecord_customerId_grantedAt_idx" ON "ConsentRecord" ("customerId","grantedAt");--> statement-breakpoint
CREATE UNIQUE INDEX "Consultation_referenceCode_key" ON "Consultation" ("referenceCode");--> statement-breakpoint
CREATE INDEX "Consultation_status_preferredDate_idx" ON "Consultation" ("status","preferredDate");--> statement-breakpoint
CREATE INDEX "Consultation_customerId_idx" ON "Consultation" ("customerId");--> statement-breakpoint
CREATE INDEX "Customer_phone_idx" ON "Customer" ("phone");--> statement-breakpoint
CREATE INDEX "Customer_email_idx" ON "Customer" ("email");--> statement-breakpoint
CREATE INDEX "Customer_assignedStaffId_idx" ON "Customer" ("assignedStaffId");--> statement-breakpoint
CREATE UNIQUE INDEX "DesignCollection_slug_key" ON "DesignCollection" ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "Enquiry_referenceCode_key" ON "Enquiry" ("referenceCode");--> statement-breakpoint
CREATE INDEX "Enquiry_status_createdAt_idx" ON "Enquiry" ("status","createdAt");--> statement-breakpoint
CREATE INDEX "Enquiry_customerId_idx" ON "Enquiry" ("customerId");--> statement-breakpoint
CREATE INDEX "Enquiry_assignedToId_idx" ON "Enquiry" ("assignedToId");--> statement-breakpoint
CREATE UNIQUE INDEX "Furniture_code_key" ON "Furniture" ("code");--> statement-breakpoint
CREATE INDEX "Furniture_category_active_idx" ON "Furniture" ("category","active");--> statement-breakpoint
CREATE UNIQUE INDEX "Material_code_key" ON "Material" ("code");--> statement-breakpoint
CREATE INDEX "Material_category_active_idx" ON "Material" ("category","active");--> statement-breakpoint
CREATE INDEX "Notification_status_createdAt_idx" ON "Notification" ("status","createdAt");--> statement-breakpoint
CREATE UNIQUE INDEX "Project_slug_key" ON "Project" ("slug");--> statement-breakpoint
CREATE INDEX "Project_status_featured_sortOrder_idx" ON "Project" ("status","featured","sortOrder");--> statement-breakpoint
CREATE INDEX "ProjectImage_projectId_sortOrder_idx" ON "ProjectImage" ("projectId","sortOrder");--> statement-breakpoint
CREATE INDEX "ProjectMilestone_quoteId_status_idx" ON "ProjectMilestone" ("quoteId","status");--> statement-breakpoint
CREATE UNIQUE INDEX "Quote_quoteCode_key" ON "Quote" ("quoteCode");--> statement-breakpoint
CREATE INDEX "Quote_customerId_status_idx" ON "Quote" ("customerId","status");--> statement-breakpoint
CREATE INDEX "QuoteItem_quoteId_idx" ON "QuoteItem" ("quoteId");--> statement-breakpoint
CREATE UNIQUE INDEX "RolePermission_role_permission_key" ON "RolePermission" ("role","permission");--> statement-breakpoint
CREATE INDEX "RolePermission_role_idx" ON "RolePermission" ("role");--> statement-breakpoint
CREATE UNIQUE INDEX "SavedDesign_boardToken_key" ON "SavedDesign" ("boardToken");--> statement-breakpoint
CREATE UNIQUE INDEX "Scene_slug_key" ON "Scene" ("slug");--> statement-breakpoint
CREATE INDEX "SceneAsset_sceneId_idx" ON "SceneAsset" ("sceneId");--> statement-breakpoint
CREATE UNIQUE INDEX "Service_slug_key" ON "Service" ("slug");--> statement-breakpoint
CREATE UNIQUE INDEX "Session_tokenHash_key" ON "Session" ("tokenHash");--> statement-breakpoint
CREATE INDEX "Session_userId_revokedAt_idx" ON "Session" ("userId","revokedAt");--> statement-breakpoint
CREATE INDEX "Session_expiresAt_idx" ON "Session" ("expiresAt");--> statement-breakpoint
CREATE INDEX "SiteVisit_customerId_visitDate_idx" ON "SiteVisit" ("customerId","visitDate");--> statement-breakpoint
CREATE UNIQUE INDEX "User_email_key" ON "User" ("email");--> statement-breakpoint
CREATE INDEX "User_role_isActive_idx" ON "User" ("role","isActive");--> statement-breakpoint
CREATE UNIQUE INDEX "VillaHotspot_slug_key" ON "VillaHotspot" ("slug");--> statement-breakpoint
CREATE INDEX "VillaHotspot_roomId_active_idx" ON "VillaHotspot" ("roomId","active");--> statement-breakpoint
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsentRecord" ADD CONSTRAINT "ConsentRecord_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_savedDesignId_fkey" FOREIGN KEY ("savedDesignId") REFERENCES "SavedDesign"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_assignedStaffId_fkey" FOREIGN KEY ("assignedStaffId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Enquiry" ADD CONSTRAINT "Enquiry_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Enquiry" ADD CONSTRAINT "Enquiry_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Enquiry" ADD CONSTRAINT "Enquiry_savedDesignId_fkey" FOREIGN KEY ("savedDesignId") REFERENCES "SavedDesign"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Furniture" ADD CONSTRAINT "Furniture_materialId_fkey" FOREIGN KEY ("materialId") REFERENCES "Material"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "ProjectImage" ADD CONSTRAINT "ProjectImage_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "ProjectMilestone" ADD CONSTRAINT "ProjectMilestone_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Quote" ADD CONSTRAINT "Quote_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "QuoteItem" ADD CONSTRAINT "QuoteItem_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "SceneAsset" ADD CONSTRAINT "SceneAsset_sceneId_fkey" FOREIGN KEY ("sceneId") REFERENCES "Scene"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "SiteVisit" ADD CONSTRAINT "SiteVisit_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "VillaHotspot" ADD CONSTRAINT "VillaHotspot_sceneId_fkey" FOREIGN KEY ("sceneId") REFERENCES "Scene"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "VillaHotspot" ADD CONSTRAINT "VillaHotspot_furnitureId_fkey" FOREIGN KEY ("furnitureId") REFERENCES "Furniture"("id") ON DELETE SET NULL ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "VillaHotspot" ADD CONSTRAINT "VillaHotspot_materialId_fkey" FOREIGN KEY ("materialId") REFERENCES "Material"("id") ON DELETE SET NULL ON UPDATE CASCADE;