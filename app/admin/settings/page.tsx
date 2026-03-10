export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">⚙️ System Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Configure library information, notifications, and system preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Library Info */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">🏫 Library Information</h2>
          {[
            { label: "Library Name", placeholder: "School Library", value: "School Library" },
            { label: "School Name", placeholder: "School name", value: "Westview High School" },
            { label: "Contact Email", placeholder: "library@school.edu", value: "library@school.edu" },
            { label: "Phone Number", placeholder: "+63 ...", value: "+63 912 345 6789" },
            { label: "Address", placeholder: "School address", value: "123 Education St., Manila" },
          ].map(f => (
            <div key={f.label} className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">{f.label}</label>
              <input
                type="text"
                defaultValue={f.value}
                placeholder={f.placeholder}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          ))}
          <button className="w-full rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Save Library Info
          </button>
        </div>

        <div className="space-y-6">
          {/* Notification Settings */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-semibold text-slate-900">🔔 Notifications</h2>
            {[
              { label: "Email notifications for overdue books", enabled: true },
              { label: "SMS alerts for reservation ready", enabled: true },
              { label: "Weekly reports to admin email", enabled: false },
              { label: "New member registration alerts", enabled: true },
              { label: "Fine payment confirmations", enabled: true },
            ].map(n => (
              <div key={n.label} className="flex items-center justify-between">
                <span className="text-sm text-slate-700">{n.label}</span>
                <button
                  className={`relative h-5 w-9 flex-shrink-0 rounded-full transition-colors ${n.enabled ? "bg-blue-600" : "bg-slate-200"}`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${n.enabled ? "translate-x-4" : "translate-x-0.5"}`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* System Preferences */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-semibold text-slate-900">🔧 System Preferences</h2>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Default Borrow Duration</label>
              <select className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none">
                <option>7 days</option>
                <option selected>14 days</option>
                <option>21 days</option>
                <option>30 days</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Academic Year</label>
              <input
                type="text"
                defaultValue="2025–2026"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Currency Symbol</label>
              <select className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none">
                <option>₱ (Philippine Peso)</option>
                <option>$ (US Dollar)</option>
                <option>€ (Euro)</option>
              </select>
            </div>
            <button className="w-full rounded-xl bg-slate-800 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors">
              Save Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <h2 className="mb-3 font-semibold text-red-800">⚠️ Danger Zone</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="rounded-xl border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors">
            Clear All Transactions
          </button>
          <button className="rounded-xl border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors">
            Reset Fine Records
          </button>
          <button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors">
            Factory Reset System
          </button>
        </div>
      </div>
    </div>
  );
}
