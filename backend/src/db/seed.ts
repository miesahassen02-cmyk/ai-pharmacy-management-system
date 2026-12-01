import "dotenv/config";
import crypto from "node:crypto";
import { eq } from "drizzle-orm";
import { hashPassword } from "better-auth/crypto";
import { db, pool } from "../config/database";
import {
  accounts,
  categories,
  inventoryBatches,
  medicines,
  suppliers,
  users,
} from "./schema/index";

function addDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not set. Copy backend/.env.example to backend/.env and configure PostgreSQL first.",
    );
  }

  console.log("Starting pharmacy database seed...");

  const defaultPassword = process.env.SEED_DEFAULT_PASSWORD ?? "Pharmacy@123";
  const passwordHash = await hashPassword(defaultPassword);

  // 1. Seed 4 role-based staff users (Admin, Pharmacist, Manager, Cashier)
  const seedUsers = [
    {
      id: "usr_admin_001",
      name: "System Administrator",
      email: "admin@pharmacy.local",
      role: "admin" as const,
      phone: "+1-555-0101",
    },
    {
      id: "usr_pharmacist_001",
      name: "Dr. Sarah Lin",
      email: "pharmacist@pharmacy.local",
      role: "pharmacist" as const,
      phone: "+1-555-0102",
    },
    {
      id: "usr_manager_001",
      name: "Marcus Reid",
      email: "manager@pharmacy.local",
      role: "manager" as const,
      phone: "+1-555-0103",
    },
    {
      id: "usr_cashier_001",
      name: "Elena Gomez",
      email: "cashier@pharmacy.local",
      role: "cashier" as const,
      phone: "+1-555-0104",
    },
  ];

  for (const user of seedUsers) {
    await db
      .insert(users)
      .values({
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerified: true,
        role: user.role,
        phone: user.phone,
        isActive: true,
      })
      .onConflictDoNothing({ target: users.email });

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, user.email),
    });

    if (existingUser) {
      const existingAccount = await db.query.accounts.findFirst({
        where: eq(accounts.userId, existingUser.id),
      });

      if (!existingAccount) {
        await db.insert(accounts).values({
          id: `acc_${crypto.randomUUID()}`,
          accountId: existingUser.id,
          providerId: "credential",
          userId: existingUser.id,
          password: passwordHash,
        });
      }
    }
  }
  console.log(`Seeded ${seedUsers.length} staff users across all 4 roles.`);

  // 2. Seed medicine categories
  const seedCategories = [
    {
      name: "Analgesics & Antipyretics",
      slug: "analgesics-antipyretics",
      description: "Pain relievers and fever reducers.",
    },
    {
      name: "Antibiotics",
      slug: "antibiotics",
      description: "Prescription antibacterial medications.",
    },
    {
      name: "Cardiovascular",
      slug: "cardiovascular",
      description: "Blood pressure and heart health medications.",
    },
    {
      name: "Antidiabetics",
      slug: "antidiabetics",
      description: "Blood glucose management medications.",
    },
    {
      name: "Vitamins & Supplements",
      slug: "vitamins-supplements",
      description: "Daily vitamins, minerals, and nutritional supplements.",
    },
    {
      name: "Respiratory & Allergy",
      slug: "respiratory-allergy",
      description: "Antihistamines, inhalers, and respiratory relief.",
    },
  ];

  await db
    .insert(categories)
    .values(seedCategories)
    .onConflictDoNothing({ target: categories.slug });

  const allCategories = await db.select().from(categories);
  const categoryBySlug = new Map(allCategories.map((c) => [c.slug, c.id]));
  console.log(`Seeded ${seedCategories.length} medicine categories.`);

  // 3. Seed suppliers
  const existingSuppliers = await db.select().from(suppliers);
  if (existingSuppliers.length === 0) {
    await db.insert(suppliers).values([
      {
        companyName: "MedCore Wholesale Pharma",
        contactPerson: "David Chen",
        email: "orders@medcorepharma.example",
        phone: "+1-555-0201",
        address: "1200 Healthcare Blvd, Suite 400",
        taxId: "TAX-MC-88421",
        paymentTerms: "Net 30",
      },
      {
        companyName: "Apex BioDistribution Ltd.",
        contactPerson: "Priya Patel",
        email: "supply@apexbiodist.example",
        phone: "+1-555-0202",
        address: "850 Pharma Park Way",
        taxId: "TAX-AB-55109",
        paymentTerms: "Net 15",
      },
    ]);
  }
  const allSuppliers = await db.select().from(suppliers);
  const primarySupplierId = allSuppliers[0]?.id ?? null;
  const secondarySupplierId = allSuppliers[1]?.id ?? primarySupplierId;
  console.log(`Verified ${allSuppliers.length} suppliers.`);

  // 4. Seed sample medicines
  const seedMedicines = [
    {
      name: "Panadol Extra 500mg",
      genericName: "Paracetamol",
      sku: "MED-PARA-500",
      barcode: "8901001000011",
      categorySlug: "analgesics-antipyretics",
      strength: "500mg",
      dosageForm: "Tablet",
      manufacturer: "Haleon",
      description: "Fast-acting pain and fever relief tablets.",
      unitPrice: "4.50",
      reorderLevel: 40,
      prescriptionRequired: false,
    },
    {
      name: "Amoxil 500mg Capsules",
      genericName: "Amoxicillin",
      sku: "MED-AMOX-500",
      barcode: "8901001000028",
      categorySlug: "antibiotics",
      strength: "500mg",
      dosageForm: "Capsule",
      manufacturer: "GSK",
      description: "Broad-spectrum penicillin antibiotic. Prescription required.",
      unitPrice: "12.00",
      reorderLevel: 25,
      prescriptionRequired: true,
    },
    {
      name: "Norvasc 5mg",
      genericName: "Amlodipine Besylate",
      sku: "MED-AMLO-005",
      barcode: "8901001000035",
      categorySlug: "cardiovascular",
      strength: "5mg",
      dosageForm: "Tablet",
      manufacturer: "Viatris",
      description: "Calcium channel blocker for hypertension management.",
      unitPrice: "15.75",
      reorderLevel: 30,
      prescriptionRequired: true,
    },
    {
      name: "Glucophage 500mg",
      genericName: "Metformin Hydrochloride",
      sku: "MED-METF-500",
      barcode: "8901001000042",
      categorySlug: "antidiabetics",
      strength: "500mg",
      dosageForm: "Tablet",
      manufacturer: "Merck",
      description: "First-line oral medication for type 2 diabetes.",
      unitPrice: "9.80",
      reorderLevel: 30,
      prescriptionRequired: true,
    },
    {
      name: "Zyrtec 10mg",
      genericName: "Cetirizine Hydrochloride",
      sku: "MED-CETI-010",
      barcode: "8901001000059",
      categorySlug: "respiratory-allergy",
      strength: "10mg",
      dosageForm: "Tablet",
      manufacturer: "Kenvue",
      description: "24-hour non-drowsy allergy symptom relief.",
      unitPrice: "8.25",
      reorderLevel: 20,
      prescriptionRequired: false,
    },
    {
      name: "Vitamin D3 2000 IU",
      genericName: "Cholecalciferol",
      sku: "MED-VITD-2000",
      barcode: "8901001000066",
      categorySlug: "vitamins-supplements",
      strength: "2000 IU",
      dosageForm: "Softgel",
      manufacturer: "NatureMade",
      description: "Supports bone, teeth, and immune health.",
      unitPrice: "11.50",
      reorderLevel: 25,
      prescriptionRequired: false,
    },
  ];

  for (const med of seedMedicines) {
    const categoryId = categoryBySlug.get(med.categorySlug);
    if (!categoryId) continue;

    await db
      .insert(medicines)
      .values({
        name: med.name,
        genericName: med.genericName,
        sku: med.sku,
        barcode: med.barcode,
        categoryId,
        strength: med.strength,
        dosageForm: med.dosageForm,
        manufacturer: med.manufacturer,
        description: med.description,
        unitPrice: med.unitPrice,
        reorderLevel: med.reorderLevel,
        prescriptionRequired: med.prescriptionRequired,
      })
      .onConflictDoNothing({ target: medicines.sku });
  }

  const allMedicines = await db.select().from(medicines);
  const medicineBySku = new Map(allMedicines.map((m) => [m.sku, m.id]));
  console.log(`Seeded ${seedMedicines.length} sample medicines.`);

  // 5. Seed inventory batches (with staggered expiry dates for FEFO & alert testing)
  const seedBatches = [
    // Two staggered batches for Paracetamol (FEFO test)
    {
      sku: "MED-PARA-500",
      supplierId: primarySupplierId,
      batchNumber: "PARA-2026-A",
      quantity: 80,
      initialQuantity: 100,
      purchasePrice: "2.40",
      expiryDate: addDays(45), // Expiring soon — should dispense first (FEFO)
      status: "active" as const,
    },
    {
      sku: "MED-PARA-500",
      supplierId: primarySupplierId,
      batchNumber: "PARA-2026-B",
      quantity: 150,
      initialQuantity: 150,
      purchasePrice: "2.35",
      expiryDate: addDays(365),
      status: "active" as const,
    },
    // Two staggered batches for Amoxicillin
    {
      sku: "MED-AMOX-500",
      supplierId: secondarySupplierId,
      batchNumber: "AMOX-2026-A",
      quantity: 40,
      initialQuantity: 60,
      purchasePrice: "6.80",
      expiryDate: addDays(25), // Expiring within 30 days
      status: "active" as const,
    },
    {
      sku: "MED-AMOX-500",
      supplierId: secondarySupplierId,
      batchNumber: "AMOX-2026-B",
      quantity: 90,
      initialQuantity: 90,
      purchasePrice: "6.50",
      expiryDate: addDays(280),
      status: "active" as const,
    },
    // Low-stock medicine (below reorder level of 30)
    {
      sku: "MED-AMLO-005",
      supplierId: primarySupplierId,
      batchNumber: "AMLO-2026-A",
      quantity: 12,
      initialQuantity: 50,
      purchasePrice: "9.10",
      expiryDate: addDays(210),
      status: "low_stock" as const,
    },
    {
      sku: "MED-METF-500",
      supplierId: primarySupplierId,
      batchNumber: "METF-2026-A",
      quantity: 120,
      initialQuantity: 120,
      purchasePrice: "5.20",
      expiryDate: addDays(300),
      status: "active" as const,
    },
    {
      sku: "MED-CETI-010",
      supplierId: secondarySupplierId,
      batchNumber: "CETI-2026-A",
      quantity: 65,
      initialQuantity: 80,
      purchasePrice: "4.10",
      expiryDate: addDays(180),
      status: "active" as const,
    },
    {
      sku: "MED-VITD-2000",
      supplierId: secondarySupplierId,
      batchNumber: "VITD-2026-A",
      quantity: 100,
      initialQuantity: 100,
      purchasePrice: "6.00",
      expiryDate: addDays(420),
      status: "active" as const,
    },
  ];

  for (const batch of seedBatches) {
    const medicineId = medicineBySku.get(batch.sku);
    if (!medicineId) continue;

    await db
      .insert(inventoryBatches)
      .values({
        medicineId,
        supplierId: batch.supplierId,
        batchNumber: batch.batchNumber,
        quantity: batch.quantity,
        initialQuantity: batch.initialQuantity,
        purchasePrice: batch.purchasePrice,
        expiryDate: batch.expiryDate,
        status: batch.status,
      })
      .onConflictDoNothing({
        target: [inventoryBatches.medicineId, inventoryBatches.batchNumber],
      });
  }
  console.log(`Seeded ${seedBatches.length} inventory batches.`);

  console.log("Database seed completed successfully.");
  console.log(
    `Default login password for seeded accounts: ${defaultPassword} (override via SEED_DEFAULT_PASSWORD).`,
  );
}

seed()
  .catch((error) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
