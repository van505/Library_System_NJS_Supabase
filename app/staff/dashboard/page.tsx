import { BORROW_RECORDS, RESERVATIONS, BOOKS } from "@/lib/mock-data";
import Link from "next/link";

export default function StaffDashboardPage() {
  const pending = BORROW_RECORDS.filter(r => r.status === "active" || r.status === "overdue");
  const overdue = BORROW_RECORDS.filter(r => r.status === "overdue");
  const pendingRes = RESERVATIONS.filter(r => r.status === "ready");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">🗂️ Staff Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Manage daily library operations and transactions.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Active Borrows", value: pending.length, icon: "📖", bg: "#eff6ff" },
          { label: "Overdue Items", value: overdue.length, icon: "⚠️", bg: "#fef2f2" },
          { label: "Ready for Pickup", value: pendingRes.length, icon: "✅", bg: "#ecfdf5" },
          { label: "Returns Today", value: 8, icon: "↩️", bg: "#f5f3ff" },
        ].map(s => (
          <div key={s.label} className="stat-card flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>{s.icon}</div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Process Borrow / Return", icon: "↔️", href: "/staff/borrow-return", color: "from-blue-500 to-blue-600" },
          { label: "Manage Books", icon: "📝", href: "/staff/manage-books", color: "from-violet-500 to-violet-600" },
          { label: "Reservations Queue", icon: "📬", href: "/staff/reservations", color: "from-orange-500 to-orange-600" },
          { label: "Browse Catalog", icon: "📚", href: "/catalog", color: "from-emerald-500 to-emerald-600" },
        ].map(a => (
          <Link key={a.label} href={a.href}
            className={`book-card-hover flex items-center gap-3 rounded-xl bg-gradient-to-r ${a.color} p-4 text-white`}
          >
            <span className="text-2xl">{a.icon}</span>
            <span className="text-sm font-semibold">{a.label}</span>
          </Link>
        ))}
      </div>

      {/* Overdue Alerts */}
      {overdue.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <h2 className="mb-3 font-semibold text-red-800">⚠️ Overdue Books — Immediate Action Required</h2>
          <div className="space-y-2">
            {overdue.map(r => (
              <div key={r.id} className="flex items-center justify-between rounded-lg bg-white p-3 border border-red-100">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{r.bookTitle}</p>
                  <p className="text-xs text-slack-500 text-slate-500">Member #{r.userId} · Due: {r.dueDate}</p>
                </div>
                {r.fine && <span className="text-sm font-bold text-red-600">₱{r.fine} fine</span>}
                <button className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">
                  Send Notice
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
