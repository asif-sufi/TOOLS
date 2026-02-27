import { prisma } from "@/lib/db";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ where: { isPublic: true }, orderBy: { createdAt: "desc" } });

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-2 text-slate-500">Filter-ready cards for Web / Recon / Tools / Research.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wide text-teal-500">{project.category}</p>
            <h2 className="mt-2 text-xl font-semibold">{project.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{project.summary}</p>
            <p className="mt-3 text-sm"><strong>Security notes:</strong> {project.securityNotes ?? "N/A"}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {project.techTags.map((tag) => (
                <span key={tag} className="rounded-xl border px-2 py-1">{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
