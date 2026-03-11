export default function LibraryPoliciesPage() {
  const policies = [
    {
      title: "Borrowing Limits",
      icon: "📚",
      color: "#3b82f6",
      bg: "#eff6ff",
      items: [
        { label: "Max books per student", value: "3 books", editable: true },
        { label: "Max books per staff", value: "5 books", editable: true },
        { label: "Borrow duration (students)", value: "14 days", editable: true },
        { label: "Borrow duration (staff)", value: "30 days", editable: true },
        { label: "Maximum renewals allowed", value: "2 renewals", editable: true },
      ],
    },
    {
      title: "Fines & Penalties",
      icon: "💸",
      color: "#ef4444",
      bg: "#fef2f2",
      items: [
        { label: "Fine rate per day overdue", value: "₱5.00", editable: true },
        { label: "Maximum fine per book", value: "₱200.00", editable: true },
        { label: "Fine waiver authority", value: "Head Librarian", editable: false },
        { label: "Grace period after due date", value: "0 days", editable: true },
      ],
    },
    {
      title: "Reservations",
      icon: "🔖",
      color: "#f59e0b",
      bg: "#fffbeb",
      items: [
        { label: "Max simultaneous reservations", value: "3 reservations", editable: true },
        { label: "Reservation holds for", value: "3 days after available", editable: true },
        { label: "Reservation cancellation", value: "Any time before pickup", editable: false },
        { label: "Reservation notification method", value: "Email + SMS", editable: false },
      ],
    },
    {
      title: "Library Hours",
      icon: "🕐",
      color: "#10b981",
      bg: "#ecfdf5",
      items: [
        { label: "Monday – Friday", value: "7:00 AM – 6:00 PM", editable: true },
        { label: "Saturday", value: "8:00 AM – 5:00 PM", editable: true },
        { label: "Sunday", value: "Closed", editable: true },
        { label: "Holidays", value: "Closed (see schedule)", editable: false },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">📜 Library Policies</h1>
          <p className="mt-1 text-sm text-slate-500">Configure borrowing rules, fines, and library operating policies.</p>
        </div>
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          Save All Changes
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {policies.map(p => (
          <div key={p.title} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4" style={{ background: p.bg }}>
              <span className="text-2xl">{p.icon}</span>
              <h2 className="font-semibold text-slate-900">{p.title}</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {p.items.map(item => (
                <div key={item.label} className="flex items-center justify-between px-5 py-3 table-row-hover">
                  <span className="text-sm text-slate-600">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 text-sm">{item.value}</span>
                    {item.editable && (
                      <button className="rounded px-2 py-0.5 text-xs font-medium text-blue-600 hover:bg-blue-50">
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <p className="font-semibold">⚠️ Note</p>
        <p className="mt-1 text-xs">Changes to policies take effect immediately. Make sure to communicate major policy updates to all members and staff.</p>
      </div>
    </div>
  );
}
