import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllBlockIceMachines } from "@/lib/block-ice-machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/block-ice-machine`
  }

  return {
    title: "Block Ice Machine | Icesnow Industrial | 1-30 Ton",
    description: "Browse Icesnow block ice machines from 1 to 30 tons. Direct cooling block ice machines with Danfoss, Bitzer, and Hanbell compressors for industrial ice production.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/block-ice-machine`,
      languages,
    },
  }
}

export default async function BlockIceMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllBlockIceMachines()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Block Ice Machine" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Block Ice Machine</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} direct cooling block ice machines. From 1 to 30 tons daily capacity, each block ice machine is engineered for reliable production of large, clear ice blocks for fishing, cold chain, and industrial cooling.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/block-ice-machine/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full font-medium">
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
                <span className="text-gray-500">Ice Weight</span>
                <p className="font-medium">{machine.iceWeight} kg</p>
              </div>
              <div>
                <span className="text-gray-500">Harvest</span>
                <p className="font-medium">{machine.iceHarvestWay}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Block Ice Machine</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow direct cooling block ice machines produce large, clear ice blocks for a wide range of industrial applications including fishing, cold chain logistics, concrete cooling, and food processing. The direct cooling design uses refrigeration coils embedded in the ice mold walls for rapid, efficient heat transfer and quick freezing cycles.
          </p>
          <p>
            Each machine produces standard 25 kg or 50 kg ice blocks with automatic harvest systems for efficient operation. Our range spans from 1 to 30 tons daily capacity, with models featuring Danfoss, Bitzer, and Hanbell compressors. The 1-ton model offers air cooling with manual forklift harvest, while 2-30 ton models feature water cooling and automatic rising/falling ice harvest systems. The 30-ton flagship offers dual cooling options — water cooling or evaporative cooling — with a dual evaporator configuration.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/ice-block-machine`} className="text-blue-600 hover:underline font-medium">
              Browse Ice Block Machines →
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
