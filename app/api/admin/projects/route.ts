import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/security/authz";
import { projectSchema } from "@/lib/validation/schemas";
import { rateLimit } from "@/lib/security/rate-limit";

export async function GET() {
  await requireAdmin();
  const data = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!rateLimit(`admin:projects:${session.user.email}`, 30, 60_000).ok)
    return NextResponse.json({ error: "Rate limited" }, { status: 429 });

  const parsed = projectSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const created = await prisma.project.create({ data: parsed.data });
  await prisma.auditLog.create({
    data: {
      actorId: session.user.id as string,
      action: "CREATE",
      entity: "Project",
      entityId: created.id,
      diff: parsed.data
    }
  });
  return NextResponse.json(created, { status: 201 });
}
