"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

const studentNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/catalog", label: "Catalog", icon: "📚" },
  { href: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
  { href: "/my-books", label: "My Books", icon: "📖" },
  { href: "/reservations", label: "Reservations", icon: "🔖" },
  { href: "/favorites", label: "Favorites", icon: "❤️" },
  { href: "/fines", label: "Fines", icon: "💸" },
  { href: "/transactions", label: "Transactions", icon: "📋" },
];

const adminNav: NavItem[] = [
  { href: "/admin/dashboard", label: "Admin Dashboard", icon: "⚡" },
  { href: "/admin/manage-users", label: "Manage Users", icon: "👥" },
  { href: "/admin/manage-staff", label: "Manage Staff", icon: "🛡️" },
  { href: "/admin/reports", label: "Reports", icon: "📊" },
  { href: "/admin/library-policies", label: "Policies", icon: "📜" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
];

const staffNav: NavItem[] = [
  { href: "/staff/dashboard", label: "Staff Dashboard", icon: "🗂️" },
  { href: "/staff/manage-books", label: "Manage Books", icon: "📝" },
  { href: "/staff/borrow-return", label: "Borrow / Return", icon: "↔️" },
  { href: "/staff/reservations", label: "Reservations Queue", icon: "📬" },
];

const infoNav: NavItem[] = [
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/about", label: "About", icon: "ℹ️" },
  { href: "/contact", label: "Contact", icon: "✉️" },
];

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
        isActive
          ? "nav-active text-white"
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      }`}
    >
      <span className="text-base leading-none">{item.icon}</span>
      <span>{item.label}</span>
      {isActive && (
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-300 badge-pulse" />
      )}
    </Link>
  );
}

function NavSection({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div className="space-y-1">
      <p className="px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-500">
        {title}
      </p>
      {items.map((item) => (
        <NavLink key={item.href} item={item} />
      ))}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside
      className="sidebar-scroll fixed left-0 top-0 z-40 flex h-screen flex-col overflow-y-auto"
      style={{ width: "var(--sidebar-width)", background: "var(--sidebar-bg)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg shadow-lg">
          📚
        </div>
        <div>
          <p className="text-sm font-bold text-white leading-tight">LibraryMS</p>
          <p className="text-xs text-slate-400">School Library</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 px-3 py-4">
        <NavSection title="Student" items={studentNav} />
        <NavSection title="Administration" items={adminNav} />
        <NavSection title="Staff" items={staffNav} />
        <NavSection title="General" items={infoNav} />
      </nav>

      {/* User footer */}
      <div className="border-t border-slate-800 px-3 py-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-bold text-white shadow">
            AU
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">Admin User</p>
            <p className="truncate text-xs text-slate-400">admin@library.edu</p>
          </div>
          <Link href="/auth/login" className="text-slate-500 hover:text-slate-300 text-xs">
            →
          </Link>
        </div>
      </div>
    </aside>
  );
}
