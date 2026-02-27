import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/security/authz";

let cachedProfile = {
  bio: "Penetration tester focused on secure web architecture and practical exploitation.",
  skills: ["Burp Suite", "Nuclei", "OWASP Testing Guide"],
  certifications: ["eJPT", "OSCP (in progress)"]
};

export async function GET() {
  await requireAdmin();
  return NextResponse.json(cachedProfile);
}

export async function PUT(req: Request) {
  await requireAdmin();
  const body = (await req.json()) as typeof cachedProfile;
  cachedProfile = body;
  return NextResponse.json(cachedProfile);
}
