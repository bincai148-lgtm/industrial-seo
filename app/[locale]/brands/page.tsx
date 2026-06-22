import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { getAllBrands, getMachinesByBrand } from "@/lib/machines"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/brands`
  }

  return {
    title: "Industrial Ice Machine Brands | Icesnow, Panasonic, Danfoss, Bitzer, Hanbell, and More",
    description: "Compare industrial ice machine brands. Icesnow machines feature compressors from Panasonic, Danfoss, Bitzer, Hanbell, Copeland, and more — find the right configuration for your ice production needs.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/brands`,
      languages,
    },
  }
}

export default async function BrandsPage({ params }: Props) {
  const { locale } = await params
  const brands = getAllBrands()
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('brands') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Industrial Ice Machine Brands</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        We use compressors and components from leading global manufacturers. Each brand is selected for specific capacity ranges and application requirements.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map(brand => {
          const count = getMachinesByBrand(brand.slug).length
          return (
            <Link
              key={brand.slug}
              href={`/${locale}/brands/${brand.slug}`}
              className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
            >
              <h2 className="text-xl font-bold mb-1">{brand.name}</h2>
              <p className="text-xs text-gray-400 mb-3">{brand.origin}</p>
              <p className="text-sm text-gray-600 mb-4">{brand.description}</p>
              <span className="text-blue-600 font-medium text-sm">{count} machines →</span>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
