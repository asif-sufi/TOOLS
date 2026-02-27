import { prisma } from "@/lib/db";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
  return (
    <div>
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="p-3">Title</th><th>Category</th><th>Public</th></tr></thead>
          <tbody>{projects.map((p) => <tr key={p.id} className="border-t"><td className="p-3">{p.title}</td><td>{p.category}</td><td>{p.isPublic ? "Yes" : "No"}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
