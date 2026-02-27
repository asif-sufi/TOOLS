import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/security/authz";

export async function GET() {
  await requireAdmin();
  const writeups = await prisma.writeup.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ writeups });
}
