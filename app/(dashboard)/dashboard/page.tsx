"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BOOKS, BORROW_RECORDS, RESERVATIONS } from "@/lib/mock-data";

// ─── Mock student data ──────────────────────────────────────────────────────────
const MY_USER_ID = 1;
const TODAY = new Date("2026-03-11");
const borrowedBookIds = new Set(BORROW_RECORDS.filter((r) => r.userId === MY_USER_ID).map((r) => r.bookId));
const recommended = BOOKS.filter((b) => b.rating >= 4 && !borrowedBookIds.has(b.id)).slice(0, 4);

type BorrowRecord = typeof BORROW_RECORDS[0];

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const [records, setRecords] = useState<BorrowRecord[]>(
    BORROW_RECORDS.filter((r) => r.userId === MY_USER_ID)
  );
  const [toast, setToast] = useState("");

  const myActiveBooks = records.filter((r) => r.status === "active" || r.status === "overdue");
  const myReservations = RESERVATIONS.filter((r) => r.userId === MY_USER_ID);
  const myFinesTotal = records.filter((r) => r.fine).reduce((sum, r) => sum + (r.fine ?? 0), 0);

  const dueSoon = myActiveBooks.filter((r) => {
    const due = new Date(r.dueDate);
    const diffDays = Math.ceil((due.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function renewBook(r: BorrowRecord) {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id !== r.id) return rec;
        const newDue = new Date(rec.dueDate);
        newDue.setDate(newDue.getDate() + 14);
        showToast(`"${rec.bookTitle}" renewed until ${newDue.toISOString().slice(0, 10)}.`);
        return { ...rec, dueDate: newDue.toISOString().slice(0, 10), status: "active" as "active" | "overdue" | "returned" };
      })
    );
  }

  function payFine(r: BorrowRecord) {
    setRecords((prev) =>
      prev.map((rec) => rec.id === r.id ? { ...rec, status: "returned" as "active" | "overdue" | "returned", fine: 0 } : rec)
    );
    showToast(`Fine of ₱${r.fine} paid for "${r.bookTitle}".`);
  }

  const quickActions = [
    { label: "Browse Catalog", icon: "📚", href: "/catalog", color: "from-blue-500 to-blue-600" },
    { label: "AI Assistant", icon: "🤖", href: "/ai-assistant", color: "from-violet-500 to-violet-600" },
    { label: "Reservations", icon: "🔖", href: "/reservations", color: "from-orange-400 to-orange-500" },
    { label: "Pay Fines", icon: "💸", href: "/fines", color: "from-red-500 to-red-600" },
    { label: "My Books", icon: "📖", href: "/my-books", color: "from-emerald-500 to-emerald-600" },
    { label: "History", icon: "📋", href: "/transactions", color: "from-pink-500 to-rose-500" },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      {/* ── Header ─── */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back! 👋</h1>
          <p className="mt-1 text-sm text-slate-500">
            {TODAY.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            {" — "}Here&apos;s your reading summary.
          </p>
        </div>
        <Link
          href="/my-books"
          className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
        >
          📖 My Books
        </Link>
      </div>

      {/* ── Stats ─── */}
      <section className="grid grid-cols-3 gap-4">
        {[
          { label: "Books Borrowed", value: myActiveBooks.length, icon: "📖", bg: "#eff6ff", href: "/my-books" },
          { label: "Reservations", value: myReservations.length, icon: "🔖", bg: "#fffbeb", href: "/reservations" },
          { label: "Fines Due", value: `₱${myFinesTotal}`, icon: "💸", bg: myFinesTotal > 0 ? "#fef2f2" : "#ecfdf5", href: "/fines" },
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
        ))}
      </section>

      {/* ── Quick Actions ─── */}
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

      {/* ── Main 2-col grid ─── */}
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        {/* Left */}
        <div className="space-y-5">
          {/* Due Soon */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">📅 Due Soon (next 3 days)</h2>
              <Link href="/my-books" className="text-xs font-medium text-blue-600 hover:underline">View all</Link>
            </div>
            {dueSoon.length === 0 ? (
              <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-4 text-center text-sm text-emerald-700">
                ✅ No books due in the next 3 days. You&apos;re on track!
              </div>
            ) : (
              <div className="space-y-2">
                {dueSoon.map((r) => {
                  const due = new Date(r.dueDate);
                  const diffDays = Math.ceil((due.getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
                  const isOverdue = r.status === "overdue";
                  return (
                    <div
                      key={r.id}
                      className={`flex items-center justify-between rounded-lg border p-3 ${isOverdue ? "border-red-100 bg-red-50" : "border-amber-100 bg-amber-50"}`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{r.bookTitle}</p>
                        <p className={`text-xs ${isOverdue ? "text-red-600" : "text-amber-600"}`}>
                          {isOverdue ? `⚠️ Overdue — ${r.dueDate}` : `Due ${r.dueDate} (${diffDays} day${diffDays !== 1 ? "s" : ""})`}
                        </p>
                      </div>
                      <button
                        onClick={() => isOverdue ? payFine(r) : renewBook(r)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                          isOverdue ? "bg-red-500 hover:bg-red-600" : "bg-amber-500 hover:bg-amber-600"
                        } transition-colors`}
                      >
                        {isOverdue ? "Pay Fine" : "Renew"}
                      </button>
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
              <Link href="/reservations" className="text-xs font-medium text-blue-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-2">
              {myReservations.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-4">No active reservations.</p>
              ) : (
                myReservations.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{r.bookTitle}</p>
                      <p className="text-xs text-slate-500">Queue #{r.queuePosition} · Expires {r.expiryDate}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      r.status === "ready" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {r.status === "ready" ? "✅ Ready" : "⏳ Pending"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right — Recommendations */}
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
                  style={{ background: book.coverColor }}
                >
                  {book.coverText}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">{book.title}</p>
                  <p className="truncate text-xs text-slate-500">{book.author}</p>
                  <p className="text-xs text-slate-400">{book.genre}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-amber-500">{"★".repeat(book.rating)}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    book.availableCopies > 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
                  }`}>
                    {book.availableCopies > 0 ? `${book.availableCopies} avail.` : "Borrowed"}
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
