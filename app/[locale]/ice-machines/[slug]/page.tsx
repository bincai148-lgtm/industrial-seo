import type { Metadata } from "next"
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getAllLandingSlugs, getLandingPageData, getRelatedLandingPages } from "@/lib/landing-pages"
import { SITE_URL } from "@/lib/constants"
import ProductCard from "@/components/ProductCard"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllLandingSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const page = getLandingPageData(slug)
  if (!page) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/ice-machines/${slug}`
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/ice-machines/${slug}`,
      languages,
    },
  }
}

export default async function LandingPage({ params }: Props) {
  const { locale, slug } = await params
  const page = getLandingPageData(slug)
  if (!page) notFound()

  const related = getRelatedLandingPages(slug)

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: page.heading },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{page.heading}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">{page.subheading}</p>

      {page.products.length === 0 ? (
        <p className="text-gray-500">No machines found.</p>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{page.products.length} machine{page.products.length !== 1 ? "s" : ""}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.products.map(product => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </>
      )}

      {related.length > 0 && (
        <div className="mt-16 border-t pt-8">
          <h2 className="text-2xl font-bold mb-4">Related Categories</h2>
          <div className="flex flex-wrap gap-3">
            {related.map(p => (
              <Link
                key={p.slug}
                href={`/${locale}/ice-machines/${p.slug}`}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                {p.heading}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href={`/${locale}/machines`} className="text-blue-600 hover:underline font-medium">
          All Machines →
        </Link>
        <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline font-medium">
          Browse by Industry →
        </Link>
        <Link href={`/${locale}/brands`} className="text-blue-600 hover:underline font-medium">
          Browse by Brand →
        </Link>
      </div>
    </main>
  )
}
