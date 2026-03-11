import { notFound } from "next/navigation";
import Link from "next/link";
import { BOOKS } from "@/lib/mock-data";

interface BookDetailViewProps {
  bookId: string;
  isPublic?: boolean;
}

export default function BookDetailView({ bookId, isPublic = false }: BookDetailViewProps) {
  const book = BOOKS.find((b) => b.id === Number(bookId));
  if (!book) return notFound();

  const related = BOOKS.filter((b) => b.genre === book.genre && b.id !== book.id).slice(0, 4);
  const catalogHref = "/catalog";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link href={catalogHref} className="hover:text-blue-600 transition-colors">
          Catalog
        </Link>
        <span>›</span>
        <span className="text-slate-900 font-medium">{book.title}</span>
      </nav>

      {/* Main book info */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-[260px_1fr]">
          {/* Cover panel */}
          <div
            className="flex flex-col items-center justify-center p-8 book-cover min-h-[280px]"
            style={{ background: `linear-gradient(135deg, ${book.coverColor}, ${book.coverColor}99)` }}
          >
            <span className="text-7xl font-black text-white/80 select-none">{book.coverText}</span>
            <p className="mt-4 text-center text-sm font-semibold text-white/80">{book.genre}</p>
          </div>

          {/* Details panel */}
          <div className="p-6 md:p-8">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {book.genre}
              </span>
              {book.genre2 && (
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  {book.genre2}
                </span>
              )}
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {book.section}
              </span>
              <span
                className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${
                  book.availableCopies > 0
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {book.availableCopies > 0
                  ? `✓ ${book.availableCopies} of ${book.totalCopies} Available`
                  : "⚠ All Copies Borrowed"}
              </span>
            </div>

            <h1 className="text-2xl font-bold leading-tight text-slate-900">{book.title}</h1>
            <p className="mt-1 text-base text-slate-600">by {book.author}</p>

            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < book.rating ? "text-amber-400" : "text-slate-200"}>★</span>
              ))}
              <span className="ml-1 text-sm text-slate-500">({book.rating}/5)</span>
            </div>

            <p className="mt-4 leading-relaxed text-sm text-slate-700">{book.description}</p>

            {/* Metadata table */}
            <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm sm:grid-cols-3">
              {[
                { label: "ISBN", value: book.isbn },
                { label: "Published", value: book.published.toString() },
                { label: "Pages", value: book.pages.toString() },
                { label: "Shelf", value: `Shelf ${book.shelfLocation}` },
                { label: "Section", value: book.section },
                { label: "Total Copies", value: book.totalCopies.toString() },
              ].map((item) => (
                <div key={item.label} className="rounded-lg bg-slate-50 p-3">
                  <dt className="text-xs font-medium text-slate-400">{item.label}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-800">{item.value}</dd>
                </div>
              ))}
            </dl>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1">
              {book.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-200 px-2 py-0.5 text-xs text-slate-500">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              {isPublic ? (
                <>
                  <Link
                    href="/auth/login"
                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    🔑 Login to Borrow
                  </Link>
                  <Link
                    href="/auth/login"
                    className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    🔖 Login to Reserve
                  </Link>
                  <Link
                    href="/auth/register"
                    className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors"
                  >
                    ✏️ Register
                  </Link>
                </>
              ) : (
                <>
                  <button
                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
                    disabled={book.availableCopies === 0}
                  >
                    📖 Borrow Book
                  </button>
                  <button className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    🔖 Reserve
                  </button>
                  <button className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    ❤️ Add to Favorites
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Public sign-in nudge */}
      {isPublic && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-800">Want to borrow this book?</p>
            <p className="text-xs text-blue-600 mt-0.5">Sign in with your school account to borrow, reserve, and track your reading.</p>
          </div>
          <Link
            href="/auth/login"
            className="flex-shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Sign In →
          </Link>
        </div>
      )}

      {/* Shelf Location Visual */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold text-slate-900">📍 Shelf Location</h2>
        <div className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-100 p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white shadow">
            {book.shelfLocation}
          </div>
          <div>
            <p className="font-semibold text-slate-900">Shelf {book.shelfLocation} — {book.section}</p>
            <p className="text-sm text-slate-500">Walk to the <strong>{book.section}</strong> section of the library</p>
            <p className="mt-1 text-xs text-slate-400">
              Look for the &ldquo;{book.genre}&rdquo; label on the shelf marker
            </p>
          </div>
        </div>

        {/* Simple shelf map */}
        <div className="mt-4 flex flex-wrap gap-2">
          {["A1 – History", "A2 – Geography", "A3–A4 – Literature/Arts", "B3–B5 – Computer Science", "C1–C6 – Sciences", "D1–D2 – Humanities/Social", "E1–E2 – Social Sciences", "F1 – Arts"].map((shelf) => {
            const isHighlighted = shelf.includes(book.shelfLocation);
            return (
              <span
                key={shelf}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  isHighlighted
                    ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-300"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {shelf}
              </span>
            );
          })}
        </div>
      </div>

      {/* Related Books */}
      {related.length > 0 && (
        <div>
          <h2 className="mb-4 font-semibold text-slate-900">📚 Related Books in {book.genre}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {related.map((rb) => (
              <Link
                key={rb.id}
                href={`/book/${rb.id}`}
                className="book-card-hover group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <div
                  className="flex h-24 items-center justify-center text-3xl font-bold text-white/80 book-cover"
                  style={{ background: rb.coverColor }}
                >
                  {rb.coverText}
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold leading-tight text-slate-800 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {rb.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{rb.author}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-amber-400">{"★".repeat(rb.rating)}</span>
                    <span className={`text-xs font-medium ${rb.availableCopies > 0 ? "text-emerald-600" : "text-red-500"}`}>
                      {rb.availableCopies > 0 ? `${rb.availableCopies} avail.` : "Borrowed"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
