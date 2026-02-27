import { prisma } from "@/lib/db";

export default async function AdminAnalyticsPage() {
  const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const since30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [visits7, visits30, topPages, contactConversions] = await Promise.all([
    prisma.analyticsEvent.count({ where: { eventType: "page_view", createdAt: { gte: since7 } } }),
    prisma.analyticsEvent.count({ where: { eventType: "page_view", createdAt: { gte: since30 } } }),
    prisma.analyticsEvent.groupBy({ by: ["path"], _count: { path: true }, orderBy: { _count: { path: "desc" } }, take: 5 }),
    prisma.contactMessage.count({ where: { createdAt: { gte: since30 } } })
  ]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Privacy-first Analytics</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border p-4"><p className="text-sm text-slate-500">Total visits (7d)</p><p className="text-2xl font-semibold">{visits7}</p></div>
        <div className="rounded-2xl border border-border p-4"><p className="text-sm text-slate-500">Total visits (30d)</p><p className="text-2xl font-semibold">{visits30}</p></div>
        <div className="rounded-2xl border border-border p-4"><p className="text-sm text-slate-500">Contact conversion</p><p className="text-2xl font-semibold">{contactConversions}</p></div>
      </div>
      <div className="rounded-2xl border border-border p-4">
        <h2 className="font-semibold">Top pages</h2>
        <ul className="mt-2 space-y-1 text-sm">{topPages.map((p) => <li key={p.path}>{p.path} — {p._count.path}</li>)}</ul>
      </div>
    </div>
  );
}
