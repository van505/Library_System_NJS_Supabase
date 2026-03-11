"use client";
import { useState } from "react";

type FineStatus = "unpaid" | "paid" | "waived";

type Fine = {
  id: number;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  daysOverdue: number;
  finePerDay: number;
  totalFine: number;
  status: FineStatus;
};

const INITIAL_FINES: Fine[] = [
  { id: 1, bookTitle: "Introduction to Programming", borrowDate: "2026-02-20", dueDate: "2026-03-06", daysOverdue: 5, finePerDay: 5, totalFine: 25, status: "unpaid" },
  { id: 2, bookTitle: "Economics 101", borrowDate: "2025-12-10", dueDate: "2025-12-24", daysOverdue: 3, finePerDay: 5, totalFine: 15, status: "paid" },
  { id: 3, bookTitle: "World History Essentials", borrowDate: "2025-11-01", dueDate: "2025-11-15", daysOverdue: 7, finePerDay: 5, totalFine: 35, status: "waived" },
];

const statusConfig = {
  unpaid: { label: "Unpaid", bg: "bg-red-100", text: "text-red-700" },
  paid: { label: "Paid", bg: "bg-emerald-100", text: "text-emerald-700" },
  waived: { label: "Waived", bg: "bg-slate-100", text: "text-slate-600" },
};

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

export default function FinesPage() {
  const [fines, setFines] = useState<Fine[]>(INITIAL_FINES);
  const [toast, setToast] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function payFine(id: number) {
    setFines((prev) =>
      prev.map((f) => {
        if (f.id !== id || f.status !== "unpaid") return f;
        showToast(`Payment of ₱${f.totalFine} for "${f.bookTitle}" processed.`);
        return { ...f, status: "paid" as FineStatus };
      })
    );
  }

  function payAll() {
    const unpaid = fines.filter((f) => f.status === "unpaid");
    if (unpaid.length === 0) return;
    const total = unpaid.reduce((s, f) => s + f.totalFine, 0);
    setFines((prev) => prev.map((f) => f.status === "unpaid" ? { ...f, status: "paid" as FineStatus } : f));
    showToast(`All fines paid! Total: ₱${total}`);
  }

  const totalUnpaid = fines.filter((f) => f.status === "unpaid").reduce((s, f) => s + f.totalFine, 0);
  const totalPaid = fines.filter((f) => f.status === "paid").reduce((s, f) => s + f.totalFine, 0);

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">💸 Fines</h1>
        <p className="mt-1 text-sm text-slate-500">View and pay your overdue book fines.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Unpaid", value: `₱${totalUnpaid}`, icon: "⚠️", bg: "#fef2f2" },
          { label: "Total Paid", value: `₱${totalPaid}`, icon: "✅", bg: "#ecfdf5" },
          { label: "Fine Rate", value: "₱5 / day", icon: "📋", bg: "#eff6ff" },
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
          <h2 className="font-semibold text-slate-900">Fine Records</h2>
          {totalUnpaid > 0 && (
            <button
              onClick={payAll}
              className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
            >
              Pay All Fines (₱{totalUnpaid})
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Due Date</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Days Overdue</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Rate</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Total Fine</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Status</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {fines.map((f) => {
                const cfg = statusConfig[f.status];
                return (
                  <tr key={f.id} className="table-row-hover">
                    <td className="px-5 py-3 font-medium text-slate-800 max-w-[180px] truncate">{f.bookTitle}</td>
                    <td className="px-5 py-3 text-slate-500">{f.dueDate}</td>
                    <td className="px-5 py-3 text-red-500 font-medium">{f.daysOverdue} days</td>
                    <td className="px-5 py-3 text-slate-500">₱{f.finePerDay}/day</td>
                    <td className="px-5 py-3 font-bold text-slate-900">₱{f.totalFine}</td>
                    <td className="px-5 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                    </td>
                    <td className="px-5 py-3">
                      {f.status === "unpaid" ? (
                        <button
                          onClick={() => payFine(f.id)}
                          className="rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                        >
                          Pay ₱{f.totalFine}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm">
        <p className="font-semibold text-amber-800">📌 Fine Policy</p>
        <ul className="mt-2 space-y-1 text-xs text-amber-700">
          <li>• Overdue fine: <strong>₱5 per day</strong> per book.</li>
          <li>• Fines must be paid before borrowing additional books.</li>
          <li>• Fines may be waived by the librarian for valid reasons.</li>
        </ul>
      </div>
    </div>
  );
}
