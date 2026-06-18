import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { getAllCommercialIceMakers } from "@/lib/commercial-ice-makers"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/commercial-ice-maker`
  }

  return {
    title: "Commercial Ice Makers | Icesnow | 50-1000 KG",
    description: "Browse Icesnow commercial ice makers from 50 to 1000 kg daily capacity. Compact, reliable ice production for restaurants, hotels, and food service businesses.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/commercial-ice-maker`,
      languages,
    },
  }
}

export default async function CommercialIceMakerListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllCommercialIceMakers()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: "Commercial Ice Makers" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Icesnow Commercial Ice Makers</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Complete specifications for {machines.length} commercial ice makers. From 50 to 1000 kg daily capacity, each ice maker is designed for reliable, efficient ice production in restaurants, hotels, supermarkets, and food service operations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <Link
            key={machine.slug}
            href={`/${locale}/machines/commercial-ice-maker/${machine.slug}`}
            className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold">{machine.name}</h3>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full font-medium">
                {machine.capacity}kg
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{machine.description}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Ice Bin</span>
                <p className="font-medium">{machine.iceBinCapacity} kg</p>
              </div>
              <div>
                <span className="text-gray-500">Power</span>
                <p className="font-medium">{machine.power} W</p>
              </div>
              <div>
                <span className="text-gray-500">Type</span>
                <p className="font-medium">{machine.type}</p>
              </div>
              <div>
                <span className="text-gray-500">Cooling</span>
                <p className="font-medium">{machine.coolingMode}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Commercial Ice Makers</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow commercial ice makers are designed for businesses that need reliable, consistent ice production. From compact integrated models for small cafes to high-capacity split systems for large hotels and institutional kitchens, our range covers every commercial ice need.
          </p>
          <p>
            Our commercial ice makers feature stainless steel construction, energy-efficient refrigeration systems, and user-friendly controls. Integrated models combine ice production and storage in one compact cabinet, while split models offer larger capacities with separate ice-making heads and storage bins for maximum flexibility.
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
