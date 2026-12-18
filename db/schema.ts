import { randomUUID } from "node:crypto";
import { boolean, doublePrecision, foreignKey, index, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

const now = () => new Date();

export const User = pgTable("User", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  email: text("email").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("SALES_TEAM"),
  passwordHash: text("passwordHash").notNull(),
  failedLoginAttempts: integer("failedLoginAttempts").notNull().default(0),
  lockedUntil: timestamp("lockedUntil", { precision: 3 }),
  mfaEnabled: boolean("mfaEnabled").notNull().default(false),
  mfaSecret: text("mfaSecret"),
  isActive: boolean("isActive").notNull().default(true),
  deletedAt: timestamp("deletedAt", { precision: 3 }),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("User_email_key").on(table.email),
  index("User_role_isActive_idx").on(table.role, table.isActive),
]);

export const RolePermission = pgTable("RolePermission", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  role: text("role").notNull(),
  permission: text("permission").notNull(),
  description: text("description").notNull().default(""),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("RolePermission_role_permission_key").on(table.role, table.permission),
  index("RolePermission_role_idx").on(table.role),
]);

export const Session = pgTable("Session", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  tokenHash: text("tokenHash").notNull(),
  userId: text("userId").notNull(),
  expiresAt: timestamp("expiresAt", { precision: 3 }).notNull(),
  revokedAt: timestamp("revokedAt", { precision: 3 }),
  ipAddress: text("ipAddress").notNull().default(""),
  userAgent: text("userAgent").notNull().default(""),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex("Session_tokenHash_key").on(table.tokenHash),
  foreignKey({ name: "Session_userId_fkey", columns: [table.userId], foreignColumns: [User.id] }).onDelete("cascade").onUpdate("cascade"),
  index("Session_userId_revokedAt_idx").on(table.userId, table.revokedAt),
  index("Session_expiresAt_idx").on(table.expiresAt),
]);

export const Customer = pgTable("Customer", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  city: text("city").notNull().default(""),
  propertyType: text("propertyType").notNull().default("Residential"),
  areaSqFt: integer("areaSqFt"),
  preferredStyle: text("preferredStyle").notNull().default("Warm Architectural Luxury"),
  leadSource: text("leadSource").notNull().default("website"),
  assignedStaffId: text("assignedStaffId"),
  deletedAt: timestamp("deletedAt", { precision: 3 }),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  foreignKey({ name: "Customer_assignedStaffId_fkey", columns: [table.assignedStaffId], foreignColumns: [User.id] }).onDelete("set null").onUpdate("cascade"),
  index("Customer_phone_idx").on(table.phone),
  index("Customer_email_idx").on(table.email),
  index("Customer_assignedStaffId_idx").on(table.assignedStaffId),
]);

export const ConsentRecord = pgTable("ConsentRecord", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  customerId: text("customerId").notNull(),
  enquiryConsent: boolean("enquiryConsent").notNull().default(true),
  marketingConsent: boolean("marketingConsent").notNull().default(false),
  policyVersion: text("policyVersion").notNull().default("v1.0"),
  ipHash: text("ipHash").notNull().default(""),
  grantedAt: timestamp("grantedAt", { precision: 3 }).notNull().defaultNow(),
  revokedAt: timestamp("revokedAt", { precision: 3 }),
}, (table) => [
  foreignKey({ name: "ConsentRecord_customerId_fkey", columns: [table.customerId], foreignColumns: [Customer.id] }).onDelete("cascade").onUpdate("cascade"),
  index("ConsentRecord_customerId_grantedAt_idx").on(table.customerId, table.grantedAt),
]);

export const SavedDesign = pgTable("SavedDesign", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  boardToken: text("boardToken").notNull(),
  roomsJson: text("roomsJson").notNull().default("[]"),
  hotspotsJson: text("hotspotsJson").notNull().default("[]"),
  materialsJson: text("materialsJson").notNull().default("[]"),
  collectionsJson: text("collectionsJson").notNull().default("[]"),
  customizerJson: text("customizerJson").notNull().default("{}"),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("SavedDesign_boardToken_key").on(table.boardToken),
]);

