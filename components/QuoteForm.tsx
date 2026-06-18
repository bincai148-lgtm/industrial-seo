"use client"

import { useState, FormEvent } from "react"
import { useTranslations, useLocale } from "next-intl"

interface QuoteFormProps {
  machineName?: string
  buttonLabel?: string
  className?: string
}

export default function QuoteForm({ machineName, buttonLabel, className = "" }: QuoteFormProps) {
  const t = useTranslations("quote")
  const locale = useLocale()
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
        body: JSON.stringify({
          name,
          email,
          message,
          product: machineName,
          locale,
          source: window.location.href,
        }),
      })
      if (!res.ok) throw new Error("Failed")
      setSubmitted(true)
    } catch {
      alert(t("error_message"))
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className={`border rounded-xl p-6 bg-green-50 text-center ${className}`}>
        <p className="font-semibold text-green-800">{t("success_title")}</p>
        <p className="text-sm text-green-600 mt-1">{t("success_message")}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`border rounded-xl p-6 bg-gray-50 ${className}`}>
      <h3 className="font-semibold text-lg mb-3">{t("title")}</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">{t("name_label")}</label>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            placeholder={t("name_placeholder")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">{t("email_label")}</label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            placeholder={t("email_placeholder")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">{t("message_label")}</label>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
            rows={3}
            placeholder={t("message_placeholder")}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {loading ? t("sending") : (buttonLabel || t("submit"))}
        </button>
        <p className="text-xs text-gray-400 text-center">
          {t("or_email")}{" "}
          <a href="mailto:sales@icesnow.cn" className="text-blue-600 hover:underline">sales@icesnow.cn</a>
        </p>
      </div>
    </form>
  )
}
