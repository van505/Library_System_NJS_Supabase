export default function ChatbotPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          AI Book Locator
        </h1>
        <p className="text-sm text-zinc-700">
          Ask natural language questions to find books and shelf locations. The
          chat logic will be wired to Supabase and AI in a later step.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className="flex flex-col rounded-lg border border-zinc-200 bg-white">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm text-zinc-700">
            <div className="rounded-md bg-zinc-100 px-3 py-2">
              Try asking:{" "}
              <span className="font-medium">
                “Where can I find books about data structures?”
              </span>
            </div>
          </div>
          <form className="flex items-center gap-2 border-t border-zinc-200 p-3">
            <input
              type="text"
              placeholder="Type your question"
              className="block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm shadow-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Send
            </button>
          </form>
        </section>
        <aside className="space-y-3 rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-700">
          <h2 className="text-sm font-semibold text-zinc-900">
            How this will work
          </h2>
          <p>
            Your questions will be used to search the Supabase catalog and
            return matching books with their shelf locations and availability.
          </p>
        </aside>
      </div>
    </div>
  );
}

