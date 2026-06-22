import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllMachines } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import MachineDetailContent from "@/components/MachineDetailContent"

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const machines = getAllMachines().filter(m => !m.name.toLowerCase().includes("seawater"))
  return locales.flatMap((locale: string) =>
    machines.map(m => ({ locale, slug: m.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const machines = getAllMachines().filter(m => !m.name.toLowerCase().includes("seawater"))
  const machine = machines.find(m => m.slug === slug)
  if (!machine) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/flake-ice-machine/${slug}`
  }

  return {
    title: `${machine.name} | Specifications & Price | Industrial Ice Machine Hub`,
    description: machine.description,
    keywords: [`${machine.name}`, `industrial ice machine`, `${machine.type.toLowerCase()} ice maker`, ...machine.industry],
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/flake-ice-machine/${slug}`,
      languages,
    },
    openGraph: {
      title: `${machine.name} - Full Specifications`,
      description: machine.description,
    }
  }
}

export default async function FlakeIceMachinePage({ params }: Props) {
  const { locale, slug } = await params
  const machines = getAllMachines().filter(m => !m.name.toLowerCase().includes("seawater"))
  const machine = machines.find(m => m.slug === slug)
  if (!machine) notFound()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <MachineDetailContent machine={machine} locale={locale} />
    </main>
  )
}
