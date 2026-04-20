import BCIPWordmark from "./BCIPWordmark"

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-bcip-purple flex flex-col items-center justify-center relative px-6 pt-[72px]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
      />

      <div className="relative flex flex-col items-center text-center gap-12 max-w-4xl mx-auto">
        {/* Brand identity block */}
        <div className="flex items-center gap-6 sm:gap-8">
          <BCIPWordmark className="fill-white h-16 sm:h-20 md:h-24 w-auto" />
          <span className="w-px self-stretch bg-white/35" />
          <span className="text-white text-left text-xs sm:text-sm tracking-[0.25em] uppercase leading-relaxed">
            Berkshire Center<br />for International<br />Policy
          </span>
        </div>

        {/* Divider */}
        <span className="block w-16 h-px bg-bcip-gold/50" />

        {/* Tagline */}
        <div className="flex flex-col gap-4 items-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-normal leading-snug max-w-2xl">
            Shaping Tomorrow&apos;s{" "}
            <em className="text-bcip-gold not-italic font-semibold">Global Policy</em>
          </h1>
          <p className="text-white/65 text-base sm:text-lg leading-relaxed max-w-xl">
            A student-run think tank at Williams College — researching,
            simulating, and debating the world&apos;s most pressing geopolitical challenges.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#events"
            className="bg-bcip-gold text-bcip-near-black font-semibold px-8 py-3 rounded-full hover:bg-bcip-gold-dark transition-colors tracking-wide"
          >
            Explore Our Work
          </a>
          <a
            href="#who-we-are"
            className="border border-white/50 text-white px-8 py-3 rounded-full hover:bg-white/10 transition-colors tracking-wide"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
