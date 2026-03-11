"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type Role = "student" | "staff" | "admin" | null;

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

// ─── Nav definitions per role ─────────────────────────────────────────────────

const studentSections: NavSection[] = [
  {
    title: "Library",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: "🏠" },
      { href: "/catalog", label: "Catalog", icon: "📚" },
      { href: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
    ],
  },
  {
    title: "My Activity",
    items: [
      { href: "/my-books", label: "My Books", icon: "📖" },
      { href: "/reservations", label: "Reservations", icon: "🔖" },
      { href: "/fines", label: "Fines", icon: "💸" },
      { href: "/transactions", label: "Reading History", icon: "📋" },
    ],
  },
  {
    title: "Account",
    items: [
      { href: "/profile", label: "Profile", icon: "👤" },
    ],
  },
];

const staffSections: NavSection[] = [
  {
    title: "Operations",
    items: [
      { href: "/staff/dashboard", label: "Dashboard", icon: "🗂️" },
      { href: "/staff/manage-books", label: "Manage Books", icon: "📝" },
      { href: "/staff/borrow-return", label: "Borrow / Return", icon: "↔️" },
      { href: "/staff/reservations", label: "Reservations Queue", icon: "📬" },
    ],
  },
  {
    title: "Library",
    items: [
      { href: "/catalog", label: "Browse Catalog", icon: "📚" },
      { href: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
    ],
  },
  {
    title: "Account",
    items: [
      { href: "/profile", label: "Profile", icon: "👤" },
    ],
  },
];

const adminSections: NavSection[] = [
  {
    title: "Administration",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: "⚡" },
      { href: "/admin/manage-users", label: "Manage Users", icon: "👥" },
      { href: "/admin/manage-staff", label: "Manage Staff", icon: "🛡️" },
      { href: "/admin/reports", label: "Reports", icon: "📊" },
      { href: "/admin/library-policies", label: "Policies", icon: "📜" },
      { href: "/admin/settings", label: "Settings", icon: "⚙️" },
    ],
  },
  {
    title: "Management",
    items: [
      { href: "/staff/manage-books", label: "Manage Books", icon: "📝" },
      { href: "/staff/borrow-return", label: "Borrow / Return", icon: "↔️" },
    ],
  },
  {
    title: "Library",
    items: [
      { href: "/catalog", label: "Browse Catalog", icon: "📚" },
    ],
  },
];

// ─── Role config ──────────────────────────────────────────────────────────────

const roleConfig = {
  student: {
    name: "Maria Santos",
    initials: "MS",
    email: "maria@school.edu",
    badge: "Student",
    badgeColor: "bg-blue-500/20 text-blue-300",
    sections: studentSections,
  },
  staff: {
    name: "Carlo Librarian",
    initials: "CL",
    email: "carlo@library.edu",
    badge: "Library Staff",
    badgeColor: "bg-emerald-500/20 text-emerald-300",
    sections: staffSections,
  },
  admin: {
    name: "Admin User",
    initials: "AU",
    email: "admin@library.edu",
    badge: "Administrator",
    badgeColor: "bg-violet-500/20 text-violet-300",
    sections: adminSections,
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive =
    pathname === item.href ||
    (item.href !== "/" && item.href.length > 1 && pathname.startsWith(item.href));

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
        isActive
          ? "nav-active text-white"
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      }`}
    >
      <span className="text-base leading-none w-5 text-center">{item.icon}</span>
      <span>{item.label}</span>
      {isActive && (
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-300 badge-pulse" />
      )}
    </Link>
  );
}

function SidebarSection({ title, items }: NavSection) {
  return (
    <div className="space-y-0.5">
      <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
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
      <nav className="flex-1 px-3 py-3 space-y-1">
        {config ? (
          config.sections.map((section) => (
            <SidebarSection
              key={section.title}
              title={section.title}
              items={section.items}
            />
          ))
        ) : (
          /* Public / unauthenticated view */
          <SidebarSection
            title="Public"
            items={[
              { href: "/", label: "Home", icon: "🏠" },
              { href: "/catalog", label: "Browse Catalog", icon: "📚" },
              { href: "/auth/login", label: "Sign In", icon: "🔑" },
              { href: "/auth/register", label: "Register", icon: "✏️" },
            ]}
          />
        )}
      </nav>

      {/* User footer */}
      <div className="border-t border-slate-800 px-3 py-3">
        {config ? (
          <div className="space-y-2">
            {/* Role badge */}
            <div className={`mx-1 rounded-md px-2 py-1 text-center text-xs font-semibold ${config.badgeColor}`}>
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
                className="flex-shrink-0 text-slate-500 hover:text-red-400 transition-colors text-xs"
              >
                ⏻
              </Link>
            </div>
          </div>
        ) : (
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
