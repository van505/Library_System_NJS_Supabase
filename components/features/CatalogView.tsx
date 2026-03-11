"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BOOKS, GENRES } from "@/lib/mock-data";

interface CatalogViewProps {
  isPublic?: boolean;
}

export default function CatalogView({ isPublic = false }: CatalogViewProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState("title");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const PER_PAGE = 9;

  const filtered = useMemo(() => {
    let books = [...BOOKS];
    if (search.trim()) {
      const q = search.toLowerCase();
      books = books.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q) ||
          b.tags.some((t) => t.includes(q))
      );
    }
    if (genre !== "All") books = books.filter((b) => b.genre === genre);
    if (availability === "available") books = books.filter((b) => b.availableCopies > 0);
    if (availability === "unavailable") books = books.filter((b) => b.availableCopies === 0);
    if (sort === "title") books.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "author") books.sort((a, b) => a.author.localeCompare(b.author));
    if (sort === "rating") books.sort((a, b) => b.rating - a.rating);
    if (sort === "newest") books.sort((a, b) => b.published - a.published);
    return books;
  }, [search, genre, availability, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">📚 Book Catalog</h1>
        <p className="mt-1 text-sm text-slate-500">
          Browse and search {BOOKS.length} books across all genres and sections.
          {isPublic && (
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-medium text-blue-600">
              🔑 Sign in to borrow or reserve books
            </span>
          )}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search by title, author, genre, or keyword…"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={genre}
              onChange={(e) => { setGenre(e.target.value); setPage(1); }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="All">All Genres</option>
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
            <select
              value={availability}
              onChange={(e) => { setAvailability(e.target.value); setPage(1); }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Books</option>
              <option value="available">Available Only</option>
              <option value="unavailable">Borrowed</option>
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="title">Sort: Title A–Z</option>
              <option value="author">Sort: Author</option>
              <option value="rating">Sort: Rating</option>
              <option value="newest">Sort: Newest</option>
            </select>
            {/* View Toggle */}
            <div className="flex rounded-lg border border-slate-200 overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-2 text-sm transition-colors ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
              >⊞</button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-2 text-sm border-l border-slate-200 transition-colors ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
              >☰</button>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Showing <strong>{paginated.length}</strong> of <strong>{filtered.length}</strong> results
          {search && <> for &ldquo;<strong>{search}</strong>&rdquo;</>}
        </p>
      </div>

      {/* Genre chips */}
      <div className="flex flex-wrap gap-2">
        {["All", ...GENRES].map((g) => (
          <button
            key={g}
            onClick={() => { setGenre(g); setPage(1); }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              genre === g
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Book Grid/List */}
      {paginated.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16">
          <p className="text-4xl">📭</p>
          <p className="mt-3 font-medium text-slate-600">No books found</p>
          <p className="text-sm text-slate-400">Try adjusting your search or filters</p>
          <button
            onClick={() => { setSearch(""); setGenre("All"); setAvailability("all"); }}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((book, i) => (
            <Link
              key={book.id}
              href={`/book/${book.id}`}
              className={`book-card-hover animate-fadeIn stagger-${Math.min(i + 1, 5)} group block overflow-hidden rounded-xl border border-slate-200 bg-white`}
            >
              {/* Cover */}
              <div
                className="relative flex h-32 items-center justify-center book-cover"
                style={{ background: `linear-gradient(135deg, ${book.coverColor}, ${book.coverColor}cc)` }}
              >
                <span className="text-4xl font-black text-white/80 select-none">{book.coverText}</span>
                <span
                  className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-xs font-semibold ${
                    book.availableCopies > 0 ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                  }`}
                >
                  {book.availableCopies > 0 ? `${book.availableCopies} avail.` : "Borrowed"}
                </span>
              </div>
              <div className="p-4">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                    {book.genre}
                  </span>
                  <span className="text-xs text-amber-500">{"★".repeat(book.rating)}</span>
                </div>
                <h3 className="font-semibold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {book.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">by {book.author}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span>📍 Shelf {book.shelfLocation}</span>
                  <span>{book.published}</span>
                </div>
                {/* Auth-gated action */}
                {isPublic ? (
                  <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); router.push("/auth/login"); }}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
                  >
                    🔑 Login to Borrow
                  </button>
                ) : (
                  <button
                    disabled={book.availableCopies === 0}
                    className="mt-3 w-full rounded-lg bg-blue-600 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-40"
                  >
                    {book.availableCopies > 0 ? "📖 Borrow" : "🔖 Reserve"}
                  </button>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Book</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Author</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Genre</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Shelf</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginated.map((book) => (
                <tr key={book.id} className="table-row-hover">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-7 items-center justify-center rounded text-xs font-bold text-white flex-shrink-0 book-cover"
                        style={{ background: book.coverColor }}
                      >
                        {book.coverText}
                      </div>
                      <Link href={`/book/${book.id}`} className="font-medium text-slate-800 hover:text-blue-600 line-clamp-1">
                        {book.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{book.author}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">{book.genre}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">Shelf {book.shelfLocation}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      book.availableCopies > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      {book.availableCopies > 0 ? `${book.availableCopies} available` : "All Borrowed"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {isPublic ? (
                      <Link href="/auth/login" className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition-colors whitespace-nowrap">
                        🔑 Login
                      </Link>
                    ) : (
                      <button disabled={book.availableCopies === 0} className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-40">
                        {book.availableCopies > 0 ? "Borrow" : "Reserve"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
          >
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                page === p
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
