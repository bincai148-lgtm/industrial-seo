import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllTubeIceMachines } from "@/lib/tube-ice-machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/tube-ice-machine`
  }

  return {
    title: "Tube Ice Machines | Icesnow Industrial | 1-30 Ton",
    description: "Browse Icesnow tube ice machines from 1 to 30 tons. High-efficiency tube ice makers with Danfoss, Bitzer, and Hanbell compressors for industrial ice production.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/tube-ice-machine`,
      languages,
    },
  }
}

export default async function TubeIceMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllTubeIceMachines()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Tube Ice Machines" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Tube Ice Machines</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} industrial tube ice machines. From 1 to 30 tons daily capacity, each tube ice machine is engineered for reliable production of clear, cylindrical tube ice.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/tube-ice-machine/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-sky-100 text-sky-800 px-2 py-1 rounded-full font-medium">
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
        <h2 className="text-2xl font-bold mb-4">About Icesnow Tube Ice Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow tube ice machines produce clear, cylindrical tube ice for a wide range of industrial applications. Each machine features automatic ice making and harvesting cycles, with an integrated ice cutter that produces uniform tube ice pieces. The ice cutter mechanism is a key differentiator — it allows the machine to automatically cut harvested ice into consistent tube-shaped pieces.
          </p>
          <p>
            Our tube ice range spans from 1 to 30 tons daily capacity, with models featuring Danfoss, Bitzer, and Hanbell compressors. Smaller models (1-5T) support air cooling or dual cooling, while larger models (10-30T) feature water cooling for maximum efficiency. All models support R404A, R22, and R507 refrigerants.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/cube-ice-machine`} className="text-blue-600 hover:underline font-medium">
              Browse Cube Ice Machines →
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
