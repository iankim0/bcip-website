"use client"

import { useState } from "react"
import Image from "next/image"

export default function LoginSection() {
  const [form, setForm] = useState({ email: "", password: "" })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
  }

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-bcip-near-black placeholder:text-gray-400 focus:outline-none focus:border-bcip-purple transition-colors"

  return (
    <section id="login" className="bg-bcip-near-black py-24 px-6">
      <div className="max-w-sm mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <Image
              src="/bcip.svg"
              alt="BCIP"
              width={100}
              height={36}
            />
          </div>

          <h2 className="text-bcip-purple text-2xl font-bold text-center mb-1">
            Member Login
          </h2>
          <p className="text-gray-400 text-sm text-center mb-6">
            BCIP member access only
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email address"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={inputClass}
            />
            <button
              type="submit"
              className="w-full bg-bcip-purple text-white font-semibold py-3 rounded-full hover:bg-bcip-purple-dark transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="text-center mt-4">
            <a
              href="#"
              className="text-bcip-purple/60 text-sm hover:text-bcip-purple transition-colors"
            >
              Forgot password?
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
