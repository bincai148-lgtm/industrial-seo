import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getAllCommercialIceMakerSlugs, getCommercialIceMakerBySlug, getRelatedCommercialIceMakers } from "@/lib/commercial-ice-makers"
import { SITE_URL } from "@/lib/constants"
import { productJsonLd, breadcrumbJsonLd } from "@/seo/json-ld"
import ProductDetailContent from "@/components/ProductDetailContent"
import Breadcrumb from "@/components/Breadcrumb"
import QuoteForm from "@/components/QuoteForm"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllCommercialIceMakerSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const machine = getCommercialIceMakerBySlug(slug)
  if (!machine) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/commercial-ice-maker/${slug}`
  }

  return {
    title: `${machine.name} | Specifications | Icesnow Commercial Ice Makers`,
    description: machine.description,
    keywords: [`${machine.name}`, "commercial ice maker", "ice machine", "Icesnow ice maker"],
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/commercial-ice-maker/${slug}`,
      languages,
    },
  }
}

export default async function CommercialIceMakerPage({ params }: Props) {
  const { locale, slug } = await params
  const machine = getCommercialIceMakerBySlug(slug)
  if (!machine) notFound()

  const related = getRelatedCommercialIceMakers(machine, 4)

  const specs: [string, string][] = [
    ["Daily Capacity", `${machine.capacity} ${machine.unit}`],
    ["Ice Bin Capacity", `${machine.iceBinCapacity} KG`],
    ["Power Supply", machine.powerSupply],
    ["Power", `${machine.power} W`],
    ["Type", machine.type],
    ["Cooling Mode", machine.coolingMode],
    ["Dimensions (L×W×H)", machine.dimensions],
  ]

  const jsonLd = productJsonLd({
    name: machine.name,
    description: machine.description,
    category: "Commercial Ice Maker",
    properties: [
      { name: "Capacity", value: `${machine.capacity} ${machine.unit}` },
      { name: "Ice Bin Capacity", value: `${machine.iceBinCapacity} KG` },
      { name: "Power", value: `${machine.power} W` },
      { name: "Type", value: machine.type },
      { name: "Cooling Mode", value: machine.coolingMode },
    ],
  })

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: `${SITE_URL}/${locale}` },
    { name: "Machines", url: `${SITE_URL}/${locale}/machines` },
    { name: "Commercial Ice Makers", url: `${SITE_URL}/${locale}/machines/commercial-ice-maker` },
    { name: machine.name, url: `${SITE_URL}/${locale}/machines/commercial-ice-maker/${slug}` },
  ])

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Commercial Ice Makers", href: `/${locale}/machines/commercial-ice-maker` },
        { label: machine.name },
      ]} />

      <h1 className="text-4xl font-bold">{machine.name}</h1>
      <p className="text-lg text-gray-600 mt-2 mb-8 max-w-3xl">{machine.description}</p>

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
                <p className="text-gray-500">Daily Capacity</p>
                <p className="font-semibold text-lg">{machine.capacity} KG</p>
              </div>
              <div>
                <p className="text-gray-500">Ice Bin Capacity</p>
                <p className="font-semibold">{machine.iceBinCapacity} KG</p>
              </div>
              <div>
                <p className="text-gray-500">Power</p>
                <p className="font-semibold">{machine.power} W</p>
              </div>
              <div>
                <p className="text-gray-500">Dimensions</p>
                <p className="font-semibold">{machine.dimensions}</p>
              </div>
            </div>
            <div className="mt-6">
              <QuoteForm machineName={machine.name} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {machine.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 bg-white border rounded-lg p-4">
              <span className="text-green-500 mt-0.5">✓</span>
              <span className="text-sm">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {(() => {
        const productContent = {
          name: machine.name,
          capacity: machine.capacity,
          unit: machine.unit,
          productType: "Commercial Ice",
          power: Math.round(machine.power / 1000),
          cooling: machine.coolingMode,
          refrigerant: "-",
          industry: (machine as unknown as Record<string, unknown>).industry as string[] || [],
          dimensions: machine.dimensions,
          categoryName: "Commercial Ice Maker",
        }
        return <ProductDetailContent product={productContent} categorySlug="commercial-ice-maker" locale={locale} />
      })()}

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Related Commercial Ice Makers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map(m => (
              <Link
                key={m.slug}
                href={`/${locale}/machines/commercial-ice-maker/${m.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <h3 className="font-semibold text-sm">{m.name}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {m.capacity} kg/day | {m.type}
                </p>
                <div className="mt-2">
                  <span className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded">
                    {m.iceBinCapacity}kg bin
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
          <Link href={`/${locale}/machines/commercial-ice-maker`} className="text-blue-600 hover:underline">
            All Commercial Ice Makers →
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
