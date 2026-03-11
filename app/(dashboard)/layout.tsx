"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Sidebar, { type Role } from "@/components/layout/sidebar";

// ─────────────────────────────────────────────────────────────────────────────
// 🔧 DEV: mockRole toggle — switch between student / staff / admin in the header.
//    Replace with real Supabase session lookup in Phase 2.
// ─────────────────────────────────────────────────────────────────────────────

const ROLE_HOME: Record<string, string> = {
  student: "/dashboard",
  staff: "/staff/dashboard",
  admin: "/admin/dashboard",
};

const ROLE_META: Record<string, { label: string; dot: string; initials: string; name: string }> = {
  student: { label: "Student", dot: "bg-blue-500", initials: "MS", name: "Maria Santos" },
  staff: { label: "Staff", dot: "bg-emerald-500", initials: "CL", name: "Carlo Librarian" },
  admin: { label: "Admin", dot: "bg-violet-500", initials: "AU", name: "Admin User" },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mockRole, setMockRole] = useState<Role>("student");
  const [rolePickerOpen, setRolePickerOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [sessionName, setSessionName] = useState("");

  // Auth guard + persist role in localStorage
  useEffect(() => {
    const session = localStorage.getItem("mockSession");
    if (!session) {
      router.replace("/auth/login");
      return;
    }
    try {
      const parsed = JSON.parse(session);
      if (parsed?.name) setSessionName(parsed.name);
      if (parsed?.role && ["student", "staff", "admin"].includes(parsed.role)) {
        setMockRole(parsed.role as Role);
        localStorage.setItem("mockRole", parsed.role);
      }
    } catch {
      router.replace("/auth/login");
      return;
    }
    // Also respect any existing mockRole override
    const saved = localStorage.getItem("mockRole") as Role;
    if (saved && ["student", "staff", "admin"].includes(saved)) {
      setMockRole(saved);
    }
    setAuthChecked(true);
  }, [router]);

  function switchRole(role: Role) {
    if (!role) return;
    setMockRole(role);
    localStorage.setItem("mockRole", role);
    // Update session role too
    const session = localStorage.getItem("mockSession");
    if (session) {
      try {
        const parsed = JSON.parse(session);
        localStorage.setItem("mockSession", JSON.stringify({ ...parsed, role }));
      } catch { /* ignore */ }
    }
    setRolePickerOpen(false);
    router.push(ROLE_HOME[role]);
  }

  const meta = mockRole ? ROLE_META[mockRole] : ROLE_META.student;

  // Don't render the dashboard until auth is confirmed
  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-500" />
          <p className="text-sm">Loading…</p>
        </div>
      </div>
    );
  }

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
          {/* Left: Search */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
              <input
                id="global-search"
                type="search"
                placeholder="Search books, authors, shelves…"
                className="h-8 w-64 rounded-full border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          {/* Right: Dev toggle + notifications + avatar */}
          <div className="flex items-center gap-3">
            {/* ── DEV role switcher ── */}
            <div className="relative">
              <button
                id="mock-role-toggle"
                onClick={() => setRolePickerOpen((v) => !v)}
                className="hidden sm:flex items-center gap-2 rounded-full border border-dashed border-amber-400/60 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100 transition-colors"
                title="DEV: Switch role to test different views"
              >
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">DEV</span>
                <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                {meta.label}
                <span className="text-amber-500">▾</span>
              </button>

              {rolePickerOpen && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setRolePickerOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 z-20 w-44 rounded-xl border border-slate-200 bg-white py-1 shadow-lg animate-scaleIn">
                    <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      Switch Role
                    </p>
                    {(["student", "staff", "admin"] as Role[]).map((r) => {
                      if (!r) return null;
                      const m = ROLE_META[r];
                      return (
                        <button
                          key={r}
                          id={`role-option-${r}`}
                          onClick={() => switchRole(r)}
                          className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-50 ${
                            mockRole === r ? "text-blue-600" : "text-slate-700"
                          }`}
                        >
                          <span className={`h-2 w-2 rounded-full ${m.dot}`} />
                          {m.label}
                          {mockRole === r && <span className="ml-auto text-blue-600">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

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

            {/* User avatar + Logout */}
            <div className="flex items-center gap-1.5">
              <Link
                href="/profile"
                id="user-profile-link"
                className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 pl-2 pr-3 py-1 hover:bg-slate-100 transition-colors"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                  {meta.initials}
                </div>
                <span className="hidden sm:block text-xs font-medium text-slate-700">
                  {sessionName || meta.name}
                </span>
              </Link>
              <button
                id="logout-btn"
                onClick={() => {
                  localStorage.removeItem("mockSession");
                  localStorage.removeItem("mockRole");
                  router.push("/auth/login");
                }}
                title="Sign out"
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors text-sm"
              >
                🚪
              </button>
            </div>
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
