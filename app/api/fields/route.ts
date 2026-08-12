import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const fields = await prisma.field.findMany({
      where: { ownerId: user.id },
      include: {
        members: true,
        transactions: true,
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ fields });
  } catch (error) {
    console.error("GET fields error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { name, area, crop, members } = await req.json();

    if (!name || !area || area <= 0 || !crop) {
      return NextResponse.json({ error: "Name, area (>0), and crop are required" }, { status: 400 });
    }

    const field = await prisma.field.create({
      data: {
        name,
        ownerId: user.id,
        area: Number(area),
        areaUnit: "ACRE",
        crop,
        members: {
          create: [
            { name: user.name, email: user.email },
            ...(members || []).map((m: { name: string; email?: string }) => ({
              name: m.name,
              email: m.email || null,
            })),
          ],
        },
      },
      include: { members: true },
    });

    return NextResponse.json({ success: true, field });
  } catch (error) {
    console.error("POST field error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id, name, area, crop } = await req.json();

    if (!id || !area || area <= 0) {
      return NextResponse.json({ error: "Field ID and valid area (>0) are required" }, { status: 400 });
    }

    const existing = await prisma.field.findFirst({
      where: { id, ownerId: user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Field not found" }, { status: 404 });
    }

    const field = await prisma.field.update({
      where: { id },
      data: {
        name: name || existing.name,
        area: Number(area),
        crop: crop || existing.crop,
      },
    });

    return NextResponse.json({ success: true, field });
  } catch (error) {
    console.error("PUT field error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

