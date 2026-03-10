import { BOOKS, USERS, BORROW_RECORDS, RESERVATIONS } from "@/lib/mock-data";
import Link from "next/link";

const stats = [
  { label: "Total Books", value: BOOKS.length.toString(), icon: "📚", bg: "#eff6ff", color: "#3b82f6", href: "/staff/manage-books" },
  { label: "Total Members", value: USERS.filter(u => u.role === "student").length.toString(), icon: "👥", bg: "#ecfdf5", color: "#10b981", href: "/admin/manage-users" },
  { label: "Active Borrows", value: BORROW_RECORDS.filter(r => r.status === "active").length.toString(), icon: "📖", bg: "#f5f3ff", color: "#8b5cf6", href: "/transactions" },
  { label: "Overdue Items", value: BORROW_RECORDS.filter(r => r.status === "overdue").length.toString(), icon: "⚠️", bg: "#fef2f2", color: "#ef4444", href: "/transactions" },
  { label: "Reservations", value: RESERVATIONS.length.toString(), icon: "🔖", bg: "#fffbeb", color: "#f59e0b", href: "/staff/reservations" },
  { label: "Staff Members", value: USERS.filter(u => u.role === "staff").length.toString(), icon: "🛡️", bg: "#f0fdf4", color: "#16a34a", href: "/admin/manage-staff" },
];

const recentActivty = [
  { icon: "📖", text: "Maria Santos borrowed 'Data Structures & Algorithms'", time: "5 min ago", type: "borrow" },
  { icon: "➕", text: "New member registered: Ana Torres", time: "1 hr ago", type: "signup" },
  { icon: "⚠️", text: "Overdue alert: Ben Garcia — Economics 101 (4 days)", time: "2 hr ago", type: "overdue" },
  { icon: "📚", text: "Staff added 3 new books to Computer Science section", time: "3 hr ago", type: "add" },
  { icon: "💸", text: "Fine collected ₱25 from Juan Cruz", time: "4 hr ago", type: "fine" },
  { icon: "↩️", text: "Lena Reyes returned 'World History Essentials'", time: "5 hr ago", type: "return" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">⚡ Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">System-wide overview and management tools.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/reports" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            📊 Reports
          </Link>
          <Link href="/admin/settings" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
            ⚙️ Settings
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((s, i) => (
          <Link
            key={s.label}
            href={s.href}
            className={`stat-card animate-fadeIn stagger-${Math.min(i + 1, 5)} flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-200`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>
              {s.icon}
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold text-slate-900">🕐 Recent Activity</h2>
          <div className="space-y-3">
            {recentActivty.map((a, i) => (
              <div key={i} className="flex gap-3 py-1 border-b border-slate-50 last:border-0">
                <span className="text-base">{a.icon}</span>
                <div>
                  <p className="text-xs text-slate-700">{a.text}</p>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Admin Actions */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold text-slate-900">⚡ Admin Actions</h2>
          <div className="space-y-2">
            {[
              { label: "Manage Users", icon: "👥", href: "/admin/manage-users", desc: "View, add, or suspend members" },
              { label: "Manage Staff", icon: "🛡️", href: "/admin/manage-staff", desc: "Assign roles and permissions" },
              { label: "View Reports", icon: "📊", href: "/admin/reports", desc: "Usage stats and analytics" },
              { label: "Library Policies", icon: "📜", href: "/admin/library-policies", desc: "Set fine rates and borrow rules" },
              { label: "System Settings", icon: "⚙️", href: "/admin/settings", desc: "Library info and configuration" },
            ].map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="flex items-center gap-4 rounded-lg border border-slate-100 p-3 hover:border-blue-200 hover:bg-blue-50/50 transition-all group"
              >
                <span className="text-xl">{a.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">{a.label}</p>
                  <p className="text-xs text-slate-500">{a.desc}</p>
                </div>
                <span className="ml-auto text-slate-400 group-hover:text-blue-500">›</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
