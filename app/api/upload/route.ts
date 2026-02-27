import { NextResponse } from "next/server";
import { validateImage } from "@/lib/security/upload";
import { requireAdmin } from "@/lib/security/authz";

export async function POST(req: Request) {
  await requireAdmin();
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  await validateImage(file);

  return NextResponse.json({ ok: true, note: "Connect object storage in production" });
}
