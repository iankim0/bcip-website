type Event = {
  id: number
  title: string
  date: string
  location: string
  description: string
  tag: string
  status: "upcoming" | "past"
}

const events: Event[] = [
  {
    id: 1,
    title: "Middle East Crisis Simulation 2025",
    date: "Spring 2025",
    location: "Paresky Center, Williams College",
    description:
      "A multi-team crisis response simulation covering escalating diplomatic tensions in the Middle East, with delegations representing six nations.",
    tag: "Crisis Simulation",
    status: "upcoming",
  },
  {
    id: 2,
    title: "Asia-Pacific Policy Forum",
    date: "Fall 2024",
    location: "Schapiro Hall, Williams College",
    description:
      "Panel discussion on ASEAN trade policy and regional security frameworks, featuring alumni working in government and international organizations.",
    tag: "Policy Forum",
    status: "past",
  },
  {
    id: 3,
    title: "Nuclear Proliferation Simulation",
    date: "Winter 2025",
    location: "Hopkins Hall, Williams College",
    description:
      "High-stakes simulation of a multilateral nuclear disarmament negotiation, modeled on real UN treaty frameworks.",
    tag: "Crisis Simulation",
    status: "upcoming",
  },
]

export default function EventsSection() {
  return (
    <section id="events" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-bcip-purple text-sm font-semibold uppercase tracking-widest mb-3">
          What&apos;s Happening
        </p>
        <h2 className="text-bcip-near-black text-4xl font-bold mb-10">Events</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-bcip-purple/10 text-bcip-purple text-xs font-semibold rounded-full px-3 py-1">
                  {event.tag}
                </span>
                <span
                  className={`text-xs font-semibold rounded-full px-3 py-1 ${
                    event.status === "upcoming"
                      ? "bg-bcip-gold/20 text-bcip-gold-dark"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {event.status === "upcoming" ? "Upcoming" : "Past"}
                </span>
              </div>

              <h3 className="text-bcip-near-black text-lg font-bold mb-2">
                {event.title}
              </h3>

              <div className="flex flex-col gap-1 mb-3">
                <p className="text-gray-400 text-xs">📅 {event.date}</p>
                <p className="text-gray-400 text-xs">📍 {event.location}</p>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed flex-1">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
