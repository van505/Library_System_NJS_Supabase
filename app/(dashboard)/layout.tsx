import Link from "next/link";
import Sidebar from "@/components/layout/sidebar";

// ─────────────────────────────────────────────────────────────────────────────
// 🔧 DEV: Change this to test different role views.
//    Options: "student" | "staff" | "admin"
//    Replace with real Supabase session lookup in Phase 2.
// ─────────────────────────────────────────────────────────────────────────────
const mockRole: "student" | "staff" | "admin" = "student";

// Role-based display names and avatar initials for the top bar
const roleConfig = {
  student: { name: "Maria Santos", initials: "MS", email: "maria@school.edu" },
  staff: { name: "Carlo Librarian", initials: "CL", email: "carlo@library.edu" },
  admin: { name: "Admin User", initials: "AU", email: "admin@library.edu" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = roleConfig[mockRole];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role={mockRole} />

      {/* Main area */}
      <div
        className="flex flex-1 flex-col"
        style={{ marginLeft: "var(--sidebar-width)" }}
      >
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 backdrop-blur-sm px-6 shadow-sm">
          {/* Search */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                🔍
              </span>
              <input
                id="global-search"
                type="search"
                placeholder="Search books, authors, shelves…"
                className="h-8 w-72 rounded-full border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Role badge */}
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 capitalize">
              <span
                className={`h-2 w-2 rounded-full ${
                  mockRole === "admin"
                    ? "bg-violet-500"
                    : mockRole === "staff"
                    ? "bg-emerald-500"
                    : "bg-blue-500"
                }`}
              />
              {mockRole}
            </span>

            {/* Notifications */}
            <button
              id="notifications-btn"
              aria-label="Notifications"
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
            >
              🔔
              <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                3
              </span>
            </button>

            {/* User avatar */}
            <Link
              href="/profile"
              id="user-profile-link"
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 pl-2 pr-3 py-1 hover:bg-slate-100 transition-colors"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                {user.initials}
              </div>
              <span className="hidden sm:block text-xs font-medium text-slate-700">
                {user.name}
              </span>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <div className="animate-fadeIn">{children}</div>
        </main>
      </div>
    </div>
  );
}
