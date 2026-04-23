import { AdminDashboardShell } from "@/components/admin/AdminDashboardShell";

export default function AdminSiteContentPage() {
  return (
    <AdminDashboardShell title="Site content">
      <div className="space-y-3">
        <div className="text-sm text-white/70">
          This will become the editor for:
        </div>
        <ul className="list-disc pl-5 text-sm text-white/65 space-y-1">
          <li>Home page hero + quick lists</li>
          <li>Why choose us cards</li>
          <li>Partners carousel assets</li>
          <li>News & events ticker items</li>
        </ul>
        <div className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 text-sm text-white/60">
          Wiring plan: add CI4 endpoints under `app/Controllers/Api.php` for `site-content`, then connect from Next.js via fetch.
        </div>
      </div>
    </AdminDashboardShell>
  );
}

