import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const budgets = await prisma.budget.findMany({
      where: { userId: user.id },
      include: { field: true },
    });

    return NextResponse.json({ budgets });
  } catch (error) {
    console.error("GET budgets error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { fieldId, crop, category, seasonType, seasonYear, amount } = await req.json();

    if (!category || !crop || !seasonType || !seasonYear || amount === undefined) {
      return NextResponse.json({ error: "Missing required budget fields" }, { status: 400 });
    }

    // Upsert budget for category, crop, seasonType, seasonYear
    const existing = await prisma.budget.findFirst({
      where: {
        userId: user.id,
        category: category.toUpperCase(),
        crop,
        seasonType: seasonType.toUpperCase(),
        seasonYear: Number(seasonYear),
      },
    });

    let budget;
    if (existing) {
      budget = await prisma.budget.update({
        where: { id: existing.id },
        data: { amount: Number(amount), fieldId: fieldId || null },
      });
    } else {
      budget = await prisma.budget.create({
        data: {
          userId: user.id,
          fieldId: fieldId || null,
          crop,
          category: category.toUpperCase(),
          seasonType: seasonType.toUpperCase(),
          seasonYear: Number(seasonYear),
          amount: Number(amount),
        },
      });
    }

    return NextResponse.json({ success: true, budget });
  } catch (error) {
    console.error("POST budget error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
