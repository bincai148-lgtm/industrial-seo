import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getAllMachines } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import MachineCard from "@/components/MachineCard"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/seawater-flake-ice-machine`
  }

  return {
    title: "Icesnow Seawater Flake Ice Machines | 1-50 Ton",
    description: "Icesnow seawater flake ice machines from 1 to 50 tons. Corrosion-resistant design with titanium evaporator for fishing vessels, fishery ports, and marine applications.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/seawater-flake-ice-machine`,
      languages,
    },
  }
}

export default async function SeawaterFlakeIceMachineListing({ params }: Props) {
  const { locale } = await params
  const machines = getAllMachines().filter(m => m.name.toLowerCase().includes("seawater"))
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('machines'), href: `/${locale}/machines` },
        { label: catT('seawater-flake-ice-machine') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{catT('seawater-flake-ice-machine')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        {machines.length} seawater flake ice machines from 1 to 50 tons. Built with titanium evaporators and anti-corrosion materials for direct seawater ice production on fishing vessels, fishery ports, and coastal processing facilities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(machine => (
          <MachineCard key={machine.slug} machine={machine} locale={locale as any} />
        ))}
      </div>

      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Seawater Flake Ice Machines</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow seawater flake ice machines are purpose-built for marine environments. Unlike standard fresh water machines, seawater models feature titanium evaporators, special anti-corrosion coatings, and automatic salinity management systems to produce flake ice directly from seawater.
          </p>
          <p>
            These machines are ideal for fishing vessels, fishery ports, and coastal seafood processing facilities where fresh water is scarce or seawater ice provides better cooling performance for the catch.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/machines/flake-ice-machine`} className="text-blue-600 hover:underline font-medium">
              View Fresh Water Machines →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
