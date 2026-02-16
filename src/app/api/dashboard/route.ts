import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { ensureDbUser } from "@/lib/auth";

async function getAuthUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  await ensureDbUser(user);
  return user;
}

export async function GET(request: NextRequest) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = { userId: user.id };
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to);
  }

  const transactions = await prisma.transaction.findMany({
    where,
    include: { category: true },
    orderBy: { date: "desc" },
  });

  // Calculate summaries
  let totalIncome = 0;
  let totalExpense = 0;
  const categoryTotals: Record<string, { name: string; icon: string; color: string; total: number }> = {};
  const dailyTotals: Record<string, { date: string; income: number; expense: number }> = {};

  for (const t of transactions) {
    const amount = Number(t.amount);
    if (t.type === "income") {
      totalIncome += amount;
    } else {
      totalExpense += amount;
    }

    // Category breakdown (expenses only)
    if (t.type === "expense" && t.category) {
      const key = t.category.id;
      if (!categoryTotals[key]) {
        categoryTotals[key] = {
          name: t.category.name,
          icon: t.category.icon || "📦",
          color: t.category.color || "#6366f1",
          total: 0,
        };
      }
      categoryTotals[key].total += amount;
    }

    // Daily breakdown
    const dateKey = t.date.toISOString().split("T")[0];
    if (!dailyTotals[dateKey]) {
      dailyTotals[dateKey] = { date: dateKey, income: 0, expense: 0 };
    }
    if (t.type === "income") {
      dailyTotals[dateKey].income += amount;
    } else {
      dailyTotals[dateKey].expense += amount;
    }
  }

  const categoryBreakdown = Object.values(categoryTotals).sort((a, b) => b.total - a.total);
  const dailyData = Object.values(dailyTotals).sort((a, b) => a.date.localeCompare(b.date));

  return NextResponse.json({
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount: transactions.length,
    categoryBreakdown,
    dailyData,
    recentTransactions: transactions.slice(0, 5),
  });
}
