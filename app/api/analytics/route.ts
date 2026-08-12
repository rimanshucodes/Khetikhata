import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { computeDashboardAnalytics } from "@/lib/analytics";

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const seasonType = searchParams.get("seasonType") || "KHARIF";
    const seasonYear = Number(searchParams.get("seasonYear")) || 2025;
    const requestedFieldId = searchParams.get("fieldId");

    // Fetch user fields
    const fields = await prisma.field.findMany({
      where: { ownerId: user.id },
      orderBy: { createdAt: "asc" },
    });

    if (fields.length === 0) {
      return NextResponse.json({ error: "No farm fields found. Please create a field." }, { status: 400 });
    }

    const currentField = requestedFieldId
      ? fields.find((f) => f.id === requestedFieldId) || fields[0]
      : fields[0];

    // Fetch transactions
    const rawTransactions = await prisma.transaction.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
    });

    const transactions = rawTransactions.map((t) => ({
      ...t,
      fieldArea: currentField.area,
    }));

    // Fetch budgets
    const budgets = await prisma.budget.findMany({
      where: { userId: user.id },
    });

    const analytics = computeDashboardAnalytics(
      transactions,
      budgets,
      currentField,
      seasonType,
      seasonYear
    );

    return NextResponse.json({
      analytics,
      fields,
      currentField,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("GET analytics error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
