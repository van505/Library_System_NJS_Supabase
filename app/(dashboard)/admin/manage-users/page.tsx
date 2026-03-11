"use client";
import { useState } from "react";
import { USERS as INITIAL_USERS } from "@/lib/mock-data";

type User = typeof INITIAL_USERS[0] & { status: "active" | "suspended" };

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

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
  const [users, setUsers] = useState<User[]>(INITIAL_USERS as User[]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("All Roles");
  const [filterStatus, setFilterStatus] = useState("All Status");
  const [editUser, setEditUser] = useState<User | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState("");
  const [addForm, setAddForm] = useState({ name: "", email: "", studentId: "", role: "student" });
  const [editForm, setEditForm] = useState({ name: "", email: "" });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.studentId ?? "").toLowerCase().includes(q);
    const matchRole = filterRole === "All Roles" || u.role.toLowerCase() === filterRole.toLowerCase();
    const matchStatus = filterStatus === "All Status" || u.status === filterStatus.toLowerCase();
    return matchSearch && matchRole && matchStatus;
  });

  function toggleStatus(id: number) {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const next = u.status === "active" ? "suspended" : "active";
        showToast(`User ${next === "active" ? "activated" : "suspended"} successfully.`);
        return { ...u, status: next };
      })
    );
  }

  function openEdit(user: User) {
    setEditUser(user);
    setEditForm({ name: user.name, email: user.email });
  }

  function handleEdit() {
    if (!editUser) return;
    setUsers((prev) => prev.map((u) => u.id === editUser.id ? { ...u, name: editForm.name, email: editForm.email } : u));
    setEditUser(null);
    showToast("User updated successfully.");
  }

  function handleAdd() {
    if (!addForm.name.trim() || !addForm.email.trim()) return;
    const newUser: User = {
      id: Date.now(),
      name: addForm.name,
      email: addForm.email,
      studentId: addForm.studentId || undefined,
      role: addForm.role as "student" | "staff" | "admin",
      status: "active",
      joinDate: new Date().toISOString().slice(0, 10),
      borrowedCount: 0,
    };
    setUsers((prev) => [newUser, ...prev]);
    setShowAdd(false);
    setAddForm({ name: "", email: "", studentId: "", role: "student" });
    showToast(`Member "${newUser.name}" added successfully.`);
  }

  const fieldClass = "w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none";

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      {/* Add Member Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-lg font-bold text-slate-900">Add Member</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
            </div>
            {[{ label: "Full Name *", key: "name", placeholder: "Full name" }, { label: "Email *", key: "email", placeholder: "email@school.edu" }, { label: "Student ID", key: "studentId", placeholder: "STU-YYYY-XXX" }].map((f) => (
              <div key={f.key} className="space-y-1">
                <label className="block text-xs font-medium text-slate-600">{f.label}</label>
                <input className={fieldClass} placeholder={f.placeholder} value={addForm[f.key as keyof typeof addForm] as string} onChange={(e) => setAddForm((p) => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Role</label>
              <select className={fieldClass} value={addForm.role} onChange={(e) => setAddForm((p) => ({ ...p, role: e.target.value }))}>
                <option value="student">Student</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowAdd(false)} className="flex-1 rounded-xl border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add Member</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-lg font-bold text-slate-900">Edit User</h2>
              <button onClick={() => setEditUser(null)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
            </div>
            {[{ label: "Full Name", key: "name" }, { label: "Email", key: "email" }].map((f) => (
              <div key={f.key} className="space-y-1">
                <label className="block text-xs font-medium text-slate-600">{f.label}</label>
                <input className={fieldClass} value={editForm[f.key as keyof typeof editForm]} onChange={(e) => setEditForm((p) => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div className="flex gap-3 pt-1">
              <button onClick={() => setEditUser(null)} className="flex-1 rounded-xl border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
              <button onClick={handleEdit} className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">👥 Manage Users</h1>
          <p className="mt-1 text-sm text-slate-500">View and manage registered library members.</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          + Add Member
        </button>
      </div>

      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email, or student ID…" className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-sm focus:border-blue-400 focus:outline-none" />
        </div>
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Roles</option><option>Student</option><option>Staff</option><option>Admin</option>
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none">
          <option>All Status</option><option value="active">Active</option><option value="suspended">Suspended</option>
        </select>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {["Member", "Student ID", "Role", "Joined", "Borrows", "Status", "Actions"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((u) => {
              const role = roleConfig[u.role] ?? roleConfig.student;
              const status = statusConfig[u.status];
              const initials = u.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
              return (
                <tr key={u.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">{initials}</div>
                      <div>
                        <p className="font-semibold text-slate-800">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500 font-mono text-xs">{u.studentId ?? "N/A"}</td>
                  <td className="px-5 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${role.bg} ${role.text}`}>{role.label}</span></td>
                  <td className="px-5 py-3 text-slate-500">{u.joinDate}</td>
                  <td className="px-5 py-3 text-center text-slate-700 font-medium">{u.borrowedCount}</td>
                  <td className="px-5 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${status.bg} ${status.text}`}>{status.label}</span></td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(u)} className="rounded px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50">Edit</button>
                      <button onClick={() => toggleStatus(u.id)} className={`rounded px-2 py-1 text-xs font-medium ${u.status === "active" ? "text-red-600 hover:bg-red-50" : "text-emerald-600 hover:bg-emerald-50"}`}>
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
