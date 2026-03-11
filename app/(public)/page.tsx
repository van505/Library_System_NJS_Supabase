import Link from "next/link";
import { BOOKS } from "@/lib/mock-data";

const stats = [
  { label: "Total Books", value: "1,842", icon: "📚", color: "#3b82f6", bg: "#eff6ff" },
  { label: "Active Members", value: "324", icon: "👥", color: "#10b981", bg: "#ecfdf5" },
  { label: "Books Borrowed", value: "156", icon: "📖", color: "#8b5cf6", bg: "#f5f3ff" },
  { label: "Available Now", value: "1,686", icon: "✅", color: "#f59e0b", bg: "#fffbeb" },
];

const features = [
  {
    icon: "🤖",
    title: "AI Book Locator",
    description: "Ask natural language questions to find any book, check its availability, and pinpoint exactly which shelf it's on.",
    href: "/ai-assistant",
    gradient: "from-blue-500 to-violet-600",
  },
  {
    icon: "📚",
    title: "Smart Catalog",
    description: "Browse thousands of books with advanced filters, real-time availability updates, and detailed book information.",
    href: "/catalog",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: "🔖",
    title: "Reservations",
    description: "Reserve books that are currently borrowed. Get notified when they become available for pickup.",
    href: "/reservations",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: "📊",
    title: "My Dashboard",
    description: "Track your borrowed books, due dates, reading history, fines, and personal stats all in one place.",
    href: "/dashboard",
    gradient: "from-pink-500 to-rose-600",
  },
];

const steps = [
  { step: "01", title: "Browse or Search", desc: "Find books using the catalog or ask the AI assistant for help.", icon: "🔍" },
  { step: "02", title: "Reserve or Borrow", desc: "Reserve books online or borrow them at the library counter.", icon: "📖" },
  { step: "03", title: "Return on Time", desc: "Return before the due date to avoid fines. Renew if you need more time.", icon: "🕐" },
];

export default function Home() {
  const featuredBooks = BOOKS.filter((b) => b.rating === 5).slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden rounded-2xl p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
            <span className="badge-pulse h-2 w-2 rounded-full bg-blue-400"></span>
            School Library Management System
          </div>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl">
            Your Gateway to{" "}
            <span className="gradient-text">Knowledge</span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-300">
            Discover, borrow, and manage books with ease. Powered by an AI assistant
            that can find any book on any shelf in seconds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-500 transition-all hover:shadow-blue-500/25 hover:shadow-xl"
            >
              📚 Browse Catalog
            </Link>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-all"
            >
              🤖 Ask AI Assistant
            </Link>
          </div>
        </div>

        {/* Decorative circles */}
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

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`stat-card animate-fadeIn stagger-${i + 1} rounded-xl border border-slate-200 bg-white p-5`}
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

      {/* Features */}
      <section>
        <h2 className="mb-6 text-xl font-bold text-slate-900">What you can do</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Link
              key={f.title}
              href={f.href}
              className={`book-card-hover animate-fadeIn stagger-${i + 1} group block rounded-xl border border-slate-200 bg-white p-5 hover:border-transparent`}
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.gradient} text-2xl shadow-lg`}
              >
                {f.icon}
              </div>
              <h3 className="mb-2 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">{f.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Books */}
      <section>
        <div className="mb-6 flex items-center justify-between">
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
              className="book-card-hover group block overflow-hidden rounded-xl border border-slate-200 bg-white"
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

      {/* How it works */}
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8">
        <h2 className="mb-8 text-center text-xl font-bold text-white">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20 text-2xl border border-blue-500/20">
                {s.icon}
              </div>
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-blue-400">{s.step}</div>
              <h3 className="mb-2 font-semibold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
