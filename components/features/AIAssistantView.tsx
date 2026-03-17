"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { BOOKS, searchBooks, Book } from "@/lib/mock-data";

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
  books?: Book[];
  timestamp: Date;
};

interface AIAssistantViewProps {
  isPublic?: boolean;
}

const SUGGESTIONS = [
  "Where can I find programming books?",
  "Show me available science books",
  "Find books by Dr. Alan Turing",
  "What books are on Shelf B3?",
  "I need history books",
  "Artificial intelligence books?",
  "Show highly rated books",
  "Which books are currently available?",
];

function generateBotResponse(userMessage: string): { text: string; books: Book[] } {
  const q = userMessage.toLowerCase();
  let results: Book[] = [];
  let text = "";

  const shelfMatch = q.match(/shelf\s+([a-f]\d)/i);
  if (shelfMatch) {
    const shelf = shelfMatch[1].toUpperCase();
    results = BOOKS.filter((b) => b.shelfLocation === shelf);
    text = results.length > 0
      ? `📍 I found **${results.length} book(s)** on Shelf ${shelf}:`
      : `I couldn't find any books on Shelf ${shelf}. Please double-check the shelf label.`;
    return { text, books: results };
  }

  if (q.includes("available") && (q.includes("which") || q.includes("what") || q.includes("show"))) {
    results = BOOKS.filter((b) => b.availableCopies > 0);
    text = `✅ **${results.length} books** are currently available for borrowing:`;
    return { text, books: results.slice(0, 6) };
  }

  const authorMatch = q.match(/by\s+(.+)/);
  if (authorMatch) {
    const authorName = authorMatch[1].trim();
    results = BOOKS.filter((b) => b.author.toLowerCase().includes(authorName.toLowerCase()));
    text = results.length > 0
      ? `📖 Found **${results.length} book(s)** by authors matching "${authorName}":`
      : `I couldn't find any books by an author named "${authorName}". Try a different name.`;
    return { text, books: results };
  }

  const keywords = ["programming", "science", "history", "math", "literature", "fiction", "philosophy", "technology", "biology", "physics", "chemistry", "economics", "psychology", "art", "music", "geography"];
  const matchedKeyword = keywords.find((kw) => q.includes(kw));
  if (matchedKeyword) {
    results = searchBooks(matchedKeyword);
    results = results.length ? results : BOOKS.filter((b) => b.genre.toLowerCase().includes(matchedKeyword));
    text = results.length > 0
      ? `📚 Here are **${Math.min(results.length, 6)} books** related to "${matchedKeyword}":`
      : `I couldn't find books on "${matchedKeyword}". Would you like to try a different topic?`;
    return { text, books: results.slice(0, 6) };
  }

  const aiKeywords = ["artificial intelligence", "ai", "machine learning", "deep learning", "neural"];
  if (aiKeywords.some((kw) => q.includes(kw))) {
    results = searchBooks("artificial intelligence");
    text = results.length > 0
      ? `🤖 Here are our **AI and Machine Learning** books:`
      : "I couldn't find specific AI books. Try searching for related topics like 'technology' or 'programming'.";
    return { text, books: results.slice(0, 6) };
  }

  results = searchBooks(q);
  if (results.length > 0) {
    text = `🔍 I found **${Math.min(results.length, 6)} result(s)** for your search:`;
    return { text, books: results.slice(0, 6) };
  }

  const helpResponses = [
    "I can help you find books! Try asking me:\n- **\"Programming books\"** — show coding/tech books\n- **\"Shelf B3\"** — find books by location\n- **\"By Alan Turing\"** — search by author\n- **\"Available books\"** — show what's borrowable",
    "I'm your library assistant! 📚 I can:\n- Locate books by **shelf** (e.g., Shelf A1)\n- Search by **author, title, or genre**\n- Check **availability** in real-time\n- Recommend books by **topic**",
  ];
  text = helpResponses[Math.floor(Math.random() * helpResponses.length)];
  return { text, books: [] };
}

