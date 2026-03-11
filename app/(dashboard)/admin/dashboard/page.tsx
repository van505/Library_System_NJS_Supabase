import { BOOKS, USERS, BORROW_RECORDS, RESERVATIONS } from "@/lib/mock-data";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard – LibraryMS",
};

const totalStudents = USERS.filter((u) => u.role === "student").length;
const totalStaff = USERS.filter((u) => u.role === "staff").length;
const activeStudents = USERS.filter((u) => u.role === "student" && u.status === "active").length;
const totalBorrows = BORROW_RECORDS.filter((r) => r.status === "active").length;
const overdueCount = BORROW_RECORDS.filter((r) => r.status === "overdue").length;
const reservationsCount = RESERVATIONS.length;
const totalFines = BORROW_RECORDS.filter((r) => r.fine).reduce((sum, r) => sum + (r.fine ?? 0), 0);

const stats = [
  { label: "Total Books", value: BOOKS.length, icon: "📚", bg: "#eff6ff", color: "#3b82f6", href: "/staff/manage-books" },
  { label: "Total Students", value: totalStudents, icon: "👥", bg: "#ecfdf5", color: "#10b981", href: "/admin/manage-users" },
  { label: "Staff Members", value: totalStaff, icon: "🛡️", bg: "#f0fdf4", color: "#16a34a", href: "/admin/manage-staff" },
  { label: "Active Borrows", value: totalBorrows, icon: "📖", bg: "#f5f3ff", color: "#8b5cf6", href: "/transactions" },
  { label: "Overdue Items", value: overdueCount, icon: "⚠️", bg: "#fef2f2", color: "#ef4444", href: "/transactions" },
  { label: "Fines Pending", value: `₱${totalFines}`, icon: "💸", bg: "#fef2f2", color: "#dc2626", href: "/fines" },
];

const recentActivity = [
  { icon: "📖", text: "Maria Santos borrowed 'Data Structures & Algorithms'", time: "5 min ago", type: "borrow" },
  { icon: "➕", text: "New member registered: Ana Torres", time: "1 hr ago", type: "signup" },
  { icon: "⚠️", text: "Overdue alert: Ben Garcia — Economics 101 (4 days)", time: "2 hr ago", type: "overdue" },
  { icon: "📚", text: "Staff added 3 new books to Computer Science section", time: "3 hr ago", type: "add" },
  { icon: "💸", text: "Fine collected ₱25 from Juan Cruz", time: "4 hr ago", type: "fine" },
  { icon: "↩️", text: "Lena Reyes returned 'World History Essentials'", time: "5 hr ago", type: "return" },
];

const systemLog = [
  { action: "Library policy updated", by: "Admin User", time: "Yesterday 14:20", icon: "📜" },
  { action: "New staff account created: Carlo Librarian", by: "Admin User", time: "2 days ago", icon: "🛡️" },
  { action: "Fine rate changed to ₱10/day", by: "Admin User", time: "3 days ago", icon: "⚙️" },
  { action: "Database backup completed", by: "System", time: "4 days ago", icon: "💾" },
];

// Simulated monthly usage chart data (borrows per month)
const chartData = [
  { month: "Sep", value: 42 },
  { month: "Oct", value: 67 },
  { month: "Nov", value: 55 },
  { month: "Dec", value: 30 },
  { month: "Jan", value: 72 },
  { month: "Feb", value: 88 },
  { month: "Mar", value: 61 },
];
const maxVal = Math.max(...chartData.map((d) => d.value));

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">⚡ Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            System-wide overview and management tools.
          </p>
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
            className={`stat-card animate-fadeIn stagger-${Math.min(i + 1, 5)} flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-200 transition-colors shadow-sm`}
          >
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>
              {s.icon}
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* System Analytics + User Overview */}
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* Usage Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">📈 Library Usage (Last 7 Months)</h2>
            <span className="text-xs text-slate-500">Books borrowed per month</span>
          </div>
          <div className="flex items-end gap-3 h-40">
            {chartData.map((d) => {
              const heightPct = Math.round((d.value / maxVal) * 100);
              const isCurrent = d.month === "Mar";
              return (
                <div key={d.month} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-xs font-semibold text-slate-600">{d.value}</span>
                  <div className="flex w-full flex-col justify-end" style={{ height: "120px" }}>
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isCurrent
                          ? "bg-gradient-to-t from-blue-600 to-blue-400"
                          : "bg-gradient-to-t from-slate-300 to-slate-200"
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className={`text-xs font-medium ${isCurrent ? "text-blue-600" : "text-slate-500"}`}>
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Management Overview */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">👥 User Overview</h2>
          <div className="space-y-4">
            <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Students</p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{activeStudents}</p>
                  <p className="mt-0.5 text-xs text-slate-500">Active / {totalStudents} total</p>
                </div>
                <span className="text-3xl">🎓</span>
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-blue-100">
                <div
                  className="h-1.5 rounded-full bg-blue-500"
                  style={{ width: `${Math.round((activeStudents / totalStudents) * 100)}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Staff</p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{totalStaff}</p>
                  <p className="mt-0.5 text-xs text-slate-500">All active</p>
                </div>
                <span className="text-3xl">🛡️</span>
              </div>
            </div>

            <Link
              href="/admin/manage-users"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Manage All Users →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Activity + System Health */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">🕐 Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                <span className="text-base">{a.icon}</span>
                <div>
                  <p className="text-xs text-slate-700">{a.text}</p>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health + Admin Log */}
        <div className="space-y-6">
          {/* System Health */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">💻 System Health</h2>
            <div className="space-y-3">
              {[
                { label: "Database", status: "Operational", color: "text-emerald-600", dot: "bg-emerald-500" },
                { label: "Supabase Auth", status: "Operational", color: "text-emerald-600", dot: "bg-emerald-500" },
                { label: "File Storage", status: "Operational", color: "text-emerald-600", dot: "bg-emerald-500" },
                { label: "Email Service", status: "Degraded", color: "text-amber-600", dot: "bg-amber-500" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{s.label}</span>
                  <span className={`flex items-center gap-1.5 text-xs font-semibold ${s.color}`}>
                    <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Action Log */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">📋 Recent Admin Changes</h2>
            <div className="space-y-3">
              {systemLog.map((l, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-base">{l.icon}</span>
                  <div>
                    <p className="text-xs font-medium text-slate-800">{l.action}</p>
                    <p className="text-xs text-slate-400">{l.by} · {l.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Admin Quick Actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-slate-900">⚡ Admin Actions</h2>
        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Manage Users", icon: "👥", href: "/admin/manage-users", desc: "View, add, or suspend members" },
            { label: "Manage Staff", icon: "🛡️", href: "/admin/manage-staff", desc: "Assign roles and permissions" },
            { label: "View Reports", icon: "📊", href: "/admin/reports", desc: "Usage stats and analytics" },
            { label: "Library Policies", icon: "📜", href: "/admin/library-policies", desc: "Set fine rates and borrow rules" },
            { label: "System Settings", icon: "⚙️", href: "/admin/settings", desc: "Library info and configuration" },
            { label: "Manage Books", icon: "📝", href: "/staff/manage-books", desc: "Add, edit, or remove books" },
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
  );
}
