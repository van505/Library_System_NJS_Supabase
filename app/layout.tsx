import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LibraryMS – School Library Management System",
  description: "A modern school library system with AI-powered book finder, catalog, borrowing management, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex min-h-screen bg-slate-50">
          <Sidebar />
          <div
            className="flex flex-1 flex-col"
            style={{ marginLeft: "var(--sidebar-width)" }}
          >
            {/* Top bar */}
            <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 backdrop-blur-sm px-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                  <input
                    type="search"
                    placeholder="Search books, authors, shelves…"
                    className="h-8 w-72 rounded-full border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                  🔔
                  <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">3</span>
                </button>
                <a href="/profile" className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 pl-2 pr-3 py-1 hover:bg-slate-100 transition-colors">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white">
                    AU
                  </div>
                  <span className="text-xs font-medium text-slate-700">Admin User</span>
                </a>
              </div>
            </header>

            {/* Page content */}
            <main className="flex-1 p-6">
              <div className="animate-fadeIn">
                {children}
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
