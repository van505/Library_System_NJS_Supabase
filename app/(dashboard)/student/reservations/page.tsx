"use client";
import { useState } from "react";
import Link from "next/link";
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

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [toast, setToast] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  const active = reservations.filter((r) => r.status === "pending" || r.status === "ready");

  function cancelReservation(id: number, title: string) {
    setReservations((prev) => prev.map((r) => r.id === id ? { ...r, status: "cancelled" } : r));
    showToast(`Reservation for "${title}" cancelled.`);
  }

  function getBook(id: number) {
    return BOOKS.find((b) => b.id === id);
  }

  const statusConfig = {
    ready: { label: "Ready for Pickup", bg: "bg-emerald-100", text: "text-emerald-700", icon: "✅" },
    pending: { label: "In Queue", bg: "bg-amber-100", text: "text-amber-700", icon: "⏳" },
    expired: { label: "Expired", bg: "bg-slate-100", text: "text-slate-600", icon: "✗" },
    cancelled: { label: "Cancelled", bg: "bg-red-100", text: "text-red-600", icon: "✗" },
  };

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">🔖 Reservations</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your book reservations and queue position.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Active Reservations", value: active.length, icon: "🔖", bg: "#eff6ff" },
          { label: "Ready for Pickup", value: active.filter((r) => r.status === "ready").length, icon: "✅", bg: "#ecfdf5" },
          { label: "In Queue", value: active.filter((r) => r.status === "pending").length, icon: "⏳", bg: "#fffbeb" },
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
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h2 className="font-semibold text-slate-900">Active Reservations</h2>
        </div>

        {active.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <p className="text-3xl">📭</p>
            <p className="mt-2 font-medium text-slate-600">No active reservations</p>
            <Link href="/catalog" className="mt-3 text-sm text-blue-600 hover:underline">Browse Catalog →</Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {active.map((r) => {
              const book = getBook(r.bookId);
              const cfg = statusConfig[r.status];
              return (
                <div key={r.id} className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center table-row-hover">
                  <div
                    className="flex h-12 w-9 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white book-cover"
                    style={{ background: book?.coverColor ?? "#64748b" }}
                  >
                    {book?.coverText ?? "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/book/${r.bookId}`} className="font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                      {r.bookTitle}
                    </Link>
                    <p className="text-xs text-slate-500">by {book?.author} · Shelf {book?.shelfLocation}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span>Reserved: {r.reservedDate}</span>
                      <span>Expires: {r.expiryDate}</span>
                      <span>Queue Position: #{r.queuePosition}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                    <button
                      onClick={() => cancelReservation(r.id, r.bookTitle)}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
        <p className="font-semibold">📌 Reservation Policy</p>
        <ul className="mt-2 space-y-1 text-xs text-blue-700">
          <li>• Ready reservations must be picked up within <strong>3 days</strong> or they expire.</li>
          <li>• You can reserve up to <strong>3 books</strong> at a time.</li>
          <li>• You&apos;ll be emailed when your reserved book becomes available.</li>
        </ul>
      </div>
    </div>
  );
}
