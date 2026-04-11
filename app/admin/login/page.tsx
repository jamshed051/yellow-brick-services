import Link from 'next/link';

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 text-slate-900">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-semibold mb-4">Admin Login</h1>
        <p className="mb-6 text-sm text-slate-600">
          This page is a placeholder. Implement your auth flow or redirect logic here.
        </p>
        <div className="space-y-4">
          <button
            type="button"
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-700"
          >
            Login with Admin Credentials
          </button>
        </div>
        <div className="mt-6 text-sm text-slate-500">
          <p>If you already have a session, go to the dashboard:</p>
          <Link href="/admin/dashboard" className="text-sky-600 hover:underline">
            /admin/dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