export const Enquiry = pgTable("Enquiry", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  referenceCode: text("referenceCode").notNull(),
  customerId: text("customerId"),
  assignedToId: text("assignedToId"),
  savedDesignId: text("savedDesignId"),
  fullName: text("fullName").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  projectType: text("projectType").notNull(),
  location: text("location").notNull().default(""),
  areaSqFt: text("areaSqFt").notNull().default(""),
  areaNumeric: integer("areaNumeric"),
  budgetRange: text("budgetRange").notNull(),
  preferredStyle: text("preferredStyle").notNull().default("Warm Architectural Luxury"),
  roomInterest: text("roomInterest").notNull().default("General"),
  notes: text("notes").notNull(),
  status: text("status").notNull().default("NEW"),
  followUpNotes: text("followUpNotes").notNull().default(""),
  source: text("source").notNull().default("website"),
  isDuplicate: boolean("isDuplicate").notNull().default(false),
  deletedAt: timestamp("deletedAt", { precision: 3 }),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Enquiry_referenceCode_key").on(table.referenceCode),
  foreignKey({ name: "Enquiry_customerId_fkey", columns: [table.customerId], foreignColumns: [Customer.id] }).onDelete("set null").onUpdate("cascade"),
  foreignKey({ name: "Enquiry_assignedToId_fkey", columns: [table.assignedToId], foreignColumns: [User.id] }).onDelete("set null").onUpdate("cascade"),
  foreignKey({ name: "Enquiry_savedDesignId_fkey", columns: [table.savedDesignId], foreignColumns: [SavedDesign.id] }).onDelete("set null").onUpdate("cascade"),
  index("Enquiry_status_createdAt_idx").on(table.status, table.createdAt),
  index("Enquiry_customerId_idx").on(table.customerId),
  index("Enquiry_assignedToId_idx").on(table.assignedToId),
]);

export const Consultation = pgTable("Consultation", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  referenceCode: text("referenceCode").notNull(),
  customerId: text("customerId"),
  savedDesignId: text("savedDesignId"),
  fullName: text("fullName").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  preferredDate: text("preferredDate").notNull(),
  preferredSlot: text("preferredSlot").notNull(),
  propertyType: text("propertyType").notNull(),
  location: text("location").notNull(),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("PENDING"),
  deletedAt: timestamp("deletedAt", { precision: 3 }),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Consultation_referenceCode_key").on(table.referenceCode),
  foreignKey({ name: "Consultation_customerId_fkey", columns: [table.customerId], foreignColumns: [Customer.id] }).onDelete("set null").onUpdate("cascade"),
  foreignKey({ name: "Consultation_savedDesignId_fkey", columns: [table.savedDesignId], foreignColumns: [SavedDesign.id] }).onDelete("set null").onUpdate("cascade"),
  index("Consultation_status_preferredDate_idx").on(table.status, table.preferredDate),
  index("Consultation_customerId_idx").on(table.customerId),
]);

export const Project = pgTable("Project", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  areaSqFt: integer("areaSqFt").notNull(),
  scope: text("scope").notNull(),
  summary: text("summary").notNull(),
  heroImage: text("heroImage").notNull(),
  beforeImage: text("beforeImage").notNull(),
  afterImage: text("afterImage").notNull(),
  status: text("status").notNull().default("PUBLISHED"),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sortOrder").notNull().default(0),
  deletedAt: timestamp("deletedAt", { precision: 3 }),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Project_slug_key").on(table.slug),
  index("Project_status_featured_sortOrder_idx").on(table.status, table.featured, table.sortOrder),
]);

export const ProjectImage = pgTable("ProjectImage", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  projectId: text("projectId").notNull(),
  url: text("url").notNull(),
  caption: text("caption").notNull().default(""),
  kind: text("kind").notNull().default("GALLERY"),
  sortOrder: integer("sortOrder").notNull().default(0),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  foreignKey({ name: "ProjectImage_projectId_fkey", columns: [table.projectId], foreignColumns: [Project.id] }).onDelete("cascade").onUpdate("cascade"),
  index("ProjectImage_projectId_sortOrder_idx").on(table.projectId, table.sortOrder),
]);

export const Service = pgTable("Service", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  summary: text("summary").notNull(),
  deliverables: text("deliverables").notNull(),
  roomLink: text("roomLink").notNull().default("living"),
  sortOrder: integer("sortOrder").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Service_slug_key").on(table.slug),
]);

export const TeamMember = pgTable("TeamMember", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  name: text("name").notNull(),
  role: text("role").notNull(),
  responsibility: text("responsibility").notNull(),
  bio: text("bio").notNull(),
  imageUrl: text("imageUrl").notNull(),
  isPlaceholder: boolean("isPlaceholder").notNull().default(true),
  sortOrder: integer("sortOrder").notNull().default(0),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
});

export const Testimonial = pgTable("Testimonial", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  clientName: text("clientName").notNull(),
  projectTitle: text("projectTitle").notNull(),
  location: text("location").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  approved: boolean("approved").notNull().default(false),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
});

