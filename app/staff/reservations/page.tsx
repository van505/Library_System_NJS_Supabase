import { RESERVATIONS, BOOKS } from "@/lib/mock-data";

export default function StaffReservationsPage() {
  const statusConfig = {
    ready: { label: "Ready", bg: "bg-emerald-100", text: "text-emerald-700" },
    pending: { label: "Pending", bg: "bg-amber-100", text: "text-amber-700" },
    expired: { label: "Expired", bg: "bg-slate-100", text: "text-slate-600" },
    cancelled: { label: "Cancelled", bg: "bg-red-100", text: "text-red-600" },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📬 Reservations Queue</h1>
        <p className="mt-1 text-sm text-slate-500">Manage member book reservations and pickup notifications.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Reservations", value: RESERVATIONS.length, icon: "🔖", bg: "#eff6ff" },
          { label: "Ready for Pickup", value: RESERVATIONS.filter(r => r.status === "ready").length, icon: "✅", bg: "#ecfdf5" },
          { label: "Waiting in Queue", value: RESERVATIONS.filter(r => r.status === "pending").length, icon: "⏳", bg: "#fffbeb" },
        ].map(s => (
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
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Member</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Reserved</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Expires</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Queue</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Status</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {RESERVATIONS.map(r => {
              const book = BOOKS.find(b => b.id === r.bookId);
              const cfg = statusConfig[r.status];
              return (
                <tr key={r.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-6 items-center justify-center rounded text-xs font-bold text-white book-cover" style={{ background: book?.coverColor ?? "#64748b" }}>
                        {book?.coverText}
                      </div>
                      <span className="font-medium text-slate-800 line-clamp-1">{r.bookTitle}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500">Member #{r.userId}</td>
                  <td className="px-5 py-3 text-slate-500">{r.reservedDate}</td>
                  <td className="px-5 py-3 text-slate-500">{r.expiryDate}</td>
                  <td className="px-5 py-3 font-semibold text-slate-700">#{r.queuePosition}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5">
                      <button className="rounded px-2 py-1 text-xs font-medium text-emerald-600 hover:bg-emerald-50">Notify</button>
                      <button className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Cancel</button>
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
