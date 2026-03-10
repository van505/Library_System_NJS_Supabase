import Link from "next/link";
import { BOOKS, FAVORITE_BOOK_IDS } from "@/lib/mock-data";

export default function FavoritesPage() {
  const favorites = BOOKS.filter((b) => FAVORITE_BOOK_IDS.includes(b.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">❤️ Favorites</h1>
        <p className="mt-1 text-sm text-slate-500">Your saved and wishlisted books.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <p className="text-4xl">💔</p>
          <p className="mt-3 font-medium text-slate-600">No favorites yet</p>
          <Link href="/catalog" className="mt-3 text-sm text-blue-600 hover:underline">Find books to save →</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((book, i) => (
            <div
              key={book.id}
              className={`book-card-hover animate-fadeIn stagger-${Math.min(i + 1, 5)} group relative overflow-hidden rounded-xl border border-slate-200 bg-white`}
            >
              {/* Remove button */}
              <button className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-sm hover:bg-rose-50 transition-colors text-sm"
                title="Remove from favorites">
                ❤️
              </button>

              <Link href={`/book/${book.id}`}>
                <div
                  className="flex h-32 items-center justify-center text-4xl font-bold text-white/80 book-cover"
                  style={{ background: `linear-gradient(135deg, ${book.coverColor}, ${book.coverColor}99)` }}
                >
                  {book.coverText}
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
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-slate-400">📍 Shelf {book.shelfLocation}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        book.availableCopies > 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                      }`}
                    >
                      {book.availableCopies > 0 ? `${book.availableCopies} available` : "Borrowed"}
                    </span>
                  </div>
                  <button className="mt-3 w-full rounded-lg bg-blue-600 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors">
                    {book.availableCopies > 0 ? "Borrow Now" : "Reserve"}
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
        💡 <strong>Tip:</strong> Click the heart icon on any book in the catalog to save it to your favorites. Favorited books are always shown here even when borrowed elsewhere.
      </div>
    </div>
  );
}
