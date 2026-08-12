import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function seedDatabase() {
  console.log("Cleaning existing demo data...");
  await prisma.fieldMember.deleteMany({});
  await prisma.budget.deleteMany({});
  await prisma.transaction.deleteMany({});
  await prisma.field.deleteMany({});
  await prisma.user.deleteMany({});

  console.log("Seeding demo user...");
  const passwordHash = await bcrypt.hash("demo1234", 10);
  
  const user = await prisma.user.create({
    data: {
      id: "demo-user-id",
      name: "Ramesh Kumar",
      email: "demo@khetkhata.app",
      passwordHash,
    },
  });

  console.log("Seeding fields...");
  const northPlot = await prisma.field.create({
    data: {
      id: "field-north-plot",
      name: "North Plot",
      ownerId: user.id,
      area: 2.1,
      areaUnit: "ACRE",
      crop: "Rice",
    },
  });

  const southPlot = await prisma.field.create({
    data: {
      id: "field-south-plot",
      name: "South Plot",
      ownerId: user.id,
      area: 1.5,
      areaUnit: "ACRE",
      crop: "Wheat",
    },
  });

  // Seed Field Members for shared expense demo
  await prisma.fieldMember.createMany({
    data: [
      { fieldId: northPlot.id, name: "Ramesh Kumar", email: "demo@khetkhata.app" },
      { fieldId: northPlot.id, name: "Suresh Kumar", email: "suresh@farm.net" },
    ],
  });

  console.log("Seeding transactions...");
  const transactionsData = [
    // --- KHARIF 2023 (North Plot, Rice, 2.0 Acres effectively) ---
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "SEEDS",
      amount: 7000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2023,
      date: new Date("2023-06-15"),
      note: "High-yield hybrid paddy seeds (25kg)",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 14200,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2023,
      date: new Date("2023-07-02"),
      note: "DAP & Urea initial application",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "LABOR",
      amount: 18000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2023,
      date: new Date("2023-07-20"),
      note: "Paddy transplantation labor charges",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "EQUIPMENT",
      amount: 5000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2023,
      date: new Date("2023-08-10"),
      note: "Tractor puddling & levelling rental",
    },

    // --- KHARIF 2024 (North Plot, Rice, 2.1 Acres) ---
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "SEEDS",
      amount: 7800,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2024,
      date: new Date("2024-06-12"),
      note: "Paddy seed treatment & nursery prep",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 15100,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2024,
      date: new Date("2024-07-05"),
      note: "NPK 12-32-16 and Zinc Sulphate",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "LABOR",
      amount: 19500,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2024,
      date: new Date("2024-07-22"),
      note: "Seasonal transplantation and weeding workers",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "EQUIPMENT",
      amount: 4500,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2024,
      date: new Date("2024-08-14"),
      note: "Paddy thresher & sprayer rental",
    },

    // --- KHARIF 2025 (North Plot, Rice, 2.1 Acres) --- FERTILIZER SPIKE & ANOMALY!
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "SEEDS",
      amount: 8600,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-06-10"),
      note: "Basmati Paddy seed bags",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 18500, // Large single transaction triggering anomaly!
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-07-01"),
      note: "Bulk premium NPK & micronutrients purchase",
      isUnusual: true,
      paidBy: "Ramesh Kumar",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 4300,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-08-05"),
      note: "Top dressing Urea application",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "LABOR",
      amount: 21000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-07-25"),
      note: "Harvesting & transplanting labor group payment",
    },
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "EXPENSE",
      category: "EQUIPMENT",
      amount: 6000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-09-02"),
      note: "Combine harvester rental fee",
    },

    // --- RABI 2023 (South Plot, Wheat, 1.5 Acres) ---
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "SEEDS",
      amount: 5500,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2023,
      date: new Date("2023-11-10"),
      note: "HD-2967 Wheat certified seed bags",
    },
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 9000,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2023,
      date: new Date("2023-11-25"),
      note: "Basal dressing Urea & Single Super Phosphate",
    },
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "LABOR",
      amount: 12000,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2023,
      date: new Date("2023-12-15"),
      note: "Sowing & weeding labor",
    },

    // --- RABI 2024 (South Plot, Wheat, 1.5 Acres) ---
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "SEEDS",
      amount: 6000,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2024,
      date: new Date("2024-11-12"),
      note: "Wheat seed bags season 2024",
    },
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "FERTILIZER",
      amount: 9800,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2024,
      date: new Date("2024-11-28"),
      note: "Urea and Potash purchase",
    },
    {
      userId: user.id,
      fieldId: southPlot.id,
      type: "EXPENSE",
      category: "LABOR",
      amount: 12500,
      crop: "Wheat",
      seasonType: "RABI",
      seasonYear: 2024,
      date: new Date("2024-12-18"),
      note: "Wheat harvesting labor",
    },

    // Sample Income Records
    {
      userId: user.id,
      fieldId: northPlot.id,
      type: "INCOME",
      category: "OTHER",
      amount: 85000,
      crop: "Rice",
      seasonType: "KHARIF",
      seasonYear: 2025,
      date: new Date("2025-10-15"),
      note: "Paddy crop sale at Mandi (45 Quintals)",
    },
  ];

  await prisma.transaction.createMany({
    data: transactionsData,
  });

  console.log("Seeding budgets for Kharif 2026...");
  await prisma.budget.createMany({
    data: [
      {
        userId: user.id,
        fieldId: northPlot.id,
        crop: "Rice",
        category: "FERTILIZER",
        seasonType: "KHARIF",
        seasonYear: 2026,
        amount: 18000, // Budget is 18k, but Forecast will be ~21.5k -> Risk alert!
      },
      {
        userId: user.id,
        fieldId: northPlot.id,
        crop: "Rice",
        category: "LABOR",
        seasonType: "KHARIF",
        seasonYear: 2026,
        amount: 22000,
      },
      {
        userId: user.id,
        fieldId: northPlot.id,
        crop: "Rice",
        category: "SEEDS",
        seasonType: "KHARIF",
        seasonYear: 2026,
        amount: 9000,
      },
      {
        userId: user.id,
        fieldId: northPlot.id,
        crop: "Rice",
        category: "EQUIPMENT",
        seasonType: "KHARIF",
        seasonYear: 2026,
        amount: 6000,
      },
    ],
  });

  console.log("Database successfully seeded for demo!");
}

if (require.main === module) {
  seedDatabase()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