export const DesignCollection = pgTable("DesignCollection", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  subtitle: text("subtitle").notNull(),
  paletteJson: text("paletteJson").notNull(),
  materialsJson: text("materialsJson").notNull(),
  description: text("description").notNull(),
  imageUrl: text("imageUrl").notNull(),
  sortOrder: integer("sortOrder").notNull().default(0),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("DesignCollection_slug_key").on(table.slug),
]);

export const Material = pgTable("Material", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  code: text("code").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  materialType: text("materialType").notNull(),
  colour: text("colour").notNull(),
  finish: text("finish").notNull(),
  textureHex: text("textureHex").notNull().default("#D4C6B2"),
  manufacturer: text("manufacturer").notNull().default(""),
  supplier: text("supplier").notNull().default(""),
  unit: text("unit").notNull().default("sq. ft."),
  unitPriceMinor: integer("unitPriceMinor").notNull().default(0),
  currency: text("currency").notNull().default("INR"),
  availability: text("availability").notNull().default("In Stock"),
  maintenance: text("maintenance").notNull().default(""),
  warranty: text("warranty").notNull().default(""),
  imageUrl: text("imageUrl").notNull().default(""),
  specDocUrl: text("specDocUrl").notNull().default(""),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Material_code_key").on(table.code),
  index("Material_category_active_idx").on(table.category, table.active),
]);

export const Furniture = pgTable("Furniture", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  code: text("code").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  style: text("style").notNull(),
  dimensions: text("dimensions").notNull(),
  description: text("description").notNull(),
  customizable: text("customizable").notNull(),
  basePriceMinor: integer("basePriceMinor").notNull().default(0),
  currency: text("currency").notNull().default("INR"),
  materialId: text("materialId"),
  imageUrl: text("imageUrl").notNull().default(""),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Furniture_code_key").on(table.code),
  foreignKey({ name: "Furniture_materialId_fkey", columns: [table.materialId], foreignColumns: [Material.id] }).onDelete("set null").onUpdate("cascade"),
  index("Furniture_category_active_idx").on(table.category, table.active),
]);

export const Scene = pgTable("Scene", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  floor: text("floor").notNull(),
  floorLabel: text("floorLabel").notNull(),
  sectionLabel: text("sectionLabel").notNull(),
  sectionHref: text("sectionHref").notNull(),
  dimensions: text("dimensions").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  cameraPosJson: text("cameraPosJson").notNull(),
  targetJson: text("targetJson").notNull(),
  fov: integer("fov").notNull().default(48),
  sortOrder: integer("sortOrder").notNull().default(0),
}, (table) => [
  uniqueIndex("Scene_slug_key").on(table.slug),
]);

export const SceneAsset = pgTable("SceneAsset", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  sceneId: text("sceneId").notNull(),
  name: text("name").notNull(),
  assetType: text("assetType").notNull().default("PROCEDURAL_PROXY"),
  url: text("url").notNull().default(""),
  lodLevel: text("lodLevel").notNull().default("HIGH"),
  byteSize: integer("byteSize").notNull().default(0),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  foreignKey({ name: "SceneAsset_sceneId_fkey", columns: [table.sceneId], foreignColumns: [Scene.id] }).onDelete("cascade").onUpdate("cascade"),
  index("SceneAsset_sceneId_idx").on(table.sceneId),
]);

export const VillaHotspot = pgTable("VillaHotspot", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  slug: text("slug").notNull(),
  roomId: text("roomId").notNull(),
  sceneId: text("sceneId"),
  furnitureId: text("furnitureId"),
  materialId: text("materialId"),
  title: text("title").notNull(),
  category: text("category").notNull(),
  style: text("style").notNull(),
  material: text("material").notNull(),
  finish: text("finish").notNull(),
  dimensions: text("dimensions").notNull(),
  customizable: text("customizable").notNull(),
  description: text("description").notNull(),
  positionX: doublePrecision("positionX").notNull(),
  positionY: doublePrecision("positionY").notNull(),
  positionZ: doublePrecision("positionZ").notNull(),
  active: boolean("active").notNull().default(true),
}, (table) => [
  uniqueIndex("VillaHotspot_slug_key").on(table.slug),
  foreignKey({ name: "VillaHotspot_sceneId_fkey", columns: [table.sceneId], foreignColumns: [Scene.id] }).onDelete("set null").onUpdate("cascade"),
  foreignKey({ name: "VillaHotspot_furnitureId_fkey", columns: [table.furnitureId], foreignColumns: [Furniture.id] }).onDelete("set null").onUpdate("cascade"),
  foreignKey({ name: "VillaHotspot_materialId_fkey", columns: [table.materialId], foreignColumns: [Material.id] }).onDelete("set null").onUpdate("cascade"),
  index("VillaHotspot_roomId_active_idx").on(table.roomId, table.active),
]);

