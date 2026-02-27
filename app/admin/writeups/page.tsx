import { prisma } from "@/lib/db";

export default async function AdminWriteupsPage() {
  const writeups = await prisma.writeup.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <div>
      <h1 className="text-2xl font-bold">Writeups</h1>
      <div className="mt-4 space-y-3">
        {writeups.map((w) => (
          <article key={w.id} className="rounded-2xl border border-border p-4">
            <h2 className="font-semibold">{w.title}</h2>
            <p className="text-sm text-slate-500">{w.category} • {w.isPublic ? "Public" : "Private"}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
