import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password – LibraryMS",
};

export default function ResetPasswordPage() {
  return (
    <div className="w-full max-w-sm animate-scaleIn px-4">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl shadow-xl shadow-blue-900/50">
          🔐
        </div>
        <h1 className="text-2xl font-bold text-white">Reset Password</h1>
        <p className="mt-1 text-sm text-slate-400">Choose a new password for your account.</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
        <form className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              New Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Min. 8 characters"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="confirmPassword" className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Repeat password"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>
          <button
            type="submit"
            className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40"
          >
            Update Password →
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-slate-400">
          <Link href="/auth/login" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
