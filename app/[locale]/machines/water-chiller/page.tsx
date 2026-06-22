import type { Metadata } from "next"
import { getCategoryBySlug } from "@/lib/categories"
import { SITE_URL } from "@/lib/constants"
import CategoryPage from "@/components/CategoryPage"
import { notFound } from "next/navigation"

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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/water-chiller`
  }

  return {
    title: "Water Chillers | Icesnow",
    description: "Icesnow water chillers for industrial process cooling, concrete cooling, and specialized refrigeration applications.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/water-chiller`,
      languages,
    },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  const category = getCategoryBySlug("water-chiller")
  if (!category) notFound()
  return (
    <CategoryPage category={category} locale={locale}>
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Icesnow Industrial Water Chillers</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow industrial water chillers provide precise temperature control for process cooling applications across multiple industries. From concrete cooling in dam and tunnel construction to temperature control in chemical processing and food production, our water chillers deliver reliable, energy-efficient cooling performance.
          </p>
          <p>
            Industrial water chillers work by removing heat from process water through a refrigeration cycle, then circulating the chilled water to the point of use. This closed-loop system ensures consistent temperatures regardless of ambient conditions, making them ideal for applications where precise thermal management is critical.
          </p>
          <p>
            Icesnow water chillers are available with air-cooled and water-cooled configurations, with capacities suitable for small-scale process cooling through to large industrial operations. We work with leading compressor brands including Bitzer, Hanbell, and Danfoss to ensure reliable, efficient operation.
          </p>
          <p>
            Contact our sales team to discuss your specific water chilling requirements. We can recommend the right configuration, capacity, and cooling method for your application.
          </p>
        </div>
      </div>
    </CategoryPage>
  )
}
