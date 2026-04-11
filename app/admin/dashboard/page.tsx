import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-semibold">Dashboard</h2>
        <p className="mt-2 text-slate-600">Use the sidebar links below to review applications and quote requests.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/admin/vendors" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-left shadow-sm hover:border-slate-300">
          <h3 className="text-xl font-medium">Vendor Applications</h3>
          <p className="mt-2 text-slate-600">View all incoming vendor applications.</p>
        </Link>
        <Link href="/admin/quotes" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-left shadow-sm hover:border-slate-300">
          <h3 className="text-xl font-medium">Quote Requests</h3>
          <p className="mt-2 text-slate-600">Review and manage quote form submissions.</p>
        </Link>
      </div>
    </div>
  );
}