export default function AIAssistantView({ isPublic = false }: AIAssistantViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: isPublic
        ? "👋 Hello! I'm the **LibraryMS AI Assistant**. I can help you find books, check availability, and locate any shelf — no account needed!\n\nSign in to borrow or reserve books."
        : "👋 Hello! I'm your **personal Library AI**. I can find any book, check availability, and locate any shelf instantly.\n\nWhat are you looking for today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function handleSend(text?: string) {
    const message = text ?? input.trim();
    if (!message) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: message,
      timestamp: new Date(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

    const { text: botText, books } = generateBotResponse(message);
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "bot",
      text: botText,
      books,
      timestamp: new Date(),
    };
    setIsTyping(false);
    setMessages((m) => [...m, botMsg]);
  }

  function renderText(text: string) {
    return text.split("\n").map((line, i) => {
      const parts = line.split(/\*\*(.+?)\*\*/g);
      return (
        <p key={i} className={i > 0 ? "mt-1" : ""}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
        </p>
      );
    });
  }

  return (
    <div
      className="flex h-[calc(100vh-8rem)] gap-5"
      style={{
        background: isPublic
          ? "linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)"
          : "transparent",
      }}
    >
      {/* ── Chat Panel ──────────────────────────────────── */}
      <div
        className="flex flex-1 flex-col rounded-2xl overflow-hidden shadow-2xl"
        style={{
          border: "1px solid rgba(99,102,241,0.2)",
          boxShadow: "0 0 0 1px rgba(99,102,241,0.1), 0 20px 60px rgba(99,102,241,0.15)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 px-5 py-4"
          style={{
            background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
          }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-inner">
            🤖
          </div>
          <div>
            <h1 className="font-bold text-white text-base">AI Book Finder</h1>
            <p className="text-xs text-indigo-200">Find any book on any shelf instantly</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 badge-pulse shadow-sm shadow-emerald-400/50" />
            <span className="text-xs font-medium text-indigo-100">Online</span>
          </div>
        </div>

        {/* Public auth notice */}
        {isPublic && (
          <div
            className="flex items-center justify-between gap-3 border-b px-5 py-2.5"
            style={{ background: "linear-gradient(90deg, #fffbeb, #fefce8)", borderColor: "#fde68a" }}
          >
            <p className="text-xs text-amber-700 font-medium">
              🔑 Browsing as guest &mdash; sign in to borrow or reserve books.
            </p>
            <Link
              href="/auth/login"
              className="flex-shrink-0 rounded-lg px-3 py-1 text-xs font-bold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
            >
              Sign In
            </Link>
          </div>
        )}

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4"
          style={{
            background: "linear-gradient(180deg, #f8faff 0%, #faf5ff 50%, #f0f9ff 100%)",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
            >
              {msg.role === "bot" && (
                <div
                  className="mr-2 mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-2xl text-sm shadow-md"
                  style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
                >
                  🤖
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === "user"
                    ? "rounded-tr-sm text-white"
                    : "rounded-tl-sm text-slate-800 border border-indigo-100"
                }`}
                style={
                  msg.role === "user"
                    ? { background: "linear-gradient(135deg, #4f46e5, #2563eb)" }
                    : { background: "rgba(255,255,255,0.95)" }
                }
              >
                <div className="space-y-0.5">{renderText(msg.text)}</div>

                {/* Book results */}
                {msg.books && msg.books.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {msg.books.map((book) => (
                      <div
                        key={book.id}
                        className="rounded-xl overflow-hidden border shadow-sm"
                        style={{ borderColor: "rgba(99,102,241,0.15)" }}
                      >
                        <a
                          href={`/book/${book.id}`}
                          className="flex items-center gap-3 p-2.5 hover:bg-indigo-50/50 transition-colors group"
                        >
                          <div
                            className="flex h-10 w-8 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white/90 book-cover shadow-sm"
                            style={{ background: book.coverColor }}
                          >
                            {book.coverText}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-xs leading-tight line-clamp-1">
                              {book.title}
                            </p>
                            <p className="text-xs text-slate-500">by {book.author}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-slate-400">📍 Shelf {book.shelfLocation}</span>
                              <span className={`text-xs font-medium ${book.availableCopies > 0 ? "text-emerald-600" : "text-red-500"}`}>
                                {book.availableCopies > 0 ? `✓ ${book.availableCopies} available` : "✗ All borrowed"}
                              </span>
                            </div>
                          </div>
                          <span className="text-indigo-300 group-hover:text-indigo-500 text-sm">›</span>
                        </a>

                        {/* Action row */}
                        {isPublic ? (
                          <Link
                            href="/auth/login"
                            className="flex items-center justify-center gap-1.5 border-t py-1.5 text-xs font-semibold transition-colors hover:opacity-90"
                            style={{ background: "linear-gradient(90deg, #ede9fe, #dbeafe)", borderColor: "#c7d2fe", color: "#4f46e5" }}
                          >
                            🔑 Login to Borrow or Reserve
                          </Link>
                        ) : (
                          <div className="flex border-t" style={{ borderColor: "#e0e7ff" }}>
                            <button
                              disabled={book.availableCopies === 0}
                              className="flex-1 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-50"
                              style={{ color: "#4f46e5" }}
                            >
                              📖 Borrow
                            </button>
                            <div className="w-px" style={{ background: "#e0e7ff" }} />
                            <button className="flex-1 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                              🔖 Reserve
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-1.5 text-right text-[10px] opacity-40">
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex items-center gap-2 animate-fadeIn">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-2xl text-sm shadow-md"
                style={{ background: "linear-gradient(135deg, #4f46e5, #7c3aed)" }}
              >
                🤖
              </div>
              <div
                className="rounded-2xl rounded-tl-sm px-4 py-3 border shadow-sm"
                style={{ background: "rgba(255,255,255,0.95)", borderColor: "#e0e7ff" }}
              >
                <div className="flex items-center gap-1">
                  <span className="typing-dot" style={{ background: "#6366f1" }} />
                  <span className="typing-dot" style={{ background: "#6366f1" }} />
                  <span className="typing-dot" style={{ background: "#6366f1" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div
            className="border-t px-4 py-3"
            style={{ background: "rgba(238,242,255,0.8)", borderColor: "#e0e7ff" }}
          >
            <p className="mb-2 text-xs font-semibold" style={{ color: "#6366f1" }}>💡 Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="rounded-full px-3 py-1 text-xs font-medium transition-all hover:scale-105 hover:shadow-sm"
                  style={{
                    background: "linear-gradient(135deg, #ede9fe, #dbeafe)",
                    border: "1px solid #c7d2fe",
                    color: "#4f46e5",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div
          className="border-t p-3"
          style={{ background: "rgba(255,255,255,0.95)", borderColor: "#e0e7ff" }}
        >
          <form
            className="flex gap-2"
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me to find a book, check availability, or locate a shelf…"
              className="flex-1 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition-all"
              style={{
                background: "#f5f3ff",
                border: "1px solid #c7d2fe",
                color: "#1e1b4b",
              }}
              onFocus={(e) => { e.target.style.borderColor = "#6366f1"; e.target.style.background = "#fff"; }}
              onBlur={(e) => { e.target.style.borderColor = "#c7d2fe"; e.target.style.background = "#f5f3ff"; }}
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              style={{
                background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                boxShadow: "0 4px 14px rgba(99,102,241,0.4)",
              }}
            >
              Send ↗
            </button>
          </form>
        </div>
      </div>

      {/* ── Right Sidebar ─────────────────────────────── */}
      <aside className="hidden w-72 flex-shrink-0 space-y-4 lg:block">
        {/* Capabilities */}
        <div
          className="rounded-2xl p-5 shadow-md"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
        >
          <h2 className="mb-3 font-bold" style={{ color: "#4f46e5" }}>🤖 What I can do</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              { icon: "📚", text: "Find books by title, author, or subject" },
              { icon: "📍", text: "Show exact shelf and section locations" },
              { icon: "✅", text: "Check real-time availability" },
              { icon: "💡", text: "Suggest similar or related books" },
              { icon: "🔢", text: "Search by ISBN or book ID" },
              { icon: "📋", text: "List all books in a genre" },
            ].map((item) => (
              <li key={item.text} className="flex gap-2 items-start">
                <span className="mt-0.5">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Searches */}
        <div
          className="rounded-2xl p-5 shadow-md"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
        >
          <h2 className="mb-3 font-bold" style={{ color: "#4f46e5" }}>⚡ Quick Searches</h2>
          <div className="space-y-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="w-full rounded-xl px-3 py-2 text-left text-xs transition-all hover:scale-[1.01]"
                style={{
                  background: "#f5f3ff",
                  border: "1px solid #e0e7ff",
                  color: "#4338ca",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLButtonElement).style.background = "linear-gradient(135deg, #ede9fe, #dbeafe)";
                  (e.target as HTMLButtonElement).style.borderColor = "#a5b4fc";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLButtonElement).style.background = "#f5f3ff";
                  (e.target as HTMLButtonElement).style.borderColor = "#e0e7ff";
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Sign-in CTA or Library Stats */}
        {isPublic ? (
          <div
            className="rounded-2xl p-5 text-white shadow-xl"
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
              boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
            }}
          >
            <h2 className="mb-2 font-bold">📖 Want to borrow?</h2>
            <p className="mb-4 text-sm text-indigo-200">Sign in to borrow, reserve, and track your reading history.</p>
            <Link
              href="/auth/login"
              className="flex items-center justify-center gap-2 rounded-xl bg-white/20 py-2.5 text-sm font-bold text-white hover:bg-white/30 transition-all backdrop-blur-sm border border-white/20"
            >
              🔑 Sign In
            </Link>
            <Link
              href="/auth/register"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/20 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10 transition-all"
            >
              ✏️ Register as Student
            </Link>
          </div>
        ) : (
          <div
            className="rounded-2xl p-5 text-white shadow-xl"
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #06b6d4 100%)",
              boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
            }}
          >
            <h2 className="mb-3 font-bold">📊 Library Stats</h2>
            <div className="space-y-2 text-sm">
              {[
                { label: "Total Books", value: BOOKS.length },
                { label: "Available Now", value: BOOKS.filter((b) => b.availableCopies > 0).length },
                { label: "Genres", value: new Set(BOOKS.map((b) => b.genre)).size },
                { label: "Authors", value: new Set(BOOKS.map((b) => b.author)).size },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-indigo-200">{stat.label}</span>
                  <span className="font-bold text-white text-base">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
