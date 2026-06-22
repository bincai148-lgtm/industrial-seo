import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getSeawaterEvaporators } from "@/lib/evaporators"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/seawater-flake-ice-evaporators`
  }

  return {
    title: "Seawater Flake Ice Evaporators | Icesnow",
    description: "Browse Icesnow seawater flake ice evaporators from 1 to 50 tons. Titanium evaporator construction for direct seawater ice production. Complete specifications and technical data.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/seawater-flake-ice-evaporators`,
      languages,
    },
  }
}

export default async function SeawaterFlakeIceEvaporatorListing({ params }: Props) {
  const { locale } = await params
  const evaporators = getSeawaterEvaporators()
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('machines'), href: `/${locale}/machines` },
        { label: catT('seawater-flake-ice-evaporators') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{catT('seawater-flake-ice-evaporators')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {evaporators.length} seawater flake ice evaporators — titanium evaporator construction for corrosion-resistant seawater ice production. From 1 to 50 tons daily capacity, each evaporator is engineered for reliable marine ice production.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {evaporators.map(evap => (
          <Link
            key={evap.slug}
            href={`/${locale}/machines/seawater-flake-ice-evaporators/${evap.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{evap.name}</h3>
              <span className="text-xs bg-cyan-100 text-cyan-800 px-2 py-1 rounded-full font-medium">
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
        <h2 className="text-2xl font-bold mb-4">About Icesnow Seawater Flake Ice Evaporators</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow seawater flake ice evaporators are built with titanium evaporator cylinders specifically designed for direct seawater ice production. Unlike fresh water evaporators, seawater models feature corrosion-resistant materials throughout — from the titanium freezing surface to marine-grade water distribution systems — ensuring long service life in saltwater environments.
          </p>
          <p>
            These evaporators are the core freezing component for seawater flake ice machines used on fishing vessels, at fishery ports, and in coastal processing facilities. The titanium evaporator surface prevents saltwater corrosion while maintaining excellent heat transfer efficiency for reliable ice production.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/seawater-flake-ice-machine`} className="text-blue-600 hover:underline font-medium">
              Browse Seawater Flake Ice Machines →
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
