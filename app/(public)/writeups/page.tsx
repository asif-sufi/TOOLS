import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function WriteupsPage() {
  const writeups = await prisma.writeup.findMany({ where: { isPublic: true }, orderBy: { publishedAt: "desc" } });

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-bold">Writeups</h1>
      <div className="mt-8 space-y-4">
        {writeups.map((writeup) => (
          <article key={writeup.id} className="rounded-2xl border border-border p-5">
            <p className="text-xs uppercase tracking-wide text-teal-500">{writeup.category}</p>
            <h2 className="text-xl font-semibold"><Link href={`/writeups/${writeup.slug}`}>{writeup.title}</Link></h2>
            <p className="text-sm text-slate-500">{writeup.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
