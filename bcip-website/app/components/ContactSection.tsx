"use client"

import { useState } from "react"

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    "w-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-bcip-gold transition-colors"

  return (
    <section id="contact" className="bg-bcip-purple py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <p className="text-bcip-gold text-sm font-semibold uppercase tracking-widest mb-3">
              Reach Out
            </p>
            <h2 className="text-white text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-white/75 leading-relaxed mb-6">
              Interested in joining BCIP, collaborating on research, or
              bringing us to your event? We&apos;d love to hear from you.
            </p>
            <a
              href="mailto:bcip@williams.edu"
              className="text-bcip-gold underline underline-offset-4 hover:text-bcip-gold-dark transition-colors"
            >
              bcip@williams.edu
            </a>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="bg-white/10 rounded-2xl p-8 text-center">
                <p className="text-bcip-gold text-2xl font-bold mb-2">Thank you!</p>
                <p className="text-white/75">
                  We&apos;ve received your message and will be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
                <textarea
                  placeholder="Your message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={inputClass + " resize-none"}
                />
                <button
                  type="submit"
                  className="bg-bcip-gold text-bcip-near-black font-semibold px-8 py-3 rounded-full hover:bg-bcip-gold-dark transition-colors self-start"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
