import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { signToken, COOKIE_NAME } from "@/lib/auth";

export async function POST() {
  try {
    let demoUser = await prisma.user.findUnique({
      where: { email: "demo@khetkhata.app" },
    });

    if (!demoUser) {
      // If DB not seeded yet, seed it automatically
      const { seedDatabase } = await import("@/prisma/seed");
      await seedDatabase();
      demoUser = await prisma.user.findUnique({
        where: { email: "demo@khetkhata.app" },
      });
    }

    if (!demoUser) {
      return NextResponse.json({ error: "Demo user unavailable" }, { status: 500 });
    }

    const token = signToken({ userId: demoUser.id, email: demoUser.email, name: demoUser.name });

    const response = NextResponse.json({
      success: true,
      user: { id: demoUser.id, name: demoUser.name, email: demoUser.email },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Demo login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
