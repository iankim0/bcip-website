const pillars = [
  {
    title: "Research",
    description: "Original policy papers and briefings on global security, trade, and diplomacy.",
  },
  {
    title: "Simulation",
    description: "Immersive crisis simulations that place students in high-stakes diplomatic roles.",
  },
  {
    title: "Dialogue",
    description: "Open forums and speaker events connecting students with policy professionals.",
  },
]

export default function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="bg-bcip-off-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: text */}
          <div>
            <p className="text-bcip-purple text-sm font-semibold uppercase tracking-widest mb-3">
              About BCIP
            </p>
            <h2 className="text-bcip-near-black text-4xl font-bold mb-6">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Berkshire Center for International Policy (BCIP) is a student-run
              think tank based at Williams College in Williamstown, Massachusetts. We
              exist to bridge the gap between academic study and real-world policy
              engagement.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our members research emerging issues in international relations —
              from nuclear proliferation to climate diplomacy — and present their
              findings through publications, panels, and collaborative projects.
            </p>
            <p className="text-gray-600 leading-relaxed">
              BCIP is open to all Williams students regardless of major or prior
              experience. What unites us is a belief that rigorous thinking and
              civil discourse can make a difference.
            </p>
          </div>

          {/* Right: pillars card */}
          <div className="bg-bcip-purple text-white rounded-2xl p-8 flex flex-col gap-6">
            <h3 className="text-bcip-gold text-sm font-semibold uppercase tracking-widest">
              What We Do
            </h3>
            {pillars.map((p) => (
              <div key={p.title}>
                <p className="text-bcip-gold font-bold text-lg mb-1">{p.title}</p>
                <p className="text-white/75 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
