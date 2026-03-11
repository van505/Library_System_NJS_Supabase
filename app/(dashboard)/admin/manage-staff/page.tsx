"use client";
import { useState } from "react";
import { USERS as INITIAL_USERS } from "@/lib/mock-data";

type User = typeof INITIAL_USERS[0];

const staffMembers = INITIAL_USERS.filter((u) => u.role !== "student");

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

function ConfirmDialog({ message, onConfirm, onCancel }: { message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-sm animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <p className="text-sm text-slate-700">{message}</p>
        <div className="mt-5 flex gap-3">
          <button onClick={onCancel} className="flex-1 rounded-xl border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button onClick={onConfirm} className="flex-1 rounded-xl bg-red-600 py-2 text-sm font-semibold text-white hover:bg-red-700">Remove</button>
        </div>
      </div>
    </div>
  );
}

export default function ManageStaffPage() {
  const [staff, setStaff] = useState<User[]>(staffMembers);
  const [toast, setToast] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [removeUser, setRemoveUser] = useState<User | null>(null);
  const [addForm, setAddForm] = useState({ name: "", email: "", role: "staff" });
  const [editForm, setEditForm] = useState({ name: "", email: "" });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function handleAdd() {
    if (!addForm.name.trim() || !addForm.email.trim()) return;
    const newStaff: User = {
      id: Date.now(),
      name: addForm.name,
      email: addForm.email,
      role: addForm.role as "staff" | "admin",
      status: "active",
      joinDate: new Date().toISOString().slice(0, 10),
      borrowedCount: 0,
    };
    setStaff((prev) => [newStaff, ...prev]);
    setShowAdd(false);
    setAddForm({ name: "", email: "", role: "staff" });
    showToast(`Staff member "${newStaff.name}" added.`);
  }

  function handleEdit() {
    if (!editUser) return;
    setStaff((prev) => prev.map((u) => u.id === editUser.id ? { ...u, name: editForm.name, email: editForm.email } : u));
    setEditUser(null);
    showToast("Staff member updated.");
  }

  function handleRemove() {
    if (!removeUser) return;
    setStaff((prev) => prev.filter((u) => u.id !== removeUser.id));
    showToast(`"${removeUser.name}" removed from staff.`);
    setRemoveUser(null);
  }

  const fieldCls = "w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none";

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}
      {removeUser && (
        <ConfirmDialog
          message={`Are you sure you want to remove "${removeUser.name}" from staff?`}
          onConfirm={handleRemove}
          onCancel={() => setRemoveUser(null)}
        />
      )}

      {/* Add Staff Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Add Staff Member</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Full Name *</label>
              <input className={fieldCls} value={addForm.name} onChange={(e) => setAddForm((p) => ({ ...p, name: e.target.value }))} placeholder="Full name" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Email *</label>
              <input className={fieldCls} value={addForm.email} onChange={(e) => setAddForm((p) => ({ ...p, email: e.target.value }))} placeholder="email@library.edu" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Role</label>
              <select className={fieldCls} value={addForm.role} onChange={(e) => setAddForm((p) => ({ ...p, role: e.target.value }))}>
                <option value="staff">Librarian</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowAdd(false)} className="flex-1 rounded-xl border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700">Add Staff</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit Staff Member</h2>
              <button onClick={() => setEditUser(null)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
            </div>
            {[{ label: "Name", key: "name" }, { label: "Email", key: "email" }].map((f) => (
              <div key={f.key} className="space-y-1">
                <label className="text-xs font-medium text-slate-600">{f.label}</label>
                <input className={fieldCls} value={editForm[f.key as keyof typeof editForm]} onChange={(e) => setEditForm((p) => ({ ...p, [f.key]: e.target.value }))} />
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
          <h1 className="text-2xl font-bold text-slate-900">🛡️ Manage Staff</h1>
          <p className="mt-1 text-sm text-slate-500">Manage library staff accounts and permissions.</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
          + Add Staff
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total Staff", value: staff.length, icon: "🛡️", bg: "#eff6ff" },
          { label: "Administrators", value: staff.filter((u) => u.role === "admin").length, icon: "⚡", bg: "#f5f3ff" },
          { label: "Librarians", value: staff.filter((u) => u.role === "staff").length, icon: "📚", bg: "#ecfdf5" },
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

      <div className="grid gap-4 md:grid-cols-2">
        {staff.map((u) => {
          const initials = u.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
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
                  ).map((p) => (
                    <span key={p} className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600">{p}</span>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => { setEditUser(u); setEditForm({ name: u.name, email: u.email }); }}
                  className="flex-1 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => setRemoveUser(u)}
                  className="flex-1 rounded-lg border border-red-200 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
