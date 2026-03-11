import { USERS } from "@/lib/mock-data";

const staffMembers = USERS.filter(u => u.role !== "student");

export default function ManageStaffPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">🛡️ Manage Staff</h1>
          <p className="mt-1 text-sm text-slate-500">Manage library staff accounts and permissions.</p>
        </div>
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          + Add Staff
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Staff", value: staffMembers.length, icon: "🛡️", bg: "#eff6ff" },
          { label: "Administrators", value: staffMembers.filter(u => u.role === "admin").length, icon: "⚡", bg: "#f5f3ff" },
          { label: "Librarians", value: staffMembers.filter(u => u.role === "staff").length, icon: "📚", bg: "#ecfdf5" },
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

      <div className="grid gap-4 md:grid-cols-2">
        {staffMembers.map(u => {
          const initials = u.name.split(" ").map(n => n[0]).join("").slice(0, 2);
          return (
            <div key={u.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white shadow">
                  {initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{u.name}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${u.role === "admin" ? "bg-violet-100 text-violet-700" : "bg-emerald-100 text-emerald-700"}`}>
                      {u.role === "admin" ? "Administrator" : "Librarian"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">{u.email}</p>
                  <p className="text-xs text-slate-400 mt-1">Joined: {u.joinDate}</p>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-slate-50 p-3">
                <p className="text-xs font-semibold text-slate-600 mb-2">Permissions</p>
                <div className="flex flex-wrap gap-1.5">
                  {(u.role === "admin"
                    ? ["Manage Users", "Manage Staff", "View Reports", "Edit Policies", "System Settings", "Manage Books"]
                    : ["Manage Books", "Process Borrows", "Process Returns", "View Reservations"]
                  ).map(p => (
                    <span key={p} className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600">{p}</span>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">Edit</button>
                <button className="flex-1 rounded-lg border border-red-200 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">Remove</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
