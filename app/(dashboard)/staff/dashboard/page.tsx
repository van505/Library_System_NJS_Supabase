import { BORROW_RECORDS, RESERVATIONS, BOOKS } from "@/lib/mock-data";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff Dashboard – LibraryMS",
};

const activeRecords = BORROW_RECORDS.filter((r) => r.status === "active" || r.status === "overdue");
const overdueRecords = BORROW_RECORDS.filter((r) => r.status === "overdue");
const pendingReservations = RESERVATIONS.filter((r) => r.status === "ready" || r.status === "pending");
const readyReservations = RESERVATIONS.filter((r) => r.status === "ready");

const activityFeed = [
  { icon: "↩️", text: "Maria Santos returned 'Introduction to Programming'", time: "2 min ago", type: "return", color: "#10b981" },
  { icon: "📖", text: "Juan Cruz checked out 'Advanced Mathematics'", time: "14 min ago", type: "borrow", color: "#3b82f6" },
  { icon: "🔖", text: "Lena Reyes reservation approved — 'Statistics'", time: "45 min ago", type: "reserve", color: "#8b5cf6" },
  { icon: "↩️", text: "Ana Torres returned 'Economics 101'", time: "1 hr ago", type: "return", color: "#10b981" },
  { icon: "📖", text: "Ben Garcia checked out 'Human Biology'", time: "2 hr ago", type: "borrow", color: "#3b82f6" },
  { icon: "📚", text: "Staff added 2 copies of 'Physics: The Universe'", time: "3 hr ago", type: "add", color: "#f59e0b" },
];

export default function StaffDashboardPage() {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🗂️ Staff Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage daily library operations and transactions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/staff/borrow-return"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            ↔️ Process Transaction
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Active Borrows", value: activeRecords.length, icon: "📖", bg: "#eff6ff", color: "#3b82f6", href: "/transactions" },
          { label: "Overdue Items", value: overdueRecords.length, icon: "⚠️", bg: "#fef2f2", color: "#ef4444", href: "/transactions" },
          { label: "Ready for Pickup", value: readyReservations.length, icon: "✅", bg: "#ecfdf5", color: "#10b981", href: "/staff/reservations" },
          { label: "Returns Today", value: 8, icon: "↩️", bg: "#f5f3ff", color: "#8b5cf6", href: "/transactions" },
        ].map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="stat-card flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-200 transition-colors shadow-sm"
          >
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>
              {s.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
        {[
          { label: "Process Borrow / Return", icon: "↔️", href: "/staff/borrow-return", color: "from-blue-500 to-blue-600" },
          { label: "Manage Books", icon: "📝", href: "/staff/manage-books", color: "from-violet-500 to-violet-600" },
          { label: "Reservations Queue", icon: "📬", href: "/staff/reservations", color: "from-orange-500 to-orange-600" },
          { label: "Browse Catalog", icon: "📚", href: "/catalog", color: "from-emerald-500 to-emerald-600" },
        ].map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className={`book-card-hover flex items-center gap-3 rounded-xl bg-gradient-to-r ${a.color} p-4 text-white`}
          >
            <span className="text-2xl">{a.icon}</span>
            <span className="text-sm font-semibold leading-tight">{a.label}</span>
          </Link>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Activity Feed */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">🕐 Activity Feed</h2>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 badge-pulse" />
              Live
            </span>
          </div>
          <div className="space-y-3">
            {activityFeed.map((a, i) => (
              <div key={i} className="flex gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                <div
                  className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-base"
                  style={{ background: a.color + "20" }}
                >
                  {a.icon}
                </div>
                <div>
                  <p className="text-xs leading-relaxed text-slate-700">{a.text}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Actions */}
        <div className="space-y-5">
          {/* Reservations Pending Approval */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">📬 Pending Reservations</h2>
              <Link href="/staff/reservations" className="text-xs font-medium text-blue-600 hover:underline">
                See all
              </Link>
            </div>
            <div className="space-y-2">
              {pendingReservations.slice(0, 3).map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-800">{r.bookTitle}</p>
                    <p className="text-xs text-slate-500">Member #{r.userId} · Queue #{r.queuePosition}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="rounded-lg bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors">
                      ✓ Approve
                    </button>
                    <button className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Overdue Alerts */}
          {overdueRecords.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
              <h2 className="mb-3 font-semibold text-red-800">⚠️ Overdue — Action Required</h2>
              <div className="space-y-2">
                {overdueRecords.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-lg bg-white border border-red-100 p-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{r.bookTitle}</p>
                      <p className="text-xs text-slate-500">Member #{r.userId} · Due: {r.dueDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {r.fine && <span className="text-sm font-bold text-red-600">₱{r.fine}</span>}
                      <button className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700 transition-colors">
                        Notice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
