import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">

          <Link href="/" className="flex items-center gap-2.5 group" id="public-logo-link">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-base shadow-sm group-hover:bg-blue-700 transition-colors">
              📚
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">LibraryMS</p>
              <p className="text-xs text-slate-400 leading-none mt-0.5">School Library</p>
            </div>
          </Link>


          <nav className="flex items-center gap-1">
            <Link
              href="/"
              id="nav-home"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/catalog"
              id="nav-catalog"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Catalog
            </Link>
            <Link
              href="/ai-assistant"
              id="nav-ai-assistant"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              AI Assistant
            </Link>
            <Link
              href="/about"
              id="nav-about"
              className="hidden sm:block rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              id="nav-contact"
              className="hidden sm:block rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              Contact
            </Link>
          </nav>


          <div className="flex items-center gap-2">
            <Link
              href="/auth/login"
              id="nav-sign-in"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              id="nav-register"
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6">
        <div className="animate-fadeIn">{children}</div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="text-base">📚</span>
            <span><strong className="text-slate-700">LibraryMS</strong> · School Library Management System</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <Link href="/auth/login" className="hover:text-slate-600 transition-colors">Sign In</Link>
            <Link href="/auth/register" className="hover:text-slate-600 transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
