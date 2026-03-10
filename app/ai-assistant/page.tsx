"use client";
import { useState, useRef, useEffect } from "react";
import { BOOKS, searchBooks, Book } from "@/lib/mock-data";

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
  books?: Book[];
  timestamp: Date;
};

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

  // Shelf-specific queries
  const shelfMatch = q.match(/shelf\s+([a-f]\d)/i);
  if (shelfMatch) {
    const shelf = shelfMatch[1].toUpperCase();
    results = BOOKS.filter((b) => b.shelfLocation === shelf);
    if (results.length > 0) {
      text = `📍 I found **${results.length} book(s)** on Shelf ${shelf}:`;
    } else {
      text = `I couldn't find any books on Shelf ${shelf}. Please double-check the shelf label.`;
    }
    return { text, books: results };
  }

  // Available only query
  if (q.includes("available") && (q.includes("which") || q.includes("what") || q.includes("show"))) {
    results = BOOKS.filter((b) => b.availableCopies > 0);
    text = `✅ **${results.length} books** are currently available for borrowing:`;
    return { text, books: results.slice(0, 6) };
  }

  // Author query
  const authorMatch = q.match(/by\s+(.+)/);
  if (authorMatch || q.includes("author") || q.includes("written by")) {
    const authorQ = authorMatch ? authorMatch[1] : q.replace(/author|written by/g, "").trim();
    results = BOOKS.filter((b) => b.author.toLowerCase().includes(authorQ.toLowerCase()));
    if (results.length > 0) {
      text = `📚 I found **${results.length} book(s)** matching that author:`;
    }
  }

  // High rating query
  if (q.includes("best") || q.includes("top") || q.includes("highly rated") || q.includes("recommended")) {
    results = BOOKS.filter((b) => b.rating >= 5);
    text = `⭐ Here are our **top-rated books** (5 stars):`;
    return { text, books: results };
  }

  // General search if not found yet
  if (results.length === 0) {
    results = searchBooks(userMessage);
  }

  if (results.length === 0) {
    return {
      text: `Sorry, I couldn't find any books matching **"${userMessage}"**. Try searching by:\n• A book title or partial title\n• Author name\n• Genre (e.g., "science", "history")\n• Shelf location (e.g., "Shelf B3")\n• Topic (e.g., "programming", "biology")`,
      books: [],
    };
  }

  if (!text) {
    const available = results.filter((b) => b.availableCopies > 0);
    text = `🔍 Found **${results.length} book(s)** matching "${userMessage}"${available.length < results.length ? ` — ${available.length} currently available` : ", all available"}:`;
  }

  return { text, books: results.slice(0, 6) };
}

const WELCOME: Message = {
  id: "welcome",
  role: "bot",
  text: "👋 Hi! I'm your **AI Book Finder**. I can help you:\n• Find books by title, author, or topic\n• Check availability and shelf location\n• Suggest related books\n\nWhat are you looking for today?",
  timestamp: new Date(),
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

    // Simulate AI thinking delay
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
    // Bold **text** support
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
    <div className="flex h-[calc(100vh-8rem)] gap-5">
      {/* Chat Panel */}
      <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-2xl">
            🤖
          </div>
          <div>
            <h1 className="font-bold text-white">AI Book Finder</h1>
            <p className="text-xs text-blue-100">Find any book on any shelf instantly</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 badge-pulse"></span>
            <span className="text-xs text-blue-100">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
            >
              {msg.role === "bot" && (
                <div className="mr-2 mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm shadow-sm">
                  🤖
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-tr-sm bg-blue-600 text-white"
                    : "rounded-tl-sm bg-slate-100 text-slate-800"
                }`}
              >
                <div className="space-y-0.5">{renderText(msg.text)}</div>

                {/* Book results */}
                {msg.books && msg.books.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {msg.books.map((book) => (
                      <a
                        key={book.id}
                        href={`/book/${book.id}`}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 hover:border-blue-200 hover:bg-blue-50 transition-all group"
                      >
                        <div
                          className="flex h-10 w-8 flex-shrink-0 items-center justify-center rounded text-xs font-bold text-white/90 book-cover"
                          style={{ background: book.coverColor }}
                        >
                          {book.coverText}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-xs leading-tight line-clamp-1">
                            {book.title}
                          </p>
                          <p className="text-xs text-slate-500">by {book.author}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-slate-400">📍 Shelf {book.shelfLocation}</span>
                            <span
                              className={`text-xs font-medium ${
                                book.availableCopies > 0 ? "text-emerald-600" : "text-red-500"
                              }`}
                            >
                              {book.availableCopies > 0
                                ? `✓ ${book.availableCopies} available`
                                : "✗ All borrowed"}
                            </span>
                          </div>
                        </div>
                        <span className="text-slate-300 group-hover:text-blue-400 text-sm">›</span>
                      </a>
                    ))}
                  </div>
                )}

                <p className="mt-1.5 text-right text-[10px] opacity-50">
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex items-center gap-2 animate-fadeIn">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm">
                🤖
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3">
                <div className="flex items-center gap-1">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="border-t border-slate-100 px-4 py-3">
            <p className="mb-2 text-xs font-medium text-slate-500">💡 Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-slate-200 p-3">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me to find a book, check availability, or locate a shelf…"
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-1.5"
            >
              Send ↗
            </button>
          </form>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="hidden w-72 flex-shrink-0 space-y-4 lg:block">
        {/* Capabilities */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 font-semibold text-slate-900">🤖 What I can do</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              { icon: "📚", text: "Find books by title, author, or subject" },
              { icon: "📍", text: "Show exact shelf and section locations" },
              { icon: "✅", text: "Check real-time availability" },
              { icon: "💡", text: "Suggest similar or related books" },
              { icon: "🔢", text: "Search by ISBN or book ID" },
              { icon: "📋", text: "List all books in a genre" },
            ].map((item) => (
              <li key={item.text} className="flex gap-2">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Searches */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 font-semibold text-slate-900">⚡ Quick Searches</h2>
          <div className="space-y-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="w-full rounded-lg bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-slate-100"
              >
                "{s}"
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
          <h2 className="mb-3 font-semibold">📊 Library Stats</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-100">Total Books</span>
              <span className="font-bold">{BOOKS.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Available</span>
              <span className="font-bold">{BOOKS.filter((b) => b.availableCopies > 0).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Genres</span>
              <span className="font-bold">{new Set(BOOKS.map((b) => b.genre)).size}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