export const Notification = pgTable("Notification", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  channel: text("channel").notNull(),
  recipient: text("recipient").notNull(),
  template: text("template").notNull(),
  payloadJson: text("payloadJson").notNull(),
  status: text("status").notNull().default("QUEUED"),
  attempts: integer("attempts").notNull().default(0),
  lastError: text("lastError").notNull().default(""),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  sentAt: timestamp("sentAt", { precision: 3 }),
}, (table) => [
  index("Notification_status_createdAt_idx").on(table.status, table.createdAt),
]);

export const AnalyticsEvent = pgTable("AnalyticsEvent", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  eventName: text("eventName").notNull(),
  sessionHash: text("sessionHash").notNull().default(""),
  roomId: text("roomId").notNull().default(""),
  metadataJson: text("metadataJson").notNull().default("{}"),
  consentGranted: boolean("consentGranted").notNull().default(false),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  index("AnalyticsEvent_eventName_createdAt_idx").on(table.eventName, table.createdAt),
]);

export const SiteVisit = pgTable("SiteVisit", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  customerId: text("customerId").notNull(),
  visitDate: timestamp("visitDate", { precision: 3 }).notNull(),
  measurements: text("measurements").notNull().default(""),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("SCHEDULED"),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  foreignKey({ name: "SiteVisit_customerId_fkey", columns: [table.customerId], foreignColumns: [Customer.id] }).onDelete("cascade").onUpdate("cascade"),
  index("SiteVisit_customerId_visitDate_idx").on(table.customerId, table.visitDate),
]);

export const Quote = pgTable("Quote", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  quoteCode: text("quoteCode").notNull(),
  customerId: text("customerId").notNull(),
  version: integer("version").notNull().default(1),
  subtotalMinor: integer("subtotalMinor").notNull().default(0),
  taxMinor: integer("taxMinor").notNull().default(0),
  totalMinor: integer("totalMinor").notNull().default(0),
  currency: text("currency").notNull().default("INR"),
  status: text("status").notNull().default("DRAFT"),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
}, (table) => [
  uniqueIndex("Quote_quoteCode_key").on(table.quoteCode),
  foreignKey({ name: "Quote_customerId_fkey", columns: [table.customerId], foreignColumns: [Customer.id] }).onDelete("cascade").onUpdate("cascade"),
  index("Quote_customerId_status_idx").on(table.customerId, table.status),
]);

export const QuoteItem = pgTable("QuoteItem", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  quoteId: text("quoteId").notNull(),
  title: text("title").notNull(),
  quantity: integer("quantity").notNull().default(1),
  unitPriceMinor: integer("unitPriceMinor").notNull().default(0),
  lineTotalMinor: integer("lineTotalMinor").notNull().default(0),
}, (table) => [
  foreignKey({ name: "QuoteItem_quoteId_fkey", columns: [table.quoteId], foreignColumns: [Quote.id] }).onDelete("cascade").onUpdate("cascade"),
  index("QuoteItem_quoteId_idx").on(table.quoteId),
]);

export const ProjectMilestone = pgTable("ProjectMilestone", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  quoteId: text("quoteId").notNull(),
  title: text("title").notNull(),
  stage: text("stage").notNull(),
  dueDate: timestamp("dueDate", { precision: 3 }),
  completedAt: timestamp("completedAt", { precision: 3 }),
  status: text("status").notNull().default("PENDING"),
}, (table) => [
  foreignKey({ name: "ProjectMilestone_quoteId_fkey", columns: [table.quoteId], foreignColumns: [Quote.id] }).onDelete("cascade").onUpdate("cascade"),
  index("ProjectMilestone_quoteId_status_idx").on(table.quoteId, table.status),
]);

export const SiteSetting = pgTable("SiteSetting", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updatedAt", { precision: 3 }).notNull().$defaultFn(now).$onUpdateFn(now),
});

export const AuditLog = pgTable("AuditLog", {
  id: text("id").primaryKey().$defaultFn(randomUUID),
  userId: text("userId"),
  userEmail: text("userEmail").notNull(),
  action: text("action").notNull(),
  entityType: text("entityType").notNull(),
  entityId: text("entityId").notNull(),
  details: text("details").notNull().default(""),
  ipAddress: text("ipAddress").notNull().default(""),
  createdAt: timestamp("createdAt", { precision: 3 }).notNull().defaultNow(),
}, (table) => [
  foreignKey({ name: "AuditLog_userId_fkey", columns: [table.userId], foreignColumns: [User.id] }).onDelete("set null").onUpdate("cascade"),
  index("AuditLog_entityType_createdAt_idx").on(table.entityType, table.createdAt),
  index("AuditLog_userId_idx").on(table.userId),
]);
