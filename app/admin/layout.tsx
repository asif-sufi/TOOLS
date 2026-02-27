import { AdminSidebar } from "@/components/admin/sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
      <AdminSidebar />
      <section className="flex-1 p-6">{children}</section>
    </div>
  );
}
