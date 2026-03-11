import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In – LibraryMS",
  description: "Sign in to your school library account.",
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm animate-scaleIn px-4">
      {/* Logo */}
      <div className="mb-8 text-center">
        <Link href="/" className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl shadow-xl shadow-blue-900/50 hover:bg-blue-700 transition-colors">
          📚
        </Link>
        <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
        <p className="mt-1 text-sm text-slate-400">Sign in to your library account</p>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
        <form className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@school.edu"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Password
              </label>
              <Link href="/auth/forgot-password" className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors">
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>

          <button
            type="submit"
            id="login-submit-btn"
            className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40 hover:shadow-blue-700/50"
          >
            Sign In →
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            Register here
          </Link>
        </div>
      </div>

      {/* Demo credentials */}
      <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-center">
        <p className="text-xs font-semibold text-amber-400">Demo Credentials</p>
        <p className="mt-1 text-xs text-amber-300/80">admin@library.edu · password: admin123</p>
        <p className="text-xs text-amber-300/60">student@school.edu · password: student123</p>
      </div>

      {/* Browse without signing in */}
      <div className="mt-4 text-center">
        <Link
          href="/catalog"
          id="browse-without-login"
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          Browse catalog without signing in →
        </Link>
      </div>
    </div>
  );
}
