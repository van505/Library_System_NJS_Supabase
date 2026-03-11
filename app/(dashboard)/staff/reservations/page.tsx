"use client";
import { useState } from "react";
import { RESERVATIONS as INITIAL_RESERVATIONS, BOOKS } from "@/lib/mock-data";

type Reservation = typeof INITIAL_RESERVATIONS[0];

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

export default function StaffReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [toast, setToast] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function notifyMember(r: Reservation) {
    showToast(`Notification sent to Member #${r.userId} for "${r.bookTitle}".`);
  }

  function cancelReservation(r: Reservation) {
    setReservations((prev) => prev.map((item) => item.id === r.id ? { ...item, status: "cancelled" } : item));
    showToast(`Reservation #${r.id} for "${r.bookTitle}" cancelled.`);
  }

  const statusConfig = {
    ready: { label: "Ready", bg: "bg-emerald-100", text: "text-emerald-700" },
    pending: { label: "Pending", bg: "bg-amber-100", text: "text-amber-700" },
    expired: { label: "Expired", bg: "bg-slate-100", text: "text-slate-600" },
    cancelled: { label: "Cancelled", bg: "bg-red-100", text: "text-red-600" },
  };

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">📬 Reservations Queue</h1>
        <p className="mt-1 text-sm text-slate-500">Manage member book reservations and pickup notifications.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Reservations", value: reservations.length, icon: "🔖", bg: "#eff6ff" },
          { label: "Ready for Pickup", value: reservations.filter((r) => r.status === "ready").length, icon: "✅", bg: "#ecfdf5" },
          { label: "Waiting in Queue", value: reservations.filter((r) => r.status === "pending").length, icon: "⏳", bg: "#fffbeb" },
        ].map((s) => (
          <div key={s.label} className="stat-card flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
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
          <h2 className="font-semibold text-slate-900">All Reservations</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              {["Book", "Member", "Reserved", "Expires", "Queue", "Status", "Actions"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-medium text-slate-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {reservations.map((r) => {
              const book = BOOKS.find((b) => b.id === r.bookId);
              const cfg = statusConfig[r.status];
              return (
                <tr key={r.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-6 items-center justify-center rounded text-xs font-bold text-white book-cover" style={{ background: book?.coverColor ?? "#64748b" }}>{book?.coverText}</div>
                      <span className="font-medium text-slate-800 line-clamp-1">{r.bookTitle}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500">Member #{r.userId}</td>
                  <td className="px-5 py-3 text-slate-500">{r.reservedDate}</td>
                  <td className="px-5 py-3 text-slate-500">{r.expiryDate}</td>
                  <td className="px-5 py-3 font-semibold text-slate-700">#{r.queuePosition}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => notifyMember(r)}
                        disabled={r.status === "cancelled" || r.status === "expired"}
                        className="rounded px-2 py-1 text-xs font-medium text-emerald-600 hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Notify
                      </button>
                      <button
                        onClick={() => cancelReservation(r)}
                        disabled={r.status === "cancelled" || r.status === "expired"}
                        className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
