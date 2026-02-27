import { prisma } from "@/lib/db";

export default async function AdminDashboard() {
  const [projects, writeups, contacts] = await Promise.all([
    prisma.project.count(),
    prisma.writeup.count(),
    prisma.contactMessage.count()
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {["Projects", "Writeups", "Contacts"].map((label, idx) => (
          <article key={label} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-semibold">{[projects, writeups, contacts][idx]}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
