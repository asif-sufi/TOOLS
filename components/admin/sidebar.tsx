import Link from "next/link";

const links = [
  ["/admin", "Dashboard"],
  ["/admin/projects", "Projects"],
  ["/admin/writeups", "Writeups"],
  ["/admin/profile", "Profile"],
  ["/admin/contacts", "Contacts"],
  ["/admin/analytics", "Analytics"]
];

export function AdminSidebar() {
  return (
    <aside className="w-full border-r border-border p-4 md:w-64">
      <h2 className="mb-4 font-semibold">Admin Panel</h2>
      <ul className="space-y-2 text-sm">
        {links.map(([href, label]) => (
          <li key={href}><Link className="block rounded-xl px-3 py-2 hover:bg-slate-200/50 dark:hover:bg-slate-700/40" href={href}>{label}</Link></li>
        ))}
      </ul>
    </aside>
  );
}
