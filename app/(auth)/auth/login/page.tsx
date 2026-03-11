"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const DEMO_USERS: Record<string, { password: string; role: string; name: string; home: string }> = {
  "admin@library.edu": {
    password: "admin123",
    role: "admin",
    name: "Admin User",
    home: "/admin/dashboard",
  },
  "staff@library.edu": {
    password: "staff123",
    role: "staff",
    name: "Carlo Librarian",
    home: "/staff/dashboard",
  },
  "student@school.edu": {
    password: "student123",
    role: "student",
    name: "Maria Santos",
    home: "/dashboard",
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a brief loading state
    await new Promise((r) => setTimeout(r, 400));

    const emailKey = email.toLowerCase().trim();

    // 1. Check hardcoded demo users
    let matchedUser = DEMO_USERS[emailKey];

    // 2. Fall back to registered users stored in localStorage
    if (!matchedUser) {
      try {
        const stored = JSON.parse(localStorage.getItem("registeredUsers") ?? "[]") as Array<{
          email: string; password: string; role: string; name: string; home: string;
        }>;
        const found = stored.find((u) => u.email.toLowerCase() === emailKey);
        if (found) matchedUser = found;
      } catch { /* ignore parse errors */ }
    }

    if (!matchedUser || matchedUser.password !== password) {
      setError("Invalid email or password. Check the demo credentials below.");
      setLoading(false);
      return;
    }

    // Store mock session
    localStorage.setItem(
      "mockSession",
      JSON.stringify({ email, role: matchedUser.role, name: matchedUser.name })
    );
    // Also set mockRole for the dashboard layout role switcher
    localStorage.setItem("mockRole", matchedUser.role);

    router.push(matchedUser.home);
  }

  return (
    <div className="w-full max-w-sm animate-scaleIn px-4">
      {/* Logo */}
      <div className="mb-8 text-center">
        <Link
          href="/"
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl shadow-xl shadow-blue-900/50 hover:bg-blue-700 transition-colors"
        >
          📚
        </Link>
        <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
        <p className="mt-1 text-sm text-slate-400">Sign in to your library account</p>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md">
        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-1">
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-300"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@school.edu"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-300"
              >
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>

          <button
            type="submit"
            id="login-submit-btn"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40 hover:shadow-blue-700/50 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Signing in…
              </>
            ) : (
              "Sign In →"
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            Register here
          </Link>
        </div>
      </div>

      {/* Demo credentials */}
      <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-center space-y-0.5">
        <p className="text-xs font-semibold text-amber-400">Demo Credentials</p>
        <p className="text-xs text-amber-300/80">
          <strong>Admin:</strong> admin@library.edu · admin123
        </p>
        <p className="text-xs text-amber-300/70">
          <strong>Staff:</strong> staff@library.edu · staff123
        </p>
        <p className="text-xs text-amber-300/60">
          <strong>Student:</strong> student@school.edu · student123
        </p>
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
