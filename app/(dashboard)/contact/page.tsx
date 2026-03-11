export default function ContactPage() {
  const contactInfo = [
    { icon: "📧", label: "Email", value: "library@school.edu", href: "mailto:library@school.edu" },
    { icon: "📞", label: "Phone", value: "+63 912 345 6789", href: "tel:+639123456789" },
    { icon: "📍", label: "Location", value: "Main Building, Ground Floor, Westview High School", href: "#" },
    { icon: "🕐", label: "Hours", value: "Mon–Fri: 7AM–6PM | Sat: 8AM–5PM", href: "#" },
  ];

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">✉️ Contact Us</h1>
        <p className="mt-1 text-sm text-slate-500">
          Reach out to the library staff for assistance with accounts, books, or system issues.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Contact Form */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="font-semibold text-slate-900">Send a Message</h2>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Your Name</label>
              <input
                type="text"
                placeholder="Full name"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Email Address</label>
              <input
                type="email"
                placeholder="you@school.edu"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Subject</label>
              <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-400 focus:outline-none">
                <option>Book Inquiry</option>
                <option>Account Issue</option>
                <option>Fine Dispute</option>
                <option>Feedback / Suggestion</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-600">Message</label>
              <textarea
                rows={4}
                placeholder="Type your message here…"
                className="w-full resize-none rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <button className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Send Message ↗
          </button>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          {contactInfo.map(c => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-200 hover:bg-blue-50/50 transition-all group"
            >
              <span className="text-2xl">{c.icon}</span>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{c.label}</p>
                <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">{c.value}</p>
              </div>
            </a>
          ))}

          <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
            <p className="font-semibold">💡 Quick Tip</p>
            <p className="mt-2 text-sm text-blue-100 leading-relaxed">
              For faster help, try our <a href="/ai-assistant" className="underline font-medium">AI Assistant</a> — it can instantly find books, check availability, and tell you which shelf a book is on.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
