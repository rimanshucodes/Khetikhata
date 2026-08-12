import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "khetkhata-farmledger-hackathon-secret-key-2026";
const COOKIE_NAME = "khetkhata_auth_token";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: { userId: string; email: string; name: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): { userId: string; email: string; name: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string; name: string };
  } catch (err) {
    return null;
  }
}

export async function getCurrentUser(): Promise<{ id: string; name: string; email: string } | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) {
      // Default to demo user for seamless hackathon access if no cookie present
      const demoUser = await prisma.user.findUnique({
        where: { email: "demo@khetkhata.app" },
      });
      if (demoUser) {
        return { id: demoUser.id, name: demoUser.name, email: demoUser.email };
      }
      return null;
    }

    const decoded = verifyToken(token);
    if (!decoded) return null;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, name: true, email: true },
    });

    return user;
  } catch (error) {
    return null;
  }
}

export { COOKIE_NAME };
