import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getAllBlockIceMachineSlugs, getBlockIceMachineBySlug, getRelatedBlockIceMachines } from "@/lib/block-ice-machines"
import { SITE_URL } from "@/lib/constants"
import { productJsonLd, breadcrumbJsonLd } from "@/seo/json-ld"
import ProductDetailContent from "@/components/ProductDetailContent"
import Breadcrumb from "@/components/Breadcrumb"
import QuoteForm from "@/components/QuoteForm"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllBlockIceMachineSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const machine = getBlockIceMachineBySlug(slug)
  if (!machine) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/block-ice-machine/${slug}`
  }

  return {
    title: `${machine.name} | Specifications | Icesnow Block Ice Machine`,
    description: machine.description,
    keywords: [`${machine.name}`, "block ice machine", "direct cooling ice block machine", "industrial ice maker"],
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/block-ice-machine/${slug}`,
      languages,
    },
  }
}

export default async function BlockIceMachinePage({ params }: Props) {
  const { locale, slug } = await params
  const machine = getBlockIceMachineBySlug(slug)
  if (!machine) notFound()

  const related = getRelatedBlockIceMachines(machine, 4)

  const specs: [string, string][] = [
    ["Daily Capacity", `${machine.capacity} ${machine.unit}`],
    ["Refrigeration Capacity", `${machine.refrigerationCapacity} kW`],
    ["Total Power", `${machine.totalPower} kW`],
    ["Compressor Brand", machine.compressorBrand],
    ["Compressor Power", `${machine.compressorPower} HP`],
    ["Lifting Device Motor", `${machine.powerOfLiftingDeviceMotor} kW`],
    ["Cooling Way", machine.coolingWay],
    ["Ice Block Weight", `${machine.iceWeight} KG`],
    ["Dimensions (L×W×H)", machine.dimensions],
    ["Ice Harvest Way", machine.iceHarvestWay],
  ]

  const jsonLd = productJsonLd({
    name: machine.name,
    description: machine.description,
    category: "Industrial Block Ice Machine",
    properties: [
      { name: "Capacity", value: `${machine.capacity} ${machine.unit}` },
      { name: "Refrigeration Capacity", value: `${machine.refrigerationCapacity} kW` },
      { name: "Total Power", value: `${machine.totalPower} kW` },
      { name: "Compressor Brand", value: machine.compressorBrand },
      { name: "Compressor Power", value: `${machine.compressorPower} HP` },
      { name: "Cooling Way", value: machine.coolingWay },
    ],
  })

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: `${SITE_URL}/${locale}` },
    { name: "Machines", url: `${SITE_URL}/${locale}/machines` },
    { name: "Block Ice Machine", url: `${SITE_URL}/${locale}/machines/block-ice-machine` },
    { name: machine.name, url: `${SITE_URL}/${locale}/machines/block-ice-machine/${slug}` },
  ])

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Block Ice Machine", href: `/${locale}/machines/block-ice-machine` },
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
                <p className="text-gray-500">Production Capacity</p>
                <p className="font-semibold text-lg">{machine.capacity} Ton / Day</p>
              </div>
              <div>
                <p className="text-gray-500">Refrigeration Capacity</p>
                <p className="font-semibold">{machine.refrigerationCapacity} kW</p>
              </div>
              <div>
                <p className="text-gray-500">Compressor</p>
                <p className="font-semibold">{machine.compressorPower} HP</p>
              </div>
              <div>
                <p className="text-gray-500">Ice Block Weight</p>
                <p className="font-semibold">{machine.iceWeight} KG</p>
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
          productType: "Block Ice",
          power: machine.totalPower,
          cooling: machine.coolingWay,
          refrigerant: "R404A/R22/R507",
          industry: (machine as unknown as Record<string, unknown>).industry as string[] || [],
          compressorBrand: machine.compressorBrand,
          dimensions: machine.dimensions,
          categoryName: "Block Ice Machine",
        }
        return <ProductDetailContent product={productContent} categorySlug="block-ice-machine" locale={locale} />
      })()}

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Related Block Ice Machines</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map(m => (
              <Link
                key={m.slug}
                href={`/${locale}/machines/block-ice-machine/${m.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <h3 className="font-semibold text-sm">{m.name}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {m.refrigerationCapacity} kW | {m.compressorPower} HP
                </p>
                <div className="mt-2">
                  <span className="text-xs bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">
                    {m.capacity}T Capacity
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
          <Link href={`/${locale}/machines/block-ice-machine`} className="text-blue-600 hover:underline">
            All Block Ice Machines →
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
