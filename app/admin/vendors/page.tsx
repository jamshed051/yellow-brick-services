export default function AdminVendorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold">Vendor Applications</h2>
        <p className="mt-2 text-slate-600">This page will display submitted vendor applications and management controls.</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <p className="text-slate-500">Vendor table UI is not yet implemented. Use the API at <code>/api/admin/vendors</code>.</p>
      </div>
    </div>
  );
}
