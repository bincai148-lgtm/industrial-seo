import { Link } from '@/lib/i18n/navigation'
import { Industry } from "@/lib/types"
import type { Locale } from "@/lib/i18n/locales"
import { getTranslatedIndustry } from "@/lib/translate"

const iconMap: Record<string, string> = {
  "fish": "🐟",
  "anchor": "⚓",
  "utensils": "🍽️",
  "shopping-cart": "🛒",
  "hard-hat": "⛑️",
  "flask": "🔬",
  "building": "🏢",
  "coffee": "☕",
  "microscope": "🔬",
  "truck": "🚛",
  "store": "🏪"
}

export default function IndustryCard({ industry, showCount, locale = 'en' as Locale }: { industry: Industry; showCount?: number; locale?: Locale }) {
  const displayName = getTranslatedIndustry(locale, industry.name)

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
    >
      <div className="text-3xl mb-3">{iconMap[industry.icon] || "🏭"}</div>
      <h2 className="text-lg font-semibold mb-2">{displayName}</h2>
      <p className="text-sm text-gray-600">{industry.description}</p>
    </Link>
  )
}
