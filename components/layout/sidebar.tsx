"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Role = "student" | "staff" | "admin" | null;

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

// ─── Nav definitions per role ─────────────────────────────────────────────────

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

const staffNav: NavItem[] = [
  { href: "/staff/dashboard", label: "Dashboard", icon: "🗂️" },
  { href: "/staff/manage-books", label: "Manage Books", icon: "📝" },
  { href: "/staff/borrow-return", label: "Borrow / Return", icon: "↔️" },
  { href: "/staff/reservations", label: "Reservations Queue", icon: "📬" },
  { href: "/catalog", label: "Browse Catalog", icon: "📚" },
  { href: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
];

const adminNav: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "⚡" },
  { href: "/admin/manage-users", label: "Manage Users", icon: "👥" },
  { href: "/admin/manage-staff", label: "Manage Staff", icon: "🛡️" },
  { href: "/admin/reports", label: "Reports", icon: "📊" },
  { href: "/admin/library-policies", label: "Policies", icon: "📜" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
  { href: "/staff/manage-books", label: "Manage Books", icon: "📝" },
  { href: "/staff/borrow-return", label: "Borrow / Return", icon: "↔️" },
  { href: "/catalog", label: "Browse Catalog", icon: "📚" },
  { href: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
];

const publicNav: NavItem[] = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/catalog", label: "Browse Catalog", icon: "📚" },
  { href: "/auth/login", label: "Sign In", icon: "🔑" },
  { href: "/auth/register", label: "Register", icon: "✏️" },
];

const infoNav: NavItem[] = [
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/about", label: "About", icon: "ℹ️" },
  { href: "/contact", label: "Contact", icon: "✉️" },
];

// ─── Role config ──────────────────────────────────────────────────────────────

const roleConfig = {
  student: {
    name: "Maria Santos",
    initials: "MS",
    email: "maria@school.edu",
    badge: "Student",
    badgeColor: "bg-blue-500/20 text-blue-300",
    sections: [{ title: "Student", items: studentNav }, { title: "General", items: infoNav }],
  },
  staff: {
    name: "Carlo Librarian",
    initials: "CL",
    email: "carlo@library.edu",
    badge: "Library Staff",
    badgeColor: "bg-emerald-500/20 text-emerald-300",
    sections: [{ title: "Staff", items: staffNav }, { title: "General", items: infoNav }],
  },
  admin: {
    name: "Admin User",
    initials: "AU",
    email: "admin@library.edu",
    badge: "Administrator",
    badgeColor: "bg-violet-500/20 text-violet-300",
    sections: [
      { title: "Administration", items: adminNav },
      { title: "General", items: infoNav },
    ],
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive =
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href));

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

// ─── Main Sidebar ─────────────────────────────────────────────────────────────

export default function Sidebar({ role }: { role?: Role }) {
  const config = role ? roleConfig[role] : null;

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
        {config ? (
          config.sections.map((section) => (
            <NavSection
              key={section.title}
              title={section.title}
              items={section.items}
            />
          ))
        ) : (
          // Public / unauthenticated view
          <NavSection title="Public" items={publicNav} />
        )}
      </nav>

      {/* User footer */}
      <div className="border-t border-slate-800 px-3 py-3">
        {config ? (
          <div className="space-y-2">
            {/* Role badge */}
            <div className={`mx-2 rounded-md px-2 py-1 text-center text-xs font-semibold ${config.badgeColor}`}>
              {config.badge}
            </div>
            {/* User info + logout */}
            <div className="flex items-center gap-3 rounded-lg px-2 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-bold text-white shadow">
                {config.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-white">{config.name}</p>
                <p className="truncate text-xs text-slate-400">{config.email}</p>
              </div>
              <Link
                href="/auth/login"
                title="Sign out"
                className="text-slate-500 hover:text-red-400 transition-colors text-xs"
              >
                →
              </Link>
            </div>
          </div>
        ) : (
          // Unauthenticated footer
          <Link
            href="/auth/login"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
          >
            🔑 Sign In
          </Link>
        )}
      </div>
    </aside>
  );
}
