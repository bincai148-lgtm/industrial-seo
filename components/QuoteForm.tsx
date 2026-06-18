"use client"

import { useState, FormEvent } from "react"

interface QuoteFormProps {
  machineName?: string
  buttonLabel?: string
  className?: string
}

export default function QuoteForm({ machineName, buttonLabel = "Request Quote →", className = "" }: QuoteFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState(machineName ? `I'm interested in: ${machineName}` : "")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, product: machineName }),
      })
      if (!res.ok) throw new Error("Failed")
      setSubmitted(true)
    } catch {
      alert("Failed to send. Please email us directly at sales@icesnow.cn")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className={`border rounded-xl p-6 bg-green-50 text-center ${className}`}>
        <p className="font-semibold text-green-800">Thank you!</p>
        <p className="text-sm text-green-600 mt-1">We will get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`border rounded-xl p-6 bg-gray-50 ${className}`}>
      <h3 className="font-semibold text-lg mb-3">Request a Quote</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            rows={3}
            placeholder="Tell us about your ice production needs..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Sending..." : buttonLabel}
        </button>
        <p className="text-xs text-gray-400 text-center">
          Or email: <a href="mailto:sales@icesnow.cn" className="text-blue-600 hover:underline">sales@icesnow.cn</a>
        </p>
      </div>
    </form>
  )
}
