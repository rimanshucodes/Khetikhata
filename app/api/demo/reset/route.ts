import { NextResponse } from "next/server";
import { seedDatabase } from "@/prisma/seed";

export async function POST() {
  try {
    console.log("Resetting demo database...");
    await seedDatabase();
    return NextResponse.json({ success: true, message: "Demo dataset restored successfully" });
  } catch (error) {
    console.error("Demo reset error:", error);
    return NextResponse.json({ error: "Failed to reset demo dataset" }, { status: 500 });
  }
}
