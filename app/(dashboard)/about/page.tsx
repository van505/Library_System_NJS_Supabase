export default function AboutPage() {
  const team = [
    { name: "Mrs. Rosa Librarian", role: "Head Librarian", initials: "RL" },
    { name: "Mr. Carlo Delos Santos", role: "Assistant Librarian", initials: "CD" },
    { name: "Ms. Ana Reyes", role: "Library Aide", initials: "AR" },
  ];

  const features = [
    { icon: "🤖", label: "AI Book Finder", desc: "Instantly find any book using natural language" },
    { icon: "📚", label: "Digital Catalog", desc: "Browse our complete collection online" },
    { icon: "🔖", label: "Online Reservations", desc: "Reserve books before visiting" },
    { icon: "📊", label: "Usage Analytics", desc: "Insights into reading trends" },
    { icon: "💸", label: "Fine Management", desc: "View and pay overdue fines online" },
    { icon: "📖", label: "Borrowing History", desc: "Track all your past and active borrows" },
  ];

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-8 text-white">
        <h1 className="text-3xl font-bold">About Our Library 📚</h1>
        <p className="mt-3 text-blue-100 leading-relaxed">
          Westview School Library has been the center of knowledge and learning since 2005.
          We are committed to fostering a love of reading and lifelong learning through
          our diverse collection and modern digital tools.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="mb-2 font-bold text-blue-900">🎯 Mission</h2>
          <p className="text-sm leading-relaxed text-blue-800">
            To provide equitable access to knowledge and information resources that support the
            academic achievement and personal growth of every student and staff member.
          </p>
        </div>
        <div className="rounded-xl border border-violet-100 bg-violet-50 p-5">
          <h2 className="mb-2 font-bold text-violet-900">🌟 Vision</h2>
          <p className="text-sm leading-relaxed text-violet-800">
            A dynamic, student-centered library that inspires curiosity, critical thinking,
            and a lifelong passion for reading and learning.
          </p>
        </div>
      </div>

      {/* Features */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">✨ System Features</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {features.map(f => (
            <div key={f.label} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-xl">{f.icon}</span>
              <div>
                <p className="font-semibold text-slate-900">{f.label}</p>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Library Hours */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-bold text-slate-900">🕐 Library Hours</h2>
        <div className="space-y-2 text-sm">
          {[
            { day: "Monday – Friday", hours: "7:00 AM – 6:00 PM" },
            { day: "Saturday", hours: "8:00 AM – 5:00 PM" },
            { day: "Sunday", hours: "Closed" },
            { day: "Holidays", hours: "Closed" },
          ].map(h => (
            <div key={h.day} className="flex justify-between border-b border-slate-50 py-1.5 last:border-0">
              <span className="text-slate-600">{h.day}</span>
              <span className={`font-semibold ${h.hours === "Closed" ? "text-red-500" : "text-slate-900"}`}>{h.hours}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">👩‍💼 Our Team</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {team.map(m => (
            <div key={m.name} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-lg font-bold text-white shadow">
                {m.initials}
              </div>
              <p className="mt-3 font-semibold text-slate-900">{m.name}</p>
              <p className="text-xs text-slate-500">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
