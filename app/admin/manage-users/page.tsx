import { USERS } from "@/lib/mock-data";

const roleConfig = {
  student: { label: "Student", bg: "bg-blue-100", text: "text-blue-700" },
  admin: { label: "Admin", bg: "bg-violet-100", text: "text-violet-700" },
  staff: { label: "Staff", bg: "bg-emerald-100", text: "text-emerald-700" },
};

const statusConfig = {
  active: { label: "Active", bg: "bg-emerald-100", text: "text-emerald-700" },
  suspended: { label: "Suspended", bg: "bg-red-100", text: "text-red-700" },
};

export default function ManageUsersPage() {
  const students = USERS.filter((u) => u.role === "student");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">👥 Manage Users</h1>
          <p className="mt-1 text-sm text-slate-500">View and manage registered library members.</p>
        </div>
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          + Add Member
        </button>
      </div>

      {/* Search/Filter */}
      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
          <input
            type="search"
            placeholder="Search by name, email, or student ID…"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-sm focus:border-blue-400 focus:outline-none"
          />
        </div>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Roles</option>
          <option>Student</option>
          <option>Staff</option>
          <option>Admin</option>
        </select>
        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Status</option>
          <option>Active</option>
          <option>Suspended</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Member</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Student ID</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Role</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Joined</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Borrows</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Status</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {USERS.map((u) => {
              const role = roleConfig[u.role];
              const status = statusConfig[u.status];
              const initials = u.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
              return (
                <tr key={u.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                        {initials}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500 font-mono text-xs">{u.studentId ?? "N/A"}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${role.bg} ${role.text}`}>
                      {role.label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{u.joinDate}</td>
                  <td className="px-5 py-3 text-center text-slate-700 font-medium">{u.borrowedCount}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status.bg} ${status.text}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button className="rounded px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50">Edit</button>
                      <button className={`rounded px-2 py-1 text-xs font-medium ${u.status === "active" ? "text-red-600 hover:bg-red-50" : "text-emerald-600 hover:bg-emerald-50"}`}>
                        {u.status === "active" ? "Suspend" : "Activate"}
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
