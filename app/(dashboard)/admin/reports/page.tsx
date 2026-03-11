import { BOOKS, BORROW_RECORDS, USERS } from "@/lib/mock-data";

const genreStats = [
  { genre: "Computer Science", borrows: 45, pct: 85 },
  { genre: "Mathematics", borrows: 38, pct: 72 },
  { genre: "History", borrows: 32, pct: 60 },
  { genre: "Biology", borrows: 28, pct: 53 },
  { genre: "Literature", borrows: 24, pct: 45 },
  { genre: "Physics", borrows: 21, pct: 40 },
  { genre: "Economics", borrows: 18, pct: 34 },
  { genre: "Psychology", borrows: 15, pct: 28 },
];

const monthlyData = [
  { month: "Sep", borrows: 120, returns: 95 },
  { month: "Oct", borrows: 145, returns: 130 },
  { month: "Nov", borrows: 160, returns: 150 },
  { month: "Dec", borrows: 80, returns: 90 },
  { month: "Jan", borrows: 140, returns: 125 },
  { month: "Feb", borrows: 175, returns: 160 },
  { month: "Mar", borrows: 90, returns: 70 },
];

const maxBorrows = Math.max(...monthlyData.map(m => m.borrows));

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">📊 Reports & Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">Library usage statistics and performance metrics.</p>
        </div>
        <button className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          Export PDF
        </button>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Transactions", value: "1,284", icon: "📋", bg: "#eff6ff" },
          { label: "Books This Month", value: "265", icon: "📖", bg: "#ecfdf5" },
          { label: "New Members", value: "42", icon: "👥", bg: "#f5f3ff" },
          { label: "Fines Collected", value: "₱8,450", icon: "💸", bg: "#fffbeb" },
        ].map(s => (
          <div key={s.label} className="stat-card flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl text-xl" style={{ background: s.bg }}>{s.icon}</div>
            <div>
              <p className="text-xl font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold text-slate-900">📈 Monthly Borrows vs Returns</h2>
          <div className="flex items-end gap-3 h-40">
            {monthlyData.map(m => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex items-end gap-0.5 w-full h-32">
                  <div
                    className="flex-1 rounded-t-sm bg-blue-500 transition-all"
                    style={{ height: `${(m.borrows / maxBorrows) * 100}%` }}
                    title={`${m.borrows} borrows`}
                  />
                  <div
                    className="flex-1 rounded-t-sm bg-emerald-400 transition-all"
                    style={{ height: `${(m.returns / maxBorrows) * 100}%` }}
                    title={`${m.returns} returns`}
                  />
                </div>
                <span className="text-xs text-slate-500">{m.month}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-6 text-xs text-slate-500">
            <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-blue-500"></span> Borrows</div>
            <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-400"></span> Returns</div>
          </div>
        </div>

        {/* Genre Popularity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold text-slate-900">📚 Most Popular Genres</h2>
          <div className="space-y-3">
            {genreStats.map(g => (
              <div key={g.genre}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">{g.genre}</span>
                  <span className="text-slate-500">{g.borrows} borrows</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                    style={{ width: `${g.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Most Borrowed Books */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h2 className="font-semibold text-slate-900">🔥 Most Borrowed Books (This Academic Year)</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">#</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Genre</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Borrows</th>
              <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {BOOKS.filter(b => b.rating >= 4).slice(0, 6).map((book, i) => (
              <tr key={book.id} className="table-row-hover">
                <td className="px-5 py-3 text-slate-400 font-bold">{i + 1}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-6 items-center justify-center rounded text-xs font-bold text-white book-cover" style={{ background: book.coverColor }}>
                      {book.coverText}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{book.title}</p>
                      <p className="text-xs text-slate-500">{book.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3"><span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">{book.genre}</span></td>
                <td className="px-5 py-3 font-semibold text-slate-800">{Math.floor(Math.random() * 50) + 20}</td>
                <td className="px-5 py-3 text-amber-500">{"★".repeat(book.rating)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
