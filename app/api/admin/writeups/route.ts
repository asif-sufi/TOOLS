import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/security/authz";
import { writeupSchema } from "@/lib/validation/schemas";

export async function GET() {
  await requireAdmin();
  const writeups = await prisma.writeup.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(writeups);
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  const parsed = writeupSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const writeup = await prisma.writeup.create({
    data: { ...parsed.data, publishedAt: parsed.data.isPublic ? new Date() : null }
  });

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id as string,
      action: "CREATE",
      entity: "Writeup",
      entityId: writeup.id,
      diff: parsed.data
    }
  });

  return NextResponse.json(writeup, { status: 201 });
}
