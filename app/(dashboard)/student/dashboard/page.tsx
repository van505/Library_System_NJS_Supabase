"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers/AuthProvider";

const TODAY = new Date();

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

// ── Types ─────────────────────────────────────────────────────────────────────
type BorrowRecord = {
  id: string;
  status: string;
  due_date: string;
  books: { title: string } | null;
};

type Reservation = {
  id: string;
  status: string;
  expiry_date: string;
  queue_position: number;
  books: { title: string } | null;
};

type Stats = {
  borrowedCount: number;
  reservationCount: number;
  finesTotal: number;
};

type RecommendedBook = {
  id: number;
  title: string;
  cover_color: string;
  cover_text: string;
  rating: number | null;
  available_copies: number;
  authors: { name: string } | null;
  categories: { name: string } | null;
};

// ── Main Component ────────────────────────────────────────────────────────────
export default function StudentDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ borrowedCount: 0, reservationCount: 0, finesTotal: 0 });
  const [activeBooks, setActiveBooks] = useState<BorrowRecord[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [recommended, setRecommended] = useState<RecommendedBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  useEffect(() => {
    if (!user) return;

    async function fetchDashboardData() {
      const supabase = createClient();

      // Run all queries in parallel
      const [borrowRes, reservationRes, finesRes, recommendedRes] = await Promise.all([
        supabase
          .from("borrow_records")
          .select("id, status, due_date, books(title)")
          .eq("user_id", user!.id)
          .in("status", ["borrowed", "overdue"]),

        supabase
          .from("reservations")
          .select("id, status, expiry_date, queue_position, books(title)")
          .eq("user_id", user!.id)
          .eq("status", "pending"),

        supabase
          .from("fines")
          .select("amount")
          .eq("user_id", user!.id)
          .eq("status", "unpaid"),

        supabase
          .from("books")
          .select("id, title, cover_color, cover_text, rating, available_copies, authors(name), categories(name)")
          .gte("rating", 4)
          .order("rating", { ascending: false, nullsFirst: false })
          .order("available_copies", { ascending: false })
          .limit(4),
      ]);

      const borrows = ((borrowRes.data ?? []) as unknown as BorrowRecord[]).filter(Boolean);
      const resrv = ((reservationRes.data ?? []) as unknown as Reservation[]).filter(Boolean);
      const fineRows = (finesRes.data ?? []) as { amount: number | string | null }[];
      const finesTotal = fineRows.reduce((sum, f) => sum + (f.amount == null ? 0 : Number(f.amount)), 0);
      const recBooks = (recommendedRes.data ?? []) as unknown as RecommendedBook[];

      setActiveBooks(borrows);
      setReservations(resrv);
      setRecommended(recBooks);
      setStats({
        borrowedCount: borrows.length,
        reservationCount: resrv.length,
        finesTotal,
      });
      setLoading(false);
    }

    fetchDashboardData();
  }, [user]);

  // Books due within the next 3 days
  const dueSoon = activeBooks.filter((r) => {
    const due = new Date(r.due_date);
    const diffDays = Math.ceil((due.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  });

  async function renewBook(record: BorrowRecord) {
    const supabase = createClient();
    const newDue = new Date(record.due_date);
    newDue.setDate(newDue.getDate() + 14);
    const newDueStr = newDue.toISOString().slice(0, 10);

    const { error } = await supabase
      .from("borrow_records")
      .update({ due_date: newDueStr, status: "borrowed" })
      .eq("id", record.id);

    if (!error) {
      setActiveBooks((prev) =>
        prev.map((r) => r.id === record.id ? { ...r, due_date: newDueStr, status: "borrowed" } : r)
      );
      showToast(`"${record.books?.title ?? "book"}" renewed until ${newDueStr}.`);
    }
  }

  const quickActions = [
    { label: "Browse Catalog", icon: "📚", href: "/catalog", color: "from-blue-500 to-blue-600" },
    { label: "AI Assistant", icon: "🤖", href: "/ai-assistant", color: "from-violet-500 to-violet-600" },
    { label: "Reservations", icon: "🔖", href: "/student/reservations", color: "from-orange-400 to-orange-500" },
    { label: "Pay Fines", icon: "💸", href: "/student/fines", color: "from-red-500 to-red-600" },
    { label: "My Books", icon: "📖", href: "/student/my-books", color: "from-emerald-500 to-emerald-600" },
    { label: "History", icon: "📋", href: "/student/transactions", color: "from-pink-500 to-rose-500" },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back! 👋</h1>
          <p className="mt-1 text-sm text-slate-500">
            {TODAY.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            {" — "}Here&apos;s your reading summary.
          </p>
        </div>
        <Link
          href="/student/my-books"
          className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
        >
          📖 My Books
        </Link>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm animate-pulse">
              <div className="h-11 w-11 rounded-xl bg-slate-100" />
              <div className="space-y-2">
                <div className="h-6 w-12 rounded bg-slate-100" />
                <div className="h-4 w-24 rounded bg-slate-100" />
              </div>
            </div>
          ))
        ) : (
          [
            { label: "Books Borrowed", value: stats.borrowedCount, icon: "📖", bg: "#eff6ff", href: "/student/my-books" },
            { label: "Reservations", value: stats.reservationCount, icon: "🔖", bg: "#fffbeb", href: "/student/reservations" },
            { label: "Fines Due", value: `₱${stats.finesTotal}`, icon: "💸", bg: stats.finesTotal > 0 ? "#fef2f2" : "#ecfdf5", href: "/student/fines" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="stat-card flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-200 transition-colors shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>{s.icon}</div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </Link>
          ))
        )}
      </section>

      {/* Quick Actions */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold text-slate-800">⚡ Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {quickActions.map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className={`book-card-hover flex flex-col items-center gap-2 rounded-xl bg-gradient-to-br ${a.color} p-4 text-center text-white`}
            >
              <span className="text-2xl">{a.icon}</span>
              <span className="text-xs font-semibold leading-tight">{a.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          {/* Due Soon */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">📅 Due Soon (next 3 days)</h2>
              <Link href="/student/my-books" className="text-xs font-medium text-blue-600 hover:underline">View all</Link>
            </div>
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-14 rounded-lg bg-slate-100" />
                <div className="h-14 rounded-lg bg-slate-100" />
              </div>
            ) : dueSoon.length === 0 ? (
              <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-4 text-center text-sm text-emerald-700">
                ✅ No books due in the next 3 days. You&apos;re on track!
              </div>
            ) : (
              <div className="space-y-2">
                {dueSoon.map((r) => {
                  const due = new Date(r.due_date);
                  const diffDays = Math.ceil((due.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
                  const isOverdue = r.status === "overdue";
                  return (
                    <div
                      key={r.id}
                      className={`flex items-center justify-between rounded-lg border p-3 ${isOverdue ? "border-red-100 bg-red-50" : "border-amber-100 bg-amber-50"}`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{r.books?.title ?? "Unknown Book"}</p>
                        <p className={`text-xs ${isOverdue ? "text-red-600" : "text-amber-600"}`}>
                          {isOverdue ? `⚠️ Overdue — ${r.due_date}` : `Due ${r.due_date} (${diffDays} day${diffDays !== 1 ? "s" : ""})`}
                        </p>
                      </div>
                      {!isOverdue && (
                        <button
                          onClick={() => renewBook(r)}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 transition-colors"
                        >
                          Renew
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* My Reservations */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">🔖 My Reservations</h2>
              <Link href="/student/reservations" className="text-xs font-medium text-blue-600 hover:underline">View all</Link>
            </div>
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-14 rounded-lg bg-slate-100" />
              </div>
            ) : reservations.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No active reservations.</p>
            ) : (
              <div className="space-y-2">
                {reservations.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{r.books?.title ?? "Unknown Book"}</p>
                      <p className="text-xs text-slate-500">Queue #{r.queue_position} · Expires {r.expiry_date}</p>
                    </div>
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700">
                      ⏳ Pending
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-800">💡 You Might Like</h2>
          <div className="space-y-3">
            {recommended.map((book) => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-slate-50 transition-colors group"
              >
                <div
                  className="flex h-12 w-9 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white book-cover"
                  style={{ background: book.cover_color }}
                >
                  {book.cover_text}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">{book.title}</p>
                  <p className="truncate text-xs text-slate-500">{book.authors?.name ?? "Unknown author"}</p>
                  <p className="text-xs text-slate-400">{book.categories?.name ?? "Uncategorized"}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-amber-500">{"★".repeat(book.rating ?? 0)}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${book.available_copies > 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                    {book.available_copies > 0 ? `${book.available_copies} avail.` : "Borrowed"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/catalog"
            className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-blue-200 bg-blue-50 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
          >
            📚 Browse Full Catalog →
          </Link>
        </div>
      </div>
    </div>
  );
}
