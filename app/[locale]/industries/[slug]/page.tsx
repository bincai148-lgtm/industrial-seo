import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { notFound } from "next/navigation"
import { getAllIndustrySlugs, getIndustryBySlug, getAllIndustrySlugs as getAllSlugs } from "@/lib/machines"
import { getProductsByIndustry } from "@/lib/all-products"
import { getIndustryContent } from "@/lib/industry-content"
import { getLandingPageData } from "@/lib/landing-pages"
import { SITE_URL } from "@/lib/constants"
import ProductCard from "@/components/ProductCard"
import Breadcrumb from "@/components/Breadcrumb"
import { getTranslatedIndustry } from "@/lib/translate"
import type { Locale } from "@/lib/i18n/locales"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllIndustrySlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const industry = getIndustryBySlug(slug)
  if (!industry) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/industries/${slug}`
  }

  return {
    title: `Ice Machines for ${industry.name} | Industrial Ice Machine Hub`,
    description: industry.description,
    keywords: [`${industry.name} ice machine`, `industrial ice maker ${industry.name.toLowerCase()}`, `ice production for ${industry.name.toLowerCase()}`],
    alternates: {
      canonical: `${SITE_URL}/${locale}/industries/${slug}`,
      languages,
    },
  }
}

export default async function IndustryPage({ params }: Props) {
  const { locale, slug } = await params
  const industry = getIndustryBySlug(slug)
  if (!industry) notFound()

  const machines = getProductsByIndustry(slug)
  const content = getIndustryContent(industry.name, slug, machines.length)
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })

  const loc = locale as Locale
  const displayName = getTranslatedIndustry(loc, industry.name)

  // Determine relevant landing page slugs for this industry
  const landingPages = [
    `flake-ice-machine-for-${slug}`,
    `cube-ice-machine-for-${slug}`,
    `tube-ice-machine-for-${slug}`,
    `commercial-ice-maker-for-${slug}`,
    `block-ice-machine-for-${slug}`,
    `ice-block-machine-for-${slug}`,
    `ice-crusher-machine-for-${slug}`,
  ].map(ls => ({ slug: ls, data: getLandingPageData(ls) }))
   .filter(x => x.data !== null) as { slug: string; data: NonNullable<ReturnType<typeof getLandingPageData>> }[]

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('industries'), href: `/${locale}/industries` },
        { label: displayName },
      ]} />

      <h1 className="text-4xl font-bold mb-2">
        Ice Machines for {displayName}
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        {industry.description}
      </p>

      {/* SEO content */}
      <div className="prose max-w-none text-gray-600 mb-10 space-y-4">
        {content.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {machines.length === 0 ? (
        <div className="border rounded-xl p-8 text-center bg-gray-50">
          <p className="text-gray-500">No machines found for this industry.</p>
          <Link href={`/${locale}/machines`} className="text-blue-600 hover:underline mt-2 inline-block">
            Browse all machines →
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{machines.length} machine{machines.length !== 1 ? "s" : ""} found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map(machine => (
              <ProductCard key={machine.slug} product={machine} locale={locale as any} />
            ))}
          </div>
        </>
      )}

      {/* Cross-links to landing pages */}
      {landingPages.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Shop by Machine Type</h2>
          <div className="flex flex-wrap gap-3">
            {landingPages.map(({ slug: ls, data }) => (
              <Link
                key={ls}
                href={`/${locale}/ice-machines/${ls}`}
                className="px-4 py-2 border rounded-lg hover:bg-blue-50 transition-colors text-sm"
              >
                {data.heading}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Section */}
      {content.faqs.length > 0 && (
        <div className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {content.faqs.map((faq, i) => (
              <div key={i} className="border rounded-lg p-4 bg-white">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cross-linking */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Explore Other Industries</h2>
        <div className="flex flex-wrap gap-3">
          {getAllSlugs()
            .filter(s => s !== slug)
            .slice(0, 6)
            .map(slug => {
              const ind = getIndustryBySlug(slug)
              if (!ind) return null
              return (
                <Link
                  key={slug}
                  href={`/${locale}/industries/${slug}`}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  {getTranslatedIndustry(loc, ind.name)}
                </Link>
              )
            })}
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline font-medium">
            All Industries →
          </Link>
          <Link href={`/${locale}/tools/ice-production-calculator`} className="text-blue-600 hover:underline font-medium">
            Ice Production Calculator →
          </Link>
        </div>
      </div>
    </main>
  )
}
