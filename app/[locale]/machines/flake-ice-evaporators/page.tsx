import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getFreshWaterEvaporators } from "@/lib/evaporators"
import { SITE_URL } from "@/lib/constants"
import Breadcrumb from "@/components/Breadcrumb"

type Props = { params: Promise<{ locale: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  return locales.map((locale: string) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/flake-ice-evaporators`
  }

  return {
    title: "Flake Ice Evaporators | Icesnow Ice Machine Components",
    description: "Browse Icesnow flake ice evaporators from 0.3 to 50 tons. Complete specifications including refrigeration capacity, dimensions, and technical data for ice machine manufacturers and industrial users.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/flake-ice-evaporators`,
      languages,
    },
  }
}

export default async function FlakeIceEvaporatorsListing({ params }: Props) {
  const { locale } = await params
  const evaporators = getFreshWaterEvaporators()
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('machines'), href: `/${locale}/machines` },
        { label: catT('flake-ice-evaporators') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{catT('flake-ice-evaporators')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {evaporators.length} flake ice evaporators — the core freezing component for industrial flake ice machines. From 0.3 to 50 tons daily capacity, each evaporator is engineered for reliable ice production.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {evaporators.map(evap => (
          <Link
            key={evap.slug}
            href={`/${locale}/machines/flake-ice-evaporators/${evap.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{evap.name}</h3>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                {evap.capacity}T
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{evap.description}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Refrigeration</span>
                <p className="font-medium">{evap.refrigerationCapacity} kW</p>
              </div>
              <div>
                <span className="text-gray-500">Ice Hole</span>
                <p className="font-medium">{evap.iceFallingHoleDiameter}</p>
              </div>
              <div>
                <span className="text-gray-500">Dimensions</span>
                <p className="font-medium text-xs">{evap.dimensions}</p>
              </div>
              <div>
                <span className="text-gray-500">Weight</span>
                <p className="font-medium">{evap.weight} kg</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Flake Ice Evaporators</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow flake ice evaporators are the core freezing component used in industrial flake ice machines. Each evaporator consists of a cylindrical freezing surface, refrigerant circuit, water distribution system, and ice scraping mechanism. The evaporator design directly determines ice quality, production efficiency, and energy consumption.
          </p>
          <p>
            The ice falling hole diameter (Φ) is a critical specification — it determines the ice discharge path and system compatibility. Smaller evaporators (0.3-3T) typically use Φ240-Φ590 holes, while larger industrial models (15-50T) feature Φ1540-Φ2381 openings for high-volume ice discharge.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/flake-ice-machine`} className="text-blue-600 hover:underline font-medium">
              Browse Flake Ice Machines →
            </Link>
            <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline font-medium">
              Browse by Industry →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
