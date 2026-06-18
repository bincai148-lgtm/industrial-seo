import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllCubeIceMachines } from "@/lib/cube-ice-machines"
import { SITE_URL } from "@/lib/constants"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/cube-ice-machine`
  }

  return {
    title: "Cube Ice Machines | Icesnow Industrial | 2-30 Ton",
    description: "Browse Icesnow cube ice machines from 2 to 30 tons. High-efficiency cube ice makers with Bitzer and Hanbell compressors for commercial and industrial ice production.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/cube-ice-machine`,
      languages,
    },
  }
}

export default async function CubeIceMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllCubeIceMachines()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Cube Ice Machines" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Cube Ice Machines</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} industrial cube ice machines. From 2 to 30 tons daily capacity, each cube ice maker is engineered for reliable, high-efficiency production of clear, hard cube ice.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/cube-ice-machine/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-medium">
                {machine.capacity}T
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{machine.description}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Refrigeration</span>
                <p className="font-medium">{machine.refrigerationCapacity} kW</p>
              </div>
              <div>
                <span className="text-gray-500">Compressor</span>
                <p className="font-medium">{machine.compressorPower} HP</p>
              </div>
              <div>
                <span className="text-gray-500">Cooling</span>
                <p className="font-medium">{machine.coolingMode}</p>
              </div>
              <div>
                <span className="text-gray-500">Weight</span>
                <p className="font-medium">{machine.weight} kg</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Cube Ice Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow cube ice machines produce clear, hard cube ice for a wide range of commercial and industrial applications. Each machine features a robust refrigeration system, automatic ice making and harvesting cycles, and durable construction designed for continuous operation.
          </p>
          <p>
            Our cube ice range spans from 2 to 30 tons daily capacity, with models featuring Bitzer, RefComp, and Hanbell compressors. All models support R404A, R22, and R507 refrigerants, with air cooling or water cooling configurations available depending on capacity and application requirements.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline font-medium">
              Browse by Industry →
            </Link>
            <Link href={`/${locale}/tools/ice-production-calculator`} className="text-blue-600 hover:underline font-medium">
              Ice Production Calculator →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
