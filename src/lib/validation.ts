import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(25),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  projectType: z.enum(["Residential", "Commercial", "Renovation", "Turnkey"]),
  location: z.string().trim().max(120).optional().default(""),
  areaSqFt: z.string().trim().max(40).optional().default(""),
  budgetRange: z.string().trim().min(2, "Please select a budget range").max(80),
  preferredStyle: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("Warm Architectural Luxury"),
  roomInterest: z.string().trim().max(100).optional().default("Full Villa"),
  notes: z.string().trim().min(5, "Please share brief project details").max(2000),
  source: z.string().trim().max(60).optional().default("website"),
  savedDesignToken: z.string().trim().max(100).optional().default(""),
  enquiryConsent: z
    .boolean()
    .refine((v) => v === true, "Consent to process your enquiry is required"),
  marketingConsent: z.boolean().optional().default(false),
  websiteUrl: z.string().max(0, "Spam check failed").optional().default(""), // Honeypot
});

export const enquiryUpdateSchema = z.object({
  status: z
    .enum([
      "NEW",
      "CONTACTED",
      "CONSULTATION_SCHEDULED",
      "SITE_VISIT_COMPLETED",
      "QUOTATION_SENT",
      "NEGOTIATION",
      "WON",
      "LOST",
    ])
    .optional(),
  followUpNotes: z.string().trim().max(2000).optional(),
  assignedToId: z.string().uuid().nullable().optional(),
});

export const consultationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(25),
  email: z.string().trim().email("Please enter a valid email address"),
  preferredDate: z.string().trim().min(4).max(40),
  preferredSlot: z.string().trim().min(2).max(60),
  propertyType: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  notes: z.string().trim().max(1500).optional().default(""),
  savedDesignToken: z.string().trim().max(100).optional().default(""),
  enquiryConsent: z.boolean().optional().default(true),
  marketingConsent: z.boolean().optional().default(false),
  websiteUrl: z.string().max(0, "Spam check failed").optional().default(""),
});

export const projectSchema = z.object({
  title: z.string().trim().min(3).max(140),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens"),
  category: z.enum(["Residential", "Commercial", "Turnkey", "Villa"]),
  location: z.string().trim().min(2).max(120),
  areaSqFt: z.coerce.number().int().min(100).max(500000),
  scope: z.string().trim().min(3).max(300),
  summary: z.string().trim().min(10).max(2000),
  heroImage: z.string().trim().min(1).max(500),
  beforeImage: z.string().trim().min(1).max(500),
  afterImage: z.string().trim().min(1).max(500),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
  featured: z.boolean().default(false),
});

export const materialSchema = z.object({
  code: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(60),
  materialType: z.string().trim().min(2).max(80),
  colour: z.string().trim().min(2).max(60),
  finish: z.string().trim().min(2).max(120),
  textureHex: z.string().trim().regex(/^#[0-9A-Fa-f]{6}$/).default("#D4C6B2"),
  manufacturer: z.string().trim().max(120).optional().default(""),
  supplier: z.string().trim().max(120).optional().default(""),
  unit: z.string().trim().max(30).optional().default("sq. ft."),
  unitPriceMinor: z.coerce.number().int().min(0).max(100000000).default(0),
  availability: z.string().trim().max(60).optional().default("In Stock"),
  maintenance: z.string().trim().max(300).optional().default(""),
  warranty: z.string().trim().max(120).optional().default(""),
});

export const furnitureSchema = z.object({
  code: z.string().trim().min(2).max(40),
  name: z.string().trim().min(2).max(140),
  category: z.string().trim().min(2).max(60),
  style: z.string().trim().min(2).max(80),
  dimensions: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(1000),
  customizable: z.string().trim().max(300).optional().default(""),
  basePriceMinor: z.coerce.number().int().min(0).max(500000000).default(0),
  materialId: z.string().uuid().nullable().optional(),
});

export const savedDesignSchema = z.object({
  boardToken: z.string().trim().min(8).max(80),
  rooms: z.array(z.string().max(60)).max(20).default([]),
  hotspots: z.array(z.string().max(80)).max(40).default([]),
  materials: z.array(z.string().max(80)).max(40).default([]),
  collections: z.array(z.string().max(80)).max(20).default([]),
  customizer: z
    .object({
      countertop: z.string().max(60).optional(),
      cabinetry: z.string().max(60).optional(),
      wallFinish: z.string().max(60).optional(),
      floorFinish: z.string().max(60).optional(),
    })
    .optional()
    .default({}),
  notes: z.string().trim().max(1000).optional().default(""),
});

export const analyticsEventSchema = z.object({
  eventName: z.enum([
    "experience_started",
    "room_visited",
    "floor_changed",
    "hotspot_opened",
    "design_saved",
    "project_viewed",
    "budget_estimator_used",
    "enquiry_started",
    "enquiry_submitted",
    "consultation_booked",
  ]),
  sessionHash: z.string().trim().max(64).optional().default(""),
  roomId: z.string().trim().max(60).optional().default(""),
  metadata: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional().default({}),
  consentGranted: z.boolean().default(false),
});

export function generateReferenceCode(prefix: string): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  const year = new Date().getFullYear().toString().slice(-2);
  return `${prefix}-${year}-${random}`;
}
