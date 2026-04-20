type BoardMember = {
  name: string
  role: string
  year: string
  focus: string
  initials: string
}

const board: BoardMember[] = [
  {
    name: "Alexandra Chen",
    role: "President",
    year: "Class of 2026",
    focus: "Indo-Pacific Security",
    initials: "AC",
  },
  {
    name: "Marcus Webb",
    role: "Vice President",
    year: "Class of 2026",
    focus: "Middle East Affairs",
    initials: "MW",
  },
  {
    name: "Priya Nair",
    role: "Director of Research",
    year: "Class of 2027",
    focus: "Nuclear Non-Proliferation",
    initials: "PN",
  },
  {
    name: "James Okafor",
    role: "Director of Events",
    year: "Class of 2026",
    focus: "African Union Policy",
    initials: "JO",
  },
  {
    name: "Sofia Morales",
    role: "Director of Communications",
    year: "Class of 2027",
    focus: "Climate Diplomacy",
    initials: "SM",
  },
  {
    name: "Ethan Park",
    role: "Treasurer",
    year: "Class of 2028",
    focus: "Trade & Economic Policy",
    initials: "EP",
  },
]

export default function BoardSection() {
  return (
    <section id="board" className="bg-bcip-off-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-bcip-purple text-sm font-semibold uppercase tracking-widest mb-3">
          Leadership
        </p>
        <h2 className="text-bcip-near-black text-4xl font-bold mb-2">Our Board</h2>
        <p className="text-gray-500 mb-12 max-w-xl">
          BCIP is led by Williams students committed to rigorous policy research and meaningful international discourse.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {board.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start"
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-bcip-purple flex items-center justify-center text-white font-semibold text-sm shrink-0">
                {member.initials}
              </div>

              {/* Info */}
              <div>
                <p className="text-bcip-near-black font-semibold">{member.name}</p>
                <p className="text-bcip-purple text-sm font-medium">{member.role}</p>
                <p className="text-gray-400 text-xs mt-1">{member.year}</p>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                  Focus:{" "}
                  <span className="text-bcip-near-black">{member.focus}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
