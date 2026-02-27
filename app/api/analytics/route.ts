import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { trackPageView } from "@/lib/analytics/track";
import { rateLimit } from "@/lib/security/rate-limit";

const schema = z.object({ path: z.string().min(1).max(120) });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`analytics:${ip}`, 40, 60_000).ok) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const userAgent = req.headers.get("user-agent") ?? "";
  const deviceType = /mobile/i.test(userAgent) ? "mobile" : "desktop";
  await trackPageView({
    path: parsed.data.path,
    referrer: req.headers.get("referer") ?? undefined,
    deviceType
  });

  return NextResponse.json({ ok: true });
}
