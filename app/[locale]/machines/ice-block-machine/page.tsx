import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllIceBlockMachines } from "@/lib/ice-block-machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/ice-block-machine`
  }

  return {
    title: "Ice Block Machines | Icesnow Industrial | 1-30 Ton",
    description: "Browse Icesnow ice block machines from 1 to 30 tons. Reliable block ice makers for fishing, cold chain, and industrial cooling applications.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/ice-block-machine`,
      languages,
    },
  }
}

export default async function IceBlockMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllIceBlockMachines()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Ice Block Machines" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Ice Block Machines</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} ice block machines. From 1 to 30 tons daily capacity, each ice block machine is engineered for reliable production of large, clear ice blocks for fishing, cold chain, and industrial cooling.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/ice-block-machine/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">
                {machine.capacity}T
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{machine.description}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Compressor</span>
                <p className="font-medium">{machine.compressorPower} kW</p>
              </div>
              <div>
                <span className="text-gray-500">Brand</span>
                <p className="font-medium">{machine.compressorBrand}</p>
              </div>
              <div>
                <span className="text-gray-500">Ice Weight</span>
                <p className="font-medium">{machine.iceWeight} kg</p>
              </div>
              <div>
                <span className="text-gray-500">Cooling</span>
                <p className="font-medium">{machine.coolingWay}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Ice Block Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow ice block machines produce large, clear ice blocks for a wide range of industrial applications including fishing, cold chain logistics, concrete cooling, and food processing. These machines are designed for reliable, efficient production of standardized ice blocks in multiple sizes.
          </p>
          <p>
            Our ice block machine range spans from 1 to 30 tons daily capacity, with models featuring Danfoss, Bitzer, and Hanbell compressors. The 1-ton model offers air cooling, while 2-5 ton models feature water cooling for improved efficiency. Larger models (10-30T) offer dual cooling options — water cooling or evaporative cooling — for maximum flexibility in different climate conditions. Block sizes range from 5 kg to 100 kg depending on the model.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/block-ice-machine`} className="text-blue-600 hover:underline font-medium">
              Browse Block Ice Machine →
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
