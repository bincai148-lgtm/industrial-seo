import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getAllIndustries } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import IndustryCard from "@/components/IndustryCard"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/industries`
  }

  return {
    title: "Industrial Ice Machines by Industry | Applications Guide",
    description: "Find the right industrial ice machine for your industry. Seafood, fishery, food processing, concrete cooling, chemical, hospitality and more.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/industries`,
      languages,
    },
  }
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params
  const industries = getAllIndustries()
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('industries') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{bc('industries')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Industrial ice machines are used across diverse sectors. Find the right ice machine for your specific industry application.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map(industry => (
          <IndustryCard key={industry.slug} industry={industry} locale={locale as any} />
        ))}
      </div>

      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Industry Application Guide</h2>
        <p className="text-gray-600 mb-4">
          Different industries require different ice types and production capacities. Our guide helps you match the right ice machine technology to your specific application requirements.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href={`/${locale}/machines`} className="text-blue-600 hover:underline font-medium">
            Browse All Machines →
          </Link>
          <Link href={`/${locale}/tools/cooling-load-calculator`} className="text-blue-600 hover:underline font-medium">
            Cooling Load Calculator →
          </Link>
        </div>
      </div>
    </main>
  )
}
