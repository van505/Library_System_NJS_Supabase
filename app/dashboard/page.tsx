import Link from "next/link";
import { BOOKS, BORROW_RECORDS, RESERVATIONS } from "@/lib/mock-data";

const statCards = [
  { label: "Total Books", value: "1,842", icon: "📚", color: "#3b82f6", bg: "#eff6ff", change: "+12 this month" },
  { label: "Available", value: "1,254", icon: "✅", color: "#10b981", bg: "#ecfdf5", change: "68% of collection" },
  { label: "Borrowed", value: "588", icon: "📖", color: "#8b5cf6", bg: "#f5f3ff", change: "32% checked out" },
  { label: "Overdue", value: "14", icon: "⚠️", color: "#ef4444", bg: "#fef2f2", change: "Need attention" },
  { label: "Members", value: "324", icon: "👥", color: "#06b6d4", bg: "#ecfeff", change: "+8 this week" },
  { label: "Reservations", value: "42", icon: "🔖", color: "#f59e0b", bg: "#fffbeb", change: "Active queue" },
  { label: "Fines Pending", value: "₱1,240", icon: "💸", color: "#dc2626", bg: "#fef2f2", change: "Across 18 members" },
  { label: "Returns Today", value: "23", icon: "↩️", color: "#84cc16", bg: "#f7fee7", change: "So far today" },
];

const recentActivity = [
  { icon: "📖", text: "Maria Santos borrowed 'Data Structures & Algorithms'", time: "5 min ago", color: "#3b82f6" },
  { icon: "↩️", text: "Juan Cruz returned 'World History Essentials'", time: "23 min ago", color: "#10b981" },
  { icon: "🔖", text: "Lena Reyes reserved 'Artificial Intelligence Basics'", time: "1 hr ago", color: "#8b5cf6" },
  { icon: "⚠️", text: "Ben Garcia overdue on 'Economics 101' — 4 days", time: "2 hr ago", color: "#ef4444" },
  { icon: "📚", text: "New book added: 'Statistics & Probability'", time: "3 hr ago", color: "#f59e0b" },
  { icon: "👤", text: "New member registered: Ana Torres (STU-2024-004)", time: "4 hr ago", color: "#06b6d4" },
];

const quickActions = [
  { label: "Browse Catalog", icon: "📚", href: "/catalog", color: "from-blue-500 to-blue-600" },
  { label: "AI Book Finder", icon: "🤖", href: "/ai-assistant", color: "from-violet-500 to-violet-600" },
  { label: "Manage Books", icon: "📝", href: "/staff/manage-books", color: "from-emerald-500 to-emerald-600" },
  { label: "Borrow / Return", icon: "↔️", href: "/staff/borrow-return", color: "from-orange-500 to-orange-600" },
  { label: "View Reports", icon: "📊", href: "/admin/reports", color: "from-pink-500 to-pink-600" },
  { label: "Manage Users", icon: "👥", href: "/admin/manage-users", color: "from-slate-600 to-slate-700" },
];

const dueSoon = BORROW_RECORDS.filter(
  (r) => r.status === "active" || r.status === "overdue"
).slice(0, 4);

const popularBooks = BOOKS.filter((b) => b.rating >= 4).slice(0, 5);

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="animate-fadeIn">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, Admin User! 👋
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              {" — "}Here's what's happening in the library today.
            </p>
          </div>
          <Link
            href="/admin/reports"
            className="hidden items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors md:flex"
          >
            📊 View Full Report
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCards.map((s, i) => (
          <div
            key={s.label}
            className={`stat-card animate-fadeIn stagger-${Math.min(i + 1, 5)} rounded-xl border border-slate-200 bg-white p-4`}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                style={{ background: s.bg }}
              >
                {s.icon}
              </div>
              <span className="text-xs text-slate-400">{s.change}</span>
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="mt-0.5 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">⚡ Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {quickActions.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className={`book-card-hover flex items-center gap-3 rounded-xl bg-gradient-to-r ${a.color} p-3 text-white`}
                >
                  <span className="text-xl">{a.icon}</span>
                  <span className="text-xs font-semibold leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Due / Overdue */}
          <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">📅 Active Borrows</h2>
              <Link href="/transactions" className="text-xs font-medium text-blue-600 hover:underline">
                View all
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="pb-2 text-left text-xs font-medium text-slate-500">Book</th>
                    <th className="pb-2 text-left text-xs font-medium text-slate-500">Member</th>
                    <th className="pb-2 text-left text-xs font-medium text-slate-500">Due Date</th>
                    <th className="pb-2 text-left text-xs font-medium text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {dueSoon.map((r) => (
                    <tr key={r.id} className="table-row-hover">
                      <td className="py-2.5 pr-4 font-medium text-slate-800 max-w-[160px] truncate">{r.bookTitle}</td>
                      <td className="py-2.5 pr-4 text-slate-600">Member #{r.userId}</td>
                      <td className="py-2.5 pr-4 text-slate-600">{r.dueDate}</td>
                      <td className="py-2.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            r.status === "overdue"
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {r.status === "overdue" ? "⚠️ Overdue" : "✓ Active"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">🕐 Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div
                    className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-sm"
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

          {/* Popular Books */}
          <div className="animate-fadeIn rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-slate-900">🔥 Popular Books</h2>
            <div className="space-y-3">
              {popularBooks.map((book, i) => (
                <Link
                  key={book.id}
                  href={`/book/${book.id}`}
                  className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-slate-50 transition-colors group"
                >
                  <div
                    className="flex h-10 w-8 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white book-cover"
                    style={{ background: book.coverColor }}
                  >
                    {book.coverText}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {book.title}
                    </p>
                    <p className="text-xs text-slate-500">{book.author}</p>
                  </div>
                  <span className="text-xs text-amber-500">{"★".repeat(book.rating)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
