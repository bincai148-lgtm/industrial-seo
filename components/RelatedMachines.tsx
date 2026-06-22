import Link from "next/link"
import { Machine } from "@/lib/types"
import type { Locale } from "@/lib/i18n/locales"
import { getTranslatedIndustry } from "@/lib/translate"
import { getMachineCategoryPath } from "@/lib/machines"

export default function RelatedMachines({ machines, current, locale = 'en' as Locale }: { machines: Machine[], current: string; locale?: Locale }) {
  const related = machines.filter(m => m.slug !== current).slice(0, 4)
  if (related.length === 0) return null

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Related Machines</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map(m => (
          <Link
            key={m.slug}
            href={getMachineCategoryPath(m)}
            className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
          >
            <h3 className="font-semibold text-sm">{m.name}</h3>
            <p className="text-xs text-gray-500 mt-1">
              {m.capacity} Ton | {m.power} kW
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {m.industry.slice(0, 2).map(ind => (
                <span key={ind} className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                  {getTranslatedIndustry(locale, ind)}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
