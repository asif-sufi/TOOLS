export default function AdminProfilePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Profile CMS</h1>
      <p className="text-sm text-slate-500">Use /api/admin/profile for CRUD integration from this view.</p>
      <div className="rounded-2xl border border-border p-4">Editable sections: bio, skills, certifications, social links, timeline.</div>
    </div>
  );
}
