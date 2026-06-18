import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllIceCrusherMachines } from "@/lib/ice-crusher-machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/ice-crusher-machine`
  }

  return {
    title: "Ice Crusher Machines | Icesnow Industrial",
    description: "Browse Icesnow ice crusher machines from 10 to 100 kg capacity. Industrial-grade crushers for processing block ice, tube ice, and cube ice into crushed ice.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/ice-crusher-machine`,
      languages,
    },
  }
}

export default async function IceCrusherMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllIceCrusherMachines()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Ice Crusher Machines" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Ice Crusher Machines</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} ice crusher machines. From 10 to 100 kg capacity, each ice crusher is engineered for reliable crushing of block ice, tube ice, and cube ice for seafood, cold chain, and food processing applications.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/ice-crusher-machine/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-medium">
                {machine.capacity}kg
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{machine.description}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Motor Power</span>
                <p className="font-medium">{machine.motorPower} kW</p>
              </div>
              <div>
                <span className="text-gray-500">Feeder Size</span>
                <p className="font-medium">{machine.feederSize} mm</p>
              </div>
              <div>
                <span className="text-gray-500">Capacity</span>
                <p className="font-medium">{machine.capacityRange}</p>
              </div>
              <div>
                <span className="text-gray-500">Dimensions</span>
                <p className="font-medium">{machine.dimensions}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Ice Crusher Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow ice crusher machines are designed for businesses that need efficient, reliable crushing of block ice, tube ice, and cube ice into fine crushed ice. From compact models for small seafood markets to high-capacity crushers for large processing plants, our range covers every commercial ice crushing need.
          </p>
          <p>
            Our ice crusher machines feature powerful motors from 4 to 7.5 kW, wide feeder openings for easy loading of large ice blocks, and robust construction for continuous industrial operation. Each model is engineered for low maintenance and long service life in demanding environments.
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
