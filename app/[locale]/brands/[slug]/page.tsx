import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getBrandBySlug } from "@/lib/machines"
import { getAllBrandSlugs } from "@/lib/machines"
import { getProductsByBrand } from "@/lib/all-products"
import { SITE_URL } from "@/lib/constants"
import ProductCard from "@/components/ProductCard"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllBrandSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const brand = getBrandBySlug(slug)
  if (!brand) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/brands/${slug}`
  }

  return {
    title: `${brand.name} Industrial Ice Machines | Complete Range`,
    description: brand.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/brands/${slug}`,
      languages,
    },
  }
}

export default async function BrandPage({ params }: Props) {
  const { locale, slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) notFound()

  const machines = getProductsByBrand(slug)
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('brands'), href: `/${locale}/brands` },
        { label: brand.name },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{brand.name} Ice Machines</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">{brand.description}</p>

      {machines.length === 0 ? (
        <p className="text-gray-500">No machines found for this brand.</p>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{machines.length} machine{machines.length !== 1 ? "s" : ""}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map(machine => (
              <ProductCard key={machine.slug} product={machine} locale={locale as any} />
            ))}
          </div>
        </>
      )}

      <div className="mt-12 border-t pt-8">
        <Link href={`/${locale}/brands`} className="text-blue-600 hover:underline font-medium">
          All Brands →
        </Link>
      </div>
    </main>
  )
}
