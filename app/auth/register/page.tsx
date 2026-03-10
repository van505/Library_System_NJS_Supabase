import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-sm animate-scaleIn">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-3xl shadow-lg">
            📚
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
          <p className="mt-1 text-sm text-slate-500">Register to access the school library</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form className="space-y-4">
            {[
              { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
              { id: "studentId", label: "Student ID", type: "text", placeholder: "STU-YYYY-XXX" },
              { id: "email", label: "Email Address", type: "email", placeholder: "you@school.edu" },
              { id: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
              { id: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
            ].map(f => (
              <div key={f.id} className="space-y-1">
                <label htmlFor={f.id} className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="block w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            ))}

            <div className="space-y-1">
              <label htmlFor="role" className="block text-xs font-semibold uppercase tracking-wide text-slate-600">Role</label>
              <select id="role" className="block w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
                <option>Student</option>
                <option>Staff</option>
              </select>
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" className="mt-0.5 rounded border-slate-300" />
              <label htmlFor="terms" className="text-xs text-slate-600">
                I agree to the{" "}
                <Link href="/admin/library-policies" className="font-medium text-blue-600 hover:underline">
                  Library Policies
                </Link>{" "}
                and{" "}
                <a href="#" className="font-medium text-blue-600 hover:underline">Terms of Service</a>
              </label>
            </div>

            <button
              type="submit"
              className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              Create Account →
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold text-blue-600 hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
