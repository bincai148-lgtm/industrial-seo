import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getSeawaterEvaporatorSlugs, getEvaporatorBySlug, getRelatedEvaporators } from "@/lib/evaporators"
import { SITE_URL } from "@/lib/constants"
import { productJsonLd, breadcrumbJsonLd } from "@/seo/json-ld"

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getSeawaterEvaporatorSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const evap = getEvaporatorBySlug(slug)
  if (!evap) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/seawater-flake-ice-evaporators/${slug}`
  }

  return {
    title: `${evap.name} | Specifications | Icesnow Seawater Evaporators`,
    description: evap.description,
    keywords: [`${evap.name}`, "seawater flake ice evaporator", "titanium evaporator", "marine ice machine component"],
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/seawater-flake-ice-evaporators/${slug}`,
      languages,
    },
  }
}

export default async function SeawaterFlakeIceEvaporatorPage({ params }: Props) {
  const { locale, slug } = await params
  const evap = getEvaporatorBySlug(slug)
  if (!evap) notFound()

  const related = getRelatedEvaporators(evap, 4)

  const specs: [string, string][] = [
    ["Daily Capacity", `${evap.capacity} ${evap.unit}`],
    ["Refrigeration Capacity", `${evap.refrigerationCapacity} kW`],
    ["Reducer Power", `${evap.reducerPower} kW`],
    ["Water Pump Power", `${evap.waterPumpPower} kW`],
    ["Ice Falling Hole Diameter", evap.iceFallingHoleDiameter],
    ["Dimensions (L×W×H)", evap.dimensions],
    ["Net Weight", `${evap.weight} kg`],
  ]

  const jsonLd = productJsonLd({
    name: evap.name,
    description: evap.description,
    category: "Industrial Seawater Flake Ice Evaporator",
    properties: [
      { name: "Daily Capacity", value: `${evap.capacity} ${evap.unit}` },
      { name: "Refrigeration Capacity", value: `${evap.refrigerationCapacity} kW` },
      { name: "Reducer Power", value: `${evap.reducerPower} kW` },
      { name: "Water Pump Power", value: `${evap.waterPumpPower} kW` },
      { name: "Ice Falling Hole Diameter", value: evap.iceFallingHoleDiameter },
      { name: "Net Weight", value: `${evap.weight} kg` },
    ],
  })

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: `${SITE_URL}/${locale}` },
    { name: "Machines", url: `${SITE_URL}/${locale}/machines` },
    { name: "Seawater Evaporators", url: `${SITE_URL}/${locale}/machines/seawater-flake-ice-evaporators` },
    { name: evap.name, url: `${SITE_URL}/${locale}/machines/seawater-flake-ice-evaporators/${slug}` },
  ])

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav className="text-sm text-gray-500 mb-6">
        <Link href={`/${locale}`} className="hover:text-blue-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/${locale}/machines`} className="hover:text-blue-600">Machines</Link>
        <span className="mx-2">/</span>
        <Link href={`/${locale}/machines/seawater-flake-ice-evaporators`} className="hover:text-blue-600">Seawater Evaporators</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{evap.name}</span>
      </nav>

      <h1 className="text-4xl font-bold">{evap.name}</h1>
      <p className="text-lg text-gray-600 mt-2 mb-8 max-w-3xl">{evap.description}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Technical Specifications</h2>
          <div className="border rounded-xl overflow-hidden bg-white">
            <table className="w-full text-sm">
              <tbody>
                {specs.map(([label, value], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-4 py-3 font-medium text-gray-700 w-56 border-b">{label}</td>
                    <td className="px-4 py-3 text-gray-900 border-b">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <div className="border rounded-xl p-6 bg-gray-50 sticky top-8">
            <h3 className="font-semibold text-lg mb-3">Quick Summary</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">Production Capacity</p>
                <p className="font-semibold text-lg">{evap.capacity} Ton / Day</p>
              </div>
              <div>
                <p className="text-gray-500">Refrigeration Capacity</p>
                <p className="font-semibold">{evap.refrigerationCapacity} kW</p>
              </div>
              <div>
                <p className="text-gray-500">Ice Falling Hole</p>
                <p className="font-semibold">{evap.iceFallingHoleDiameter}</p>
              </div>
              <div>
                <p className="text-gray-500">Weight</p>
                <p className="font-semibold">{evap.weight} kg</p>
              </div>
            </div>
            <div className="mt-6">
              <a href="mailto:sales@icesnow.cn" className="block text-center bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Get Price →
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {evap.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 bg-white border rounded-lg p-4">
              <span className="text-green-500 mt-0.5">✓</span>
              <span className="text-sm">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Related Seawater Evaporators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map(e => (
              <Link
                key={e.slug}
                href={`/${locale}/machines/seawater-flake-ice-evaporators/${e.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <h3 className="font-semibold text-sm">{e.name}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {e.refrigerationCapacity} kW | {e.weight} kg
                </p>
                <div className="mt-2">
                  <span className="text-xs bg-cyan-50 text-cyan-700 px-1.5 py-0.5 rounded">
                    {e.capacity}T Capacity
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-3">Explore More</h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href={`/${locale}/machines/seawater-flake-ice-evaporators`} className="text-blue-600 hover:underline">
            All Seawater Evaporators →
          </Link>
          <Link href={`/${locale}/machines`} className="text-blue-600 hover:underline">
            All Machines →
          </Link>
          <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline">
            Browse by Industry →
          </Link>
        </div>
      </div>
    </main>
  )
}
