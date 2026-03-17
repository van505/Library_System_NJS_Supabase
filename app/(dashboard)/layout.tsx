"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/layout/sidebar";
import { useAuth } from "@/components/providers/AuthProvider";
import { useNotifications } from "@/lib/hooks/useNotifications";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, profile, loading, signOut } = useAuth();
  const { unreadCount } = useNotifications();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Derive the role from the current URL path prefix
  const role = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/staff")
      ? "staff"
      : "student";

  // Initials from full name
  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const displayName = profile?.full_name || user?.email || "User";

  const roleLabel =
    role === "admin" ? "Administrator" : role === "staff" ? "Library Staff" : "Student";

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Show loading state while auth is being checked
  if (loading) {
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
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        role={role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        userName={displayName}
        userEmail={user?.email || ""}
        userInitials={initials}
        roleLabel={roleLabel}
      />

      {/* Main area */}
      <div className="flex flex-1 flex-col sidebar-main-offset">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 backdrop-blur-sm px-4 sm:px-6 shadow-sm">
          {/* Left: Hamburger + Search */}
          <div className="flex items-center gap-3">
            {/* Hamburger — visible only on mobile */}
            <button
              id="sidebar-toggle"
              onClick={() => setSidebarOpen((v) => !v)}
              className="sidebar-hamburger flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              aria-label="Toggle sidebar"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="5" x2="17" y2="5" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="15" x2="17" y2="15" />
              </svg>
            </button>

            <div className="relative hidden sm:block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
              <input
                id="global-search"
                type="search"
                placeholder="Search books, authors, shelves…"
                className="h-8 w-64 rounded-full border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          {/* Right: notifications + avatar */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button
              id="notifications-btn"
              aria-label="Notifications"
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white notification-pulse">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {/* User avatar + Logout */}
            <div className="flex items-center gap-1.5">
              <Link
                href={`/${role}/profile`}
                id="user-profile-link"
                className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 pl-2 pr-3 py-1 hover:bg-slate-100 transition-colors"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                  {initials}
                </div>
                <span className="hidden sm:block text-xs font-medium text-slate-700">
                  {displayName}
                </span>
              </Link>
              <button
                id="logout-btn"
                onClick={async () => {
                  await signOut();
                  // Hard redirect — bypasses proxy session check on navigations
                  window.location.href = "/auth/login";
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
        <main className="flex-1 p-4 sm:p-6">
          <div className="animate-fadeIn">{children}</div>
        </main>
      </div>
    </div>
  );
}
