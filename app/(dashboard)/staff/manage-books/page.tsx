"use client";
import { useState } from "react";
import { BOOKS } from "@/lib/mock-data";

export default function ManageBooksPage() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = BOOKS.filter(
    b => b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.genre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">📝 Manage Books</h1>
          <p className="mt-1 text-sm text-slate-500">Add, edit, or remove books from the library collection.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          + Add New Book
        </button>
      </div>

      {/* Add Book Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg animate-scaleIn rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Add New Book</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-slate-700 text-xl">✕</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "Title", placeholder: "Book title" },
                { label: "Author", placeholder: "Author name" },
                { label: "ISBN", placeholder: "978-..." },
                { label: "Genre", placeholder: "Genre" },
                { label: "Shelf Location", placeholder: "e.g., B3" },
                { label: "Total Copies", placeholder: "Number of copies", type: "number" },
                { label: "Published Year", placeholder: "2024", type: "number" },
                { label: "Pages", placeholder: "Number of pages", type: "number" },
              ].map(f => (
                <div key={f.label} className="space-y-1">
                  <label className="block text-xs font-medium text-slate-600">{f.label}</label>
                  <input
                    type={f.type ?? "text"}
                    placeholder={f.placeholder}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
                  />
                </div>
              ))}
              <div className="col-span-2 space-y-1">
                <label className="block text-xs font-medium text-slate-600">Description</label>
                <textarea
                  rows={3}
                  placeholder="Book description…"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none resize-none"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 rounded-xl border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search books by title, author, or genre…"
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Books Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">All Books ({filtered.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Book</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Genre</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Shelf</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Copies</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Available</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Rating</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(book => (
                <tr key={book.id} className="table-row-hover">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-7 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white book-cover"
                        style={{ background: book.coverColor }}
                      >
                        {book.coverText}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 line-clamp-1">{book.title}</p>
                        <p className="text-xs text-slate-500">{book.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3"><span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">{book.genre}</span></td>
                  <td className="px-5 py-3 text-slate-600">Shelf {book.shelfLocation}</td>
                  <td className="px-5 py-3 text-center font-medium text-slate-800">{book.totalCopies}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${book.availableCopies > 0 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                      {book.availableCopies} avail.
                    </span>
                  </td>
                  <td className="px-5 py-3 text-amber-400">{"★".repeat(book.rating)}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1">
                      <button className="rounded px-2 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50">Edit</button>
                      <button className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
