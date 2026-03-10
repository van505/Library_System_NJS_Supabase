export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-2xl">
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
              AU
            </div>
            <button className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Edit Profile
            </button>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Admin User</h2>
          <p className="text-sm text-slate-500">admin@library.edu</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-full bg-violet-100 px-3 py-0.5 text-xs font-semibold text-violet-700">Administrator</span>
            <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-700">Active</span>
          </div>

          {/* Stats */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: "Books Borrowed", value: "24" },
              { label: "Currently Borrowed", value: "2" },
              { label: "Member Since", value: "Jan 2023" },
            ].map(s => (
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
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Full Name", value: "Admin User" },
            { label: "Email", value: "admin@library.edu", type: "email" },
            { label: "Phone", value: "+63 912 345 6789" },
            { label: "Role", value: "Administrator", disabled: true },
          ].map(f => (
            <div key={f.label} className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">{f.label}</label>
              <input
                type={f.type ?? "text"}
                defaultValue={f.value}
                disabled={f.disabled}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
          ))}
        </div>
        <button className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
          Save Changes
        </button>
      </div>

      {/* Change Password */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="font-semibold text-slate-900">Change Password</h2>
        <div className="space-y-3">
          {["Current Password", "New Password", "Confirm New Password"].map(l => (
            <div key={l} className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">{l}</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
              />
            </div>
          ))}
        </div>
        <button className="rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
          Update Password
        </button>
      </div>
    </div>
  );
}
