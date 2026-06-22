import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getAllRegions, getMachinesByRegion } from "@/lib/machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/regions`
  }

  return {
    title: "Industrial Ice Machines by Region | Global Availability",
    description: "Find industrial ice machines available in your region. North America, Europe, Asia Pacific, Middle East & Africa, Latin America.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/regions`,
      languages,
    },
  }
}

export default async function RegionsPage({ params }: Props) {
  const { locale } = await params
  const regions = getAllRegions()
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('regions') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Machines by Region</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Industrial ice machines available and popular in different global regions. Select your region to find suitable machines.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regions.map(region => {
          const count = getMachinesByRegion(region.slug).length
          return (
            <Link
              key={region.slug}
              href={`/${locale}/regions/${region.slug}`}
              className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
            >
              <h2 className="text-xl font-bold mb-2">{region.name}</h2>
              <p className="text-sm text-gray-600 mb-4">{region.description}</p>
              <span className="text-blue-600 font-medium text-sm">{count} machines available →</span>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
