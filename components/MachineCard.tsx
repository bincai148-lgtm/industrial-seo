import { Link } from '@/lib/i18n/navigation'
import { Machine } from "@/lib/types"
import { getMachineCategoryPath } from "@/lib/machines"
import type { Locale } from "@/lib/i18n/locales"
import { getTranslatedMachineName, getTranslatedMachineDescription, getTranslatedIndustry } from "@/lib/translate"

export default function MachineCard({ machine, locale = 'en' as Locale }: { machine: Machine; locale?: Locale }) {
  const displayName = getTranslatedMachineName(locale, machine.slug, machine.name)
  const displayDesc = getTranslatedMachineDescription(locale, machine.slug, machine.description)

  return (
    <Link
      href={getMachineCategoryPath(machine)}
      className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
    >
      <div className="flex items-start justify-between mb-3">
        <h2 className="text-lg font-semibold">{displayName}</h2>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium whitespace-nowrap">
          {machine.type}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {displayDesc}
      </p>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="text-gray-500">Capacity</span>
          <p className="font-medium">{machine.capacity} Ton</p>
        </div>
        <div>
          <span className="text-gray-500">Power</span>
          <p className="font-medium">{machine.power} kW</p>
        </div>
        <div>
          <span className="text-gray-500">Cooling</span>
          <p className="font-medium">{machine.cooling}</p>
        </div>
        <div>
          <span className="text-gray-500">Refrigerant</span>
          <p className="font-medium">{machine.refrigerant}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {machine.industry.map(ind => (
          <span
            key={ind}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full"
          >
            {getTranslatedIndustry(locale, ind)}
          </span>
        ))}
      </div>
    </Link>
  )
}
