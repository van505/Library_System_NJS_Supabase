"use client";
import { useState } from "react";

function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 shadow-lg animate-scaleIn">
      <span className="text-emerald-600">✅</span>
      <span className="text-sm font-medium text-emerald-800">{msg}</span>
      <button onClick={onClose} className="ml-2 text-emerald-400 hover:text-emerald-600 text-xs">✕</button>
    </div>
  );
}

type NotifKey = "overdue" | "sms" | "weekly" | "newMember" | "fineConfirm";

export default function AdminSettingsPage() {
  const [toast, setToast] = useState("");
  const [libraryInfo, setLibraryInfo] = useState({
    libraryName: "School Library",
    schoolName: "Westview High School",
    contactEmail: "library@school.edu",
    phone: "+63 912 345 6789",
    address: "123 Education St., Manila",
  });
  const [prefs, setPrefs] = useState({ borrowDuration: "14", academicYear: "2025–2026", currency: "₱ (Philippine Peso)" });
  const [notifs, setNotifs] = useState<Record<NotifKey, boolean>>({
    overdue: true, sms: true, weekly: false, newMember: true, fineConfirm: true,
  });
  const [confirmReset, setConfirmReset] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function handleDangerAction(label: string) {
    if (confirmReset === label) {
      setConfirmReset(null);
      showToast(`${label} completed successfully.`);
    } else {
      setConfirmReset(label);
      setTimeout(() => setConfirmReset(null), 5000);
    }
  }

  const inputCls = "w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100";

  const notifLabels: { key: NotifKey; label: string }[] = [
    { key: "overdue", label: "Email notifications for overdue books" },
    { key: "sms", label: "SMS alerts for reservation ready" },
    { key: "weekly", label: "Weekly reports to admin email" },
    { key: "newMember", label: "New member registration alerts" },
    { key: "fineConfirm", label: "Fine payment confirmations" },
  ];

  return (
    <div className="space-y-6">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">⚙️ System Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Configure library information, notifications, and system preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Library Info */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">🏫 Library Information</h2>
          {(Object.entries(libraryInfo) as [keyof typeof libraryInfo, string][]).map(([key, val]) => (
            <div key={key} className="space-y-1">
              <label className="block text-xs font-medium text-slate-600 capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</label>
              <input
                type="text"
                value={val}
                onChange={(e) => setLibraryInfo((p) => ({ ...p, [key]: e.target.value }))}
                className={inputCls}
              />
            </div>
          ))}
          <button onClick={() => showToast("Library information saved.")} className="w-full rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Save Library Info
          </button>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-semibold text-slate-900">🔔 Notifications</h2>
            {notifLabels.map((n) => (
              <div key={n.key} className="flex items-center justify-between">
                <span className="text-sm text-slate-700">{n.label}</span>
                <button
                  onClick={() => {
                    setNotifs((p) => ({ ...p, [n.key]: !p[n.key] }));
                    showToast(`${n.label} ${!notifs[n.key] ? "enabled" : "disabled"}.`);
                  }}
                  className={`relative h-5 w-9 flex-shrink-0 rounded-full transition-colors ${notifs[n.key] ? "bg-blue-600" : "bg-slate-200"}`}
                >
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${notifs[n.key] ? "translate-x-4" : "translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </div>

          {/* System Preferences */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-semibold text-slate-900">🔧 System Preferences</h2>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Default Borrow Duration</label>
              <select value={prefs.borrowDuration} onChange={(e) => setPrefs((p) => ({ ...p, borrowDuration: e.target.value }))} className={inputCls}>
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="21">21 days</option>
                <option value="30">30 days</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Academic Year</label>
              <input value={prefs.academicYear} onChange={(e) => setPrefs((p) => ({ ...p, academicYear: e.target.value }))} className={inputCls} />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Currency Symbol</label>
              <select value={prefs.currency} onChange={(e) => setPrefs((p) => ({ ...p, currency: e.target.value }))} className={inputCls}>
                <option>₱ (Philippine Peso)</option>
                <option>$ (US Dollar)</option>
                <option>€ (Euro)</option>
              </select>
            </div>
            <button onClick={() => showToast("System preferences saved.")} className="w-full rounded-xl bg-slate-800 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors">
              Save Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <h2 className="mb-1 font-semibold text-red-800">⚠️ Danger Zone</h2>
        <p className="mb-3 text-xs text-red-600">Click once to arm, click again to confirm. Actions cannot be undone.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          {["Clear All Transactions", "Reset Fine Records", "Factory Reset System"].map((label) => (
            <button
              key={label}
              onClick={() => handleDangerAction(label)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                confirmReset === label
                  ? "border border-red-600 bg-red-600 text-white animate-pulse"
                  : label === "Factory Reset System"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "border border-red-300 text-red-700 hover:bg-red-100"
              }`}
            >
              {confirmReset === label ? `⚠️ Confirm: ${label}` : label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
