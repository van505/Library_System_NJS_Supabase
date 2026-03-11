import { BORROW_RECORDS, BOOKS } from "@/lib/mock-data";
import Link from "next/link";

const allTransactions = [
  ...BORROW_RECORDS.map((r) => ({
    id: `b-${r.id}`,
    type: r.status === "returned" ? "return" : r.status === "overdue" ? "overdue" : "borrow",
    bookTitle: r.bookTitle,
    bookId: r.bookId,
    date: r.returnDate ?? r.borrowDate,
    note: r.returnDate
      ? `Returned on ${r.returnDate}`
      : r.status === "overdue"
      ? `Overdue since ${r.dueDate}${r.fine ? ` · Fine: ₱${r.fine}` : ""}`
      : `Due: ${r.dueDate}`,
  })),
];

const typeConfig = {
  borrow: { label: "Borrowed", icon: "📖", bg: "bg-blue-100", text: "text-blue-700" },
  return: { label: "Returned", icon: "↩️", bg: "bg-emerald-100", text: "text-emerald-700" },
  overdue: { label: "Overdue", icon: "⚠️", bg: "bg-red-100", text: "text-red-700" },
  renew: { label: "Renewed", icon: "🔄", bg: "bg-violet-100", text: "text-violet-700" },
  fine: { label: "Fine Paid", icon: "💸", bg: "bg-amber-100", text: "text-amber-700" },
};

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📋 Transactions</h1>
        <p className="mt-1 text-sm text-slate-500">Complete history of all your library transactions.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-4">
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
          <input
            type="search"
            placeholder="Search transactions…"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-100"
          />
        </div>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Types</option>
          <option>Borrowed</option>
          <option>Returned</option>
          <option>Overdue</option>
        </select>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Time</option>
          <option>This Month</option>
          <option>Last 3 Months</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Transaction list */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h2 className="font-semibold text-slate-900">Transaction History</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Type</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Date</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {allTransactions.map((t) => {
              const cfg = typeConfig[t.type as keyof typeof typeConfig];
              const book = BOOKS.find((b) => b.id === t.bookId);
              return (
                <tr key={t.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <span className={`flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-6 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white book-cover"
                        style={{ background: book?.coverColor ?? "#64748b" }}
                      >
                        {book?.coverText ?? "?"}
                      </div>
                      <Link href={`/book/${t.bookId}`} className="font-medium text-slate-800 hover:text-blue-600 transition-colors line-clamp-1">
                        {t.bookTitle}
                      </Link>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{t.date}</td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{t.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
