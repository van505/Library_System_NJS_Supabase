"use client";
import { useState } from "react";
import Link from "next/link";
import { BORROW_RECORDS as INITIAL_RECORDS, BOOKS } from "@/lib/mock-data";

type BorrowRecord = typeof INITIAL_RECORDS[0];

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

export default function MyBooksPage() {
  const [records, setRecords] = useState<BorrowRecord[]>(INITIAL_RECORDS);
  const [toast, setToast] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  const activeBorrows = records.filter((r) => r.status === "active" || r.status === "overdue");
  const history = records.filter((r) => r.status === "returned");

  function getBook(id: number) {
    return BOOKS.find((b) => b.id === id);
  }

  function getDaysLeft(dueDate: string) {
    const due = new Date(dueDate);
    const now = new Date();
    return Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  }

  function renewBook(id: number, title: string) {
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const newDue = new Date(r.dueDate);
        newDue.setDate(newDue.getDate() + 14);
        showToast(`"${title}" renewed until ${newDue.toISOString().slice(0, 10)}.`);
        return { ...r, dueDate: newDue.toISOString().slice(0, 10), status: "active" as "active" | "overdue" | "returned" };
      })
    );
  }

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">📖 My Books</h1>
        <p className="mt-1 text-sm text-slate-500">Track your currently borrowed books and borrowing history.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Currently Borrowed", value: activeBorrows.length, icon: "📚", bg: "#eff6ff" },
          { label: "Overdue Books", value: activeBorrows.filter((r) => r.status === "overdue").length, icon: "⚠️", bg: "#fef2f2" },
          { label: "Total Borrowed (All Time)", value: records.length, icon: "📋", bg: "#ecfdf5" },
        ].map((s) => (
          <div key={s.label} className="stat-card rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl" style={{ background: s.bg }}>{s.icon}</div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">📖 Currently Borrowed</h2>
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">{activeBorrows.length} books</span>
        </div>
        {activeBorrows.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <p className="text-3xl">📭</p>
            <p className="mt-2 font-medium text-slate-600">No books currently borrowed</p>
            <Link href="/catalog" className="mt-3 text-sm text-blue-600 hover:underline">Browse Catalog →</Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeBorrows.map((r) => {
              const book = getBook(r.bookId);
              const daysLeft = getDaysLeft(r.dueDate);
              return (
                <div key={r.id} className="flex items-center gap-4 px-5 py-4 table-row-hover">
                  <div
                    className="flex h-12 w-9 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white book-cover"
                    style={{ background: book?.coverColor ?? "#64748b" }}
                  >
                    {book?.coverText ?? "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/book/${r.bookId}`} className="font-semibold text-slate-800 hover:text-blue-600 transition-colors line-clamp-1">
                      {r.bookTitle}
                    </Link>
                    <p className="text-xs text-slate-500">{book?.author} · Shelf {book?.shelfLocation}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Borrowed: {r.borrowDate}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-medium text-slate-500">Due: {r.dueDate}</p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                      r.status === "overdue" ? "bg-red-100 text-red-700" : daysLeft <= 3 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                    }`}>
                      {r.status === "overdue" ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => renewBook(r.id, r.bookTitle)}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 transition-colors"
                    >
                      Renew
                    </button>
                    {r.fine && (
                      <span className="text-center text-xs font-semibold text-red-500">₱{r.fine} fine</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h2 className="font-semibold text-slate-900">📋 Borrowing History</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Borrowed</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Returned</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {history.map((r) => (
              <tr key={r.id} className="table-row-hover">
                <td className="px-5 py-3">
                  <Link href={`/book/${r.bookId}`} className="font-medium text-slate-800 hover:text-blue-600 transition-colors">{r.bookTitle}</Link>
                </td>
                <td className="px-5 py-3 text-slate-500">{r.borrowDate}</td>
                <td className="px-5 py-3 text-slate-500">{r.returnDate ?? "—"}</td>
                <td className="px-5 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">Returned</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
