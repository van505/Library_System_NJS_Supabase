import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account – LibraryMS",
  description: "Register for a school library account.",
};

export default function RegisterPage() {
  return (
    <div className="w-full max-w-sm animate-scaleIn px-4">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl shadow-xl shadow-blue-900/50">
          📚
        </div>
        <h1 className="text-2xl font-bold text-white">Create Account</h1>
        <p className="mt-1 text-sm text-slate-400">Register to access the school library</p>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
        <form className="space-y-4">
          {[
            { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
            { id: "studentId", label: "Student ID", type: "text", placeholder: "STU-YYYY-XXX" },
            { id: "email", label: "Email Address", type: "email", placeholder: "you@school.edu" },
            { id: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
            { id: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
          ].map((f) => (
            <div key={f.id} className="space-y-1">
              <label htmlFor={f.id} className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                placeholder={f.placeholder}
                className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
            </div>
          ))}

          <div className="space-y-1">
            <label htmlFor="role" className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Role
            </label>
            <select
              id="role"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            >
              <option className="bg-slate-900">Student</option>
              <option className="bg-slate-900">Staff</option>
            </select>
          </div>

          <div className="flex items-start gap-2">
            <input type="checkbox" id="terms" className="mt-0.5 rounded border-slate-600 bg-white/10" />
            <label htmlFor="terms" className="text-xs text-slate-400">
              I agree to the{" "}
              <Link href="/admin/library-policies" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
                Library Policies
              </Link>{" "}
              and{" "}
              <a href="#" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
                Terms of Service
              </a>
            </label>
          </div>

          <button
            type="submit"
            id="register-submit-btn"
            className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40"
          >
            Create Account →
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
