"use client"

import { useEffect, useState } from "react"
import BCIPWordmark from "./BCIPWordmark"

const leftLinks = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Events", href: "#events" },
]

const rightLinks = [
  { label: "Board", href: "#board" },
  { label: "Contact", href: "#contact" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  const linkClass =
    "nav-link-underline text-white/75 hover:text-white text-sm tracking-wide transition-colors uppercase"

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-bcip-purple transition-shadow duration-200 ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        {/* Left links */}
        <div className="hidden md:flex items-center gap-8 flex-1">
          {leftLinks.map((l) => (
            <a key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </a>
          ))}
        </div>

        {/* Center: BCIP wordmark | divider | full name */}
        <a
          href="#hero"
          className="flex items-center gap-4 shrink-0 group"
          aria-label="BCIP Home"
        >
          <BCIPWordmark className="fill-white h-8 w-auto" />
          <span className="w-px h-8 bg-white/40" />
          <span className="text-white text-xs tracking-[0.2em] uppercase leading-tight hidden sm:block">
            Berkshire Center<br />for International Policy
          </span>
        </a>

        {/* Right links */}
        <div className="hidden md:flex items-center gap-8 flex-1 justify-end">
          {rightLinks.map((l) => (
            <a key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </a>
          ))}
          <a
            href="#login"
            className="bg-bcip-gold text-bcip-near-black text-sm font-semibold px-5 py-2 rounded-full hover:bg-bcip-gold-dark transition-colors tracking-wide"
          >
            Login
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2 ml-auto"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-white mb-1.5" />
          <span className="block w-6 h-0.5 bg-white mb-1.5" />
          <span className="block w-6 h-0.5 bg-white" />
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-bcip-purple border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {[...leftLinks, ...rightLinks].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white text-sm uppercase tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#login"
            className="bg-bcip-gold text-bcip-near-black text-sm font-semibold px-5 py-2 rounded-full text-center hover:bg-bcip-gold-dark transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </a>
        </div>
      )}
    </nav>
  )
}
