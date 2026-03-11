import Link from "next/link";
import { BOOKS } from "@/lib/mock-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LibraryMS – School Library Management System",
  description: "Browse our catalog, ask the AI assistant, and manage your library account. Your gateway to knowledge.",
};

const stats = [
  { label: "Total Books", value: "1,842", icon: "📚", color: "#3b82f6", bg: "#eff6ff" },
  { label: "Active Members", value: "324", icon: "👥", color: "#10b981", bg: "#ecfdf5" },
  { label: "Books Borrowed", value: "156", icon: "📖", color: "#8b5cf6", bg: "#f5f3ff" },
  { label: "Available Now", value: "1,686", icon: "✅", color: "#f59e0b", bg: "#fffbeb" },
];

export default function Home() {
  const featuredBooks = BOOKS.filter((b) => b.rating === 5).slice(0, 4);

  return (
    <div className="space-y-12">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden rounded-2xl px-8 py-14 md:px-14">
        <div className="relative z-10 max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
            <span className="badge-pulse h-2 w-2 rounded-full bg-blue-400"></span>
            School Library Management System
          </div>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl">
            Your Gateway to{" "}
            <span className="gradient-text">Knowledge</span>
          </h1>
          <p className="mb-8 text-base leading-relaxed text-slate-300">
            Discover, borrow, and manage books with ease. Our AI assistant can
            find any book on any shelf in seconds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/catalog"
              id="hero-browse-catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-500 transition-all hover:shadow-blue-500/25 hover:shadow-xl"
            >
              📚 Browse Catalog
            </Link>
            <Link
              href="/ai-assistant"
              id="hero-ai-assistant"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              🤖 Ask AI Assistant
            </Link>
          </div>
        </div>

        {/* Decorative */}
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-16 right-32 h-48 w-48 rounded-full bg-violet-600/10 blur-2xl" />
        <div className="absolute right-8 top-8 hidden md:block">
          <div className="grid grid-cols-2 gap-2 opacity-60">
            {["📚", "📖", "✏️", "🔬", "🌍", "🎨", "🔢", "🧪"].map((e, i) => (
              <div
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-xl backdrop-blur-sm border border-white/10"
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`stat-card animate-fadeIn stagger-${i + 1} rounded-xl border border-slate-200 bg-white p-5 shadow-sm`}
          >
            <div
              className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl text-xl"
              style={{ background: s.bg }}
            >
              {s.icon}
            </div>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      {/* ── Two-column CTAs ──────────────────────────────────────── */}
      <section className="grid gap-4 md:grid-cols-2">
        <Link
          href="/catalog"
          id="cta-catalog"
          className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-300 hover:shadow-md transition-all book-card-hover"
        >
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-3xl shadow">
            📚
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              Browse the Catalog
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Search thousands of books with filters, real-time availability, and shelf locations.
            </p>
          </div>
          <span className="ml-auto text-slate-300 group-hover:text-blue-400 text-xl">›</span>
        </Link>

        <Link
          href="/ai-assistant"
          id="cta-ai-assistant"
          className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all book-card-hover"
        >
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-3xl shadow">
            🤖
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
              Ask the AI Assistant
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Ask natural language questions to find any book and pinpoint its exact shelf.
            </p>
          </div>
          <span className="ml-auto text-slate-300 group-hover:text-violet-400 text-xl">›</span>
        </Link>
      </section>

      {/* ── Featured Books ───────────────────────────────────────── */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">⭐ Highly Rated Books</h2>
          <Link href="/catalog" className="text-sm font-medium text-blue-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => (
            <Link
              href={`/book/${book.id}`}
              key={book.id}
              className="book-card-hover group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div
                className="flex h-28 items-center justify-center text-4xl font-bold text-white/90 book-cover"
                style={{ background: book.coverColor }}
              >
                {book.coverText}
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-blue-600">{book.genre}</p>
                <h3 className="mt-1 text-sm font-semibold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">by {book.author}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-amber-500">{"★".repeat(book.rating)}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      book.availableCopies > 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {book.availableCopies > 0 ? `${book.availableCopies} available` : "Borrowed"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Sign-in CTA ──────────────────────────────────────────── */}
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-center">
        <div className="mx-auto max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3">For Students & Staff</p>
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Borrow?</h2>
          <p className="text-sm leading-relaxed text-slate-400 mb-6">
            Sign in with your school account to borrow books, make reservations,
            track due dates, and view your reading history.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/auth/login"
              id="landing-sign-in"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/30"
            >
              🔑 Sign In
            </Link>
            <Link
              href="/auth/register"
              id="landing-register"
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all"
            >
              ✏️ Register
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
