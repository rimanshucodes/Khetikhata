import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const fieldId = searchParams.get("fieldId");
    const crop = searchParams.get("crop");
    const seasonType = searchParams.get("seasonType");

    const where: any = { userId: user.id };
    if (fieldId) where.fieldId = fieldId;
    if (crop) where.crop = { equals: crop, mode: "insensitive" };
    if (seasonType) where.seasonType = seasonType.toUpperCase();

    const transactions = await prisma.transaction.findMany({
      where,
      orderBy: { date: "desc" },
      include: { field: true },
    });

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error("GET transactions error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { fieldId, type, category, amount, crop, seasonType, seasonYear, date, note, paidBy } = body;

    if (!amount || amount <= 0 || !category || !crop || !seasonType || !seasonYear) {
      return NextResponse.json({ error: "Missing required transaction fields" }, { status: 400 });
    }

    // Check if this transaction is unusual compared to user's history
    const historicalCatTxs = await prisma.transaction.findMany({
      where: { userId: user.id, category: category.toUpperCase() },
    });

    let isUnusual = false;
    if (historicalCatTxs.length >= 2) {
      const amounts = historicalCatTxs.map((t) => t.amount);
      const median = amounts.sort((a, b) => a - b)[Math.floor(amounts.length / 2)];
      if (amount >= median * 1.35) {
        isUnusual = true;
      }
    }

    const transaction = await prisma.transaction.create({
      data: {
        userId: user.id,
        fieldId: fieldId || null,
        type: type || "EXPENSE",
        category: category.toUpperCase(),
        amount: Number(amount),
        crop,
        seasonType: seasonType.toUpperCase(),
        seasonYear: Number(seasonYear),
        date: date ? new Date(date) : new Date(),
        note: note || null,
        paidBy: paidBy || user.name,
        isUnusual,
      },
    });

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error("POST transaction error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Transaction ID required" }, { status: 400 });

    const existing = await prisma.transaction.findFirst({
      where: { id, userId: user.id },
    });

    if (!existing) return NextResponse.json({ error: "Transaction not found" }, { status: 404 });

    await prisma.transaction.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE transaction error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
