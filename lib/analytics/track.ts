import { prisma } from "@/lib/db";

export async function trackPageView(input: { path: string; referrer?: string; deviceType?: string }) {
  if (process.env.ANALYTICS_ENABLED === "false") return;
  await prisma.analyticsEvent.create({
    data: { path: input.path, eventType: "page_view", referrer: input.referrer, deviceType: input.deviceType }
  });
}
