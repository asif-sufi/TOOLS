import { prisma } from "@/lib/db";

export default async function AdminContactsPage() {
  const contacts = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 30 });
  return (
    <div>
      <h1 className="text-2xl font-bold">Contact Submissions</h1>
      <div className="mt-4 space-y-3">
        {contacts.map((m) => (
          <article key={m.id} className="rounded-2xl border border-border p-4">
            <p className="font-semibold">{m.name} ({m.email})</p>
            <p className="text-sm">{m.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
