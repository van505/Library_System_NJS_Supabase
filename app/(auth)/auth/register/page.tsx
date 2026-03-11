"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    email: "",
    password: "",
    confirm: "",
    role: "student",
    terms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Full name is required.");
    if (!form.studentId.trim()) return setError("Student ID is required.");
    if (!form.email.trim()) return setError("Email is required.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (!form.terms) return setError("You must accept the Library Policies and Terms of Service.");

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));

    const roleMap: Record<string, { home: string }> = {
      student: { home: "/dashboard" },
      staff: { home: "/staff/dashboard" },
      admin: { home: "/admin/dashboard" },
    };

    const role = form.role.toLowerCase();
    const home = roleMap[role]?.home ?? "/dashboard";

    // Persist new user so they can log back in after logout
    try {
      const existing = JSON.parse(localStorage.getItem("registeredUsers") ?? "[]") as Array<Record<string, string>>;
      const newUser = { email: form.email.toLowerCase(), password: form.password, role, name: form.name, home };
      const deduped = existing.filter((u) => u["email"] !== newUser.email);
      localStorage.setItem("registeredUsers", JSON.stringify([...deduped, newUser]));
    } catch { /* ignore */ }

    // Store mock session
    localStorage.setItem(
      "mockSession",
      JSON.stringify({ email: form.email, role, name: form.name })
    );
    localStorage.setItem("mockRole", role);

    router.push(home);
  }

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
        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              ⚠️ {error}
            </div>
          )}

          {(
            [
              { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
              { id: "studentId", label: "Student ID", type: "text", placeholder: "STU-YYYY-XXX" },
              { id: "email", label: "Email Address", type: "email", placeholder: "you@school.edu" },
              { id: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
              { id: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
            ] as const
          ).map((f) => (
            <div key={f.id} className="space-y-1">
              <label
                htmlFor={f.id}
                className="block text-xs font-semibold uppercase tracking-wide text-slate-300"
              >
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.id]}
                onChange={(e) => update(f.id, e.target.value)}
                className="block w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
            </div>
          ))}

          <div className="space-y-1">
            <label
              htmlFor="role"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-300"
            >
              Role
            </label>
            <select
              id="role"
              value={form.role}
              onChange={(e) => update("role", e.target.value)}
              className="block w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            >
              <option value="student" className="bg-slate-900">Student</option>
              <option value="staff" className="bg-slate-900">Staff</option>
            </select>
          </div>

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              checked={form.terms}
              onChange={(e) => update("terms", e.target.checked)}
              className="mt-0.5 rounded border-slate-600 bg-white/10"
            />
            <label htmlFor="terms" className="text-xs text-slate-400">
              I agree to the{" "}
              <Link
                href="/admin/library-policies"
                className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                Library Policies
              </Link>{" "}
              and{" "}
              <span className="font-medium text-blue-400">Terms of Service</span>
            </label>
          </div>

          <button
            type="submit"
            id="register-submit-btn"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Creating account…
              </>
            ) : (
              "Create Account →"
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
