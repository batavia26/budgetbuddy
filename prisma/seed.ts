import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  { name: "Food & Dining", icon: "🍔", color: "#ef4444" },
  { name: "Transportation", icon: "🚗", color: "#f97316" },
  { name: "Shopping", icon: "🛍️", color: "#eab308" },
  { name: "Entertainment", icon: "🎬", color: "#22c55e" },
  { name: "Bills & Utilities", icon: "💡", color: "#3b82f6" },
  { name: "Health", icon: "🏥", color: "#8b5cf6" },
  { name: "Education", icon: "📚", color: "#06b6d4" },
  { name: "Travel", icon: "✈️", color: "#ec4899" },
  { name: "Groceries", icon: "🛒", color: "#14b8a6" },
  { name: "Income", icon: "💰", color: "#10b981" },
  { name: "Other", icon: "📦", color: "#6b7280" },
];

async function main() {
  console.log("Seeding default categories...");

  for (const cat of defaultCategories) {
    await prisma.category.upsert({
      where: { name_userId: { name: cat.name, userId: null as any } },
      update: {},
      create: { ...cat, isDefault: true },
    });
  }

  console.log("Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
