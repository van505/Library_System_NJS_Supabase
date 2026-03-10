"use client";
import { useState } from "react";
import { BOOKS } from "@/lib/mock-data";

export default function BorrowReturnPage() {
  const [tab, setTab] = useState<"borrow" | "return">("borrow");
  const [studentId, setStudentId] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState<number | null>(null);
  const [processed, setProcessed] = useState(false);

  const bookResults = BOOKS.filter(
    b =>
      bookSearch.length > 1 &&
      (b.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
        b.isbn.includes(bookSearch))
  ).slice(0, 5);

  const selectedBookData = BOOKS.find(b => b.id === selectedBook);

  function handleProcess() {
    setProcessed(true);
    setTimeout(() => {
      setProcessed(false);
      setStudentId("");
      setBookSearch("");
      setSelectedBook(null);
    }, 3000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">↔️ Borrow / Return</h1>
        <p className="mt-1 text-sm text-slate-500">Process book borrows and returns for library members.</p>
      </div>

      {/* Tab Toggle */}
      <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 w-fit">
        {(["borrow", "return"] as const).map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setProcessed(false); }}
            className={`rounded-lg px-6 py-2 text-sm font-semibold capitalize transition-all ${tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            {t === "borrow" ? "📖 Borrow" : "↩️ Return"}
          </button>
        ))}
      </div>

      {processed ? (
        <div className="animate-bounceIn flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 py-16 text-center">
          <div className="text-5xl">✅</div>
          <p className="mt-4 text-xl font-bold text-emerald-800">
            {tab === "borrow" ? "Book Borrowed Successfully!" : "Book Returned Successfully!"}
          </p>
          <p className="mt-2 text-sm text-emerald-600">
            {selectedBookData?.title} has been {tab === "borrow" ? "checked out" : "checked in"}.
          </p>
          <p className="mt-1 text-xs text-emerald-500">This form will reset in 3 seconds…</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-semibold text-slate-900">
              {tab === "borrow" ? "📖 New Borrow" : "↩️ Process Return"}
            </h2>

            {/* Student Lookup */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-600">Student ID or Name</label>
              <input
                type="text"
                value={studentId}
                onChange={e => setStudentId(e.target.value)}
                placeholder="e.g., STU-2024-001 or Maria Santos"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              {studentId && (
                <div className="rounded-lg border border-blue-100 bg-blue-50 p-2.5 text-xs text-blue-800">
                  ✓ Found: <strong>Maria Santos</strong> (STU-2024-001) — Active member, 2 books currently borrowed
                </div>
              )}
            </div>

            {/* Book Lookup */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-600">
                {tab === "borrow" ? "Book to Borrow" : "Book to Return"}
              </label>
              <input
                type="text"
                value={bookSearch}
                onChange={e => { setBookSearch(e.target.value); setSelectedBook(null); }}
                placeholder="Search by title or ISBN…"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              {bookResults.length > 0 && !selectedBook && (
                <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
                  {bookResults.map(b => (
                    <button
                      key={b.id}
                      onClick={() => { setSelectedBook(b.id); setBookSearch(b.title); }}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left table-row-hover border-b last:border-0 border-slate-50"
                    >
                      <div className="flex h-8 w-6 items-center justify-center rounded text-xs font-bold text-white book-cover" style={{ background: b.coverColor }}>
                        {b.coverText}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-800 line-clamp-1">{b.title}</p>
                        <p className="text-xs text-slate-500">{b.author} · Shelf {b.shelfLocation} · {b.availableCopies > 0 ? `${b.availableCopies} avail.` : "All borrowed"}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {selectedBookData && (
                <div className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5">
                  <div className="flex h-9 w-7 items-center justify-center rounded text-xs font-bold text-white book-cover" style={{ background: selectedBookData.coverColor }}>
                    {selectedBookData.coverText}
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-slate-800">{selectedBookData.title}</p>
                    <p className="text-slate-500">{selectedBookData.author} · Shelf {selectedBookData.shelfLocation}</p>
                    <p className={`font-medium ${selectedBookData.availableCopies > 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {selectedBookData.availableCopies > 0 ? `✓ ${selectedBookData.availableCopies} copies available` : "✗ No copies available"}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Due Date (borrow only) */}
            {tab === "borrow" && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-600">Due Date</label>
                <input
                  type="date"
                  defaultValue={new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0]}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <button
              onClick={handleProcess}
              disabled={!studentId || !selectedBook}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {tab === "borrow" ? "✓ Confirm Borrow" : "✓ Confirm Return"}
            </button>
          </div>

          {/* Info Panel */}
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-3 font-semibold text-slate-900">📋 How to Use</h2>
              <ol className="space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><span className="font-bold text-blue-600">1.</span> Enter the student's ID or name.</li>
                <li className="flex gap-2"><span className="font-bold text-blue-600">2.</span> Search for the book by title or ISBN.</li>
                <li className="flex gap-2"><span className="font-bold text-blue-600">3.</span> {tab === "borrow" ? "Set the due date (default: 14 days)." : "Confirm the book being returned."}</li>
                <li className="flex gap-2"><span className="font-bold text-blue-600">4.</span> Click Confirm to process the transaction.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs text-blue-700 space-y-1">
              <p className="font-semibold text-blue-800">Borrowing Rules</p>
              <p>• Max 3 books per student at a time</p>
              <p>• Default borrow period: 14 days</p>
              <p>• Fine: ₱5 per day overdue</p>
              <p>• Suspended members cannot borrow</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
