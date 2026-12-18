import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Isolated synthetic test fixtures — intended ONLY for dedicated test databases (`DATABASE_URL="file:./test.db"`).
 */
async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to seed synthetic test data in production.");
  }

  const customer = await prisma.customer.create({
    data: {
      name: "Synthetic Test Customer",
      phone: "+91 90000 00001",
      email: "synthetic.test@example.invalid",
      city: "Test City",
      propertyType: "Villa",
      areaSqFt: 4500,
      preferredStyle: "Warm Architectural Luxury",
      leadSource: "automated-test-seed",
    },
  });

  await prisma.consentRecord.create({
    data: {
      customerId: customer.id,
      enquiryConsent: true,
      marketingConsent: false,
      policyVersion: "v1.0",
    },
  });

  await prisma.enquiry.create({
    data: {
      referenceCode: "TEST-26-100001",
      customerId: customer.id,
      fullName: customer.name,
      phone: customer.phone,
      email: customer.email,
      projectType: "Residential",
      location: "Test City",
      areaSqFt: "4500",
      areaNumeric: 4500,
      budgetRange: "₹1.5 Cr – ₹3 Cr",
      roomInterest: "Living Great Room",
      notes: "Synthetic fixture for automated QA pipeline verification.",
      source: "automated-test-seed",
    },
  });

  console.log("Synthetic test dataset seeded.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
