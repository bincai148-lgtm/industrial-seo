import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getAllMachines } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import MachineCard from "@/components/MachineCard"
import Breadcrumb from "@/components/Breadcrumb"
import { getCategoryBySlug } from "@/lib/categories"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  return locales.map((locale: string) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const cat = getCategoryBySlug('flake-ice-machine')

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/flake-ice-machine`
  }

  return {
    title: cat?.seoTitle || "Icesnow Flake Ice Machines | Fresh Water | 0.3-50 Ton",
    description: cat?.seoDescription || "Icesnow fresh water flake ice machines from 0.3 to 50 tons daily capacity. Reliable, energy-efficient, built for food processing, cold chain, and industrial applications.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/flake-ice-machine`,
      languages,
    },
  }
}

export default async function FlakeIceMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllMachines().filter(m => !m.name.toLowerCase().includes("seawater"))
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('machines'), href: `/${locale}/machines` },
        { label: catT('flake-ice-machine') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{catT('flake-ice-machine')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        {machines.length} fresh water flake ice machines from 0.3 to 50 tons. Energy-efficient, food-grade ice production for seafood, food processing, cold chain logistics, and industrial cooling.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <MachineCard key={machine.slug} machine={machine} locale={locale as any} />
        ))}
      </div>

      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Flake Ice Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow flake ice machines use a rotating drum evaporator to produce dry, subcooled flake ice. The ice is formed in thin layers on the inner wall of the evaporator cylinder and scraped off by an ice scraper, producing irregularly shaped flakes that provide maximum surface area for rapid cooling.
          </p>
          <p>
            All Icesnow machines use food-grade materials and are available with air-cooled or water-cooled condensing units, compatible with R404A, R22, or ammonia refrigeration systems.
          </p>
        </div>
      </div>
    </main>
  )
}
