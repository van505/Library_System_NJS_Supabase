"use client";
import { useState, useEffect } from "react";

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

export default function ProfilePage() {
  const [toast, setToast] = useState("");
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@library.edu");
  const [phone, setPhone] = useState("+63 912 345 6789");
  const [currPw, setCurrPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState("");

  useEffect(() => {
    // Load session name/email if available
    try {
      const s = JSON.parse(localStorage.getItem("mockSession") ?? "{}");
      if (s.name) setName(s.name);
      if (s.email) setEmail(s.email);
    } catch { /* ignore */ }
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    // Update the session name in localStorage
    try {
      const s = JSON.parse(localStorage.getItem("mockSession") ?? "{}");
      localStorage.setItem("mockSession", JSON.stringify({ ...s, name, email }));
    } catch { /* ignore */ }
    showToast("Profile updated successfully.");
  }

  function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwError("");
    if (!currPw) return setPwError("Please enter your current password.");
    if (newPw.length < 8) return setPwError("New password must be at least 8 characters.");
    if (newPw !== confirmPw) return setPwError("Passwords do not match.");
    setCurrPw(""); setNewPw(""); setConfirmPw("");
    showToast("Password updated successfully.");
  }

  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "AU";

  const inputCls = "w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="space-y-6 max-w-2xl">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">👤 My Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your account information and preferences.</p>
      </div>

      {/* Profile Card */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-600 via-violet-500 to-blue-700" />
        <div className="px-6 pb-6">
          <div className="-mt-12 mb-4 flex items-end justify-between">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-violet-500 text-2xl font-bold text-white shadow-lg">
              {initials}
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{name}</h2>
          <p className="text-sm text-slate-500">{email}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-full bg-violet-100 px-3 py-0.5 text-xs font-semibold text-violet-700">Member</span>
            <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-700">Active</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: "Books Borrowed", value: "24" },
              { label: "Currently Borrowed", value: "2" },
              { label: "Member Since", value: "Jan 2025" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-slate-50 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="font-semibold text-slate-900">Edit Account Information</h2>
        <form onSubmit={saveProfile} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Role</label>
              <input value="Member" disabled className={inputCls} />
            </div>
          </div>
          <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Save Changes
          </button>
        </form>
      </div>

      {/* Change Password */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="font-semibold text-slate-900">Change Password</h2>
        <form onSubmit={updatePassword} className="space-y-3">
          {pwError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600">⚠️ {pwError}</div>
          )}
          {[
            { label: "Current Password", value: currPw, set: setCurrPw },
            { label: "New Password", value: newPw, set: setNewPw },
            { label: "Confirm New Password", value: confirmPw, set: setConfirmPw },
          ].map((f) => (
            <div key={f.label} className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">{f.label}</label>
              <input type="password" value={f.value} onChange={(e) => f.set(e.target.value)} placeholder="••••••••" className={inputCls} />
            </div>
          ))}
          <button type="submit" className="rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
