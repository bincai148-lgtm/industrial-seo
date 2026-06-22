import type { Metadata } from "next"
import { getTranslations } from 'next-intl/server'
import { Link } from "@/lib/i18n/navigation"
import { categories } from "@/lib/categories"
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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines`
  }

  return {
    title: "Industrial Ice Machines | Icesnow Product Range",
    description: "Browse Icesnow industrial ice machines. Flake ice machines, seawater flake ice machines, tube ice machines, block ice machines, ice evaporators, and more.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines`,
      languages,
    },
  }
}

const colorMap: Record<string, { border: string; hoverBorder: string; title: string; badge: string }> = {
  blue: { border: "border-blue-100", hoverBorder: "hover:border-blue-300", title: "text-blue-900", badge: "bg-blue-100 text-blue-800" },
  teal: { border: "border-teal-100", hoverBorder: "hover:border-teal-300", title: "text-teal-900", badge: "bg-teal-100 text-teal-800" },
  green: { border: "border-green-100", hoverBorder: "hover:border-green-300", title: "text-green-900", badge: "bg-green-100 text-green-800" },
  cyan: { border: "border-cyan-100", hoverBorder: "hover:border-cyan-300", title: "text-cyan-900", badge: "bg-cyan-100 text-cyan-800" },
  indigo: { border: "border-indigo-100", hoverBorder: "hover:border-indigo-300", title: "text-indigo-900", badge: "bg-indigo-100 text-indigo-800" },
  purple: { border: "border-purple-100", hoverBorder: "hover:border-purple-300", title: "text-purple-900", badge: "bg-purple-100 text-purple-800" },
  sky: { border: "border-sky-100", hoverBorder: "hover:border-sky-300", title: "text-sky-900", badge: "bg-sky-100 text-sky-800" },
  amber: { border: "border-amber-100", hoverBorder: "hover:border-amber-300", title: "text-amber-900", badge: "bg-amber-100 text-amber-800" },
  orange: { border: "border-orange-100", hoverBorder: "hover:border-orange-300", title: "text-orange-900", badge: "bg-orange-100 text-orange-800" },
  red: { border: "border-red-100", hoverBorder: "hover:border-red-300", title: "text-red-900", badge: "bg-red-100 text-red-800" },
  slate: { border: "border-slate-100", hoverBorder: "hover:border-slate-300", title: "text-slate-900", badge: "bg-slate-100 text-slate-800" },
  stone: { border: "border-stone-100", hoverBorder: "hover:border-stone-300", title: "text-stone-900", badge: "bg-stone-100 text-stone-800" },
  neutral: { border: "border-gray-100", hoverBorder: "hover:border-gray-300", title: "text-gray-900", badge: "bg-gray-100 text-gray-800" },
}

export default async function MachinesCategoryPage({ params }: Props) {
  const { locale } = await params
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })
  const mp = await getTranslations({ locale, namespace: 'machinesPage' })

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: bc('home'), href: `/${locale}` },
        { label: bc('machines') },
      ]} />

      <h1 className="text-4xl font-bold mb-2">{mp('title')}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        {mp('description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => {
          const colors = colorMap[cat.color] || colorMap.blue
          const catName = catT(cat.slug)
          return (
            <Link
              key={cat.slug}
              href={`/${locale}/machines/${cat.slug}`}
              className={`block border-2 ${colors.border} rounded-xl p-8 hover:shadow-lg ${colors.hoverBorder} transition-all bg-white`}
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className={`text-xl font-bold ${colors.title}`}>{catName}</h2>
                {cat.hasProducts && (
                  <span className={`text-xs ${colors.badge} px-2 py-1 rounded-full font-medium`}>
                    {cat.productCount} models
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{cat.description}</p>
              <div className={`mt-4 flex items-center font-medium ${colors.title}`}>
                <span>Browse {catName.split(" ")[0]}</span>
                <span className="ml-2">→</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* SEO content */}
      <div className="mt-16 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Icesnow Product Range</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Icesnow offers a complete range of industrial ice making solutions — from flake ice machines and tube ice machines to block ice plants, ice crushers, water chillers, and automated ice storage and delivery systems. Whether you need ice for food processing, concrete cooling, cold chain logistics, or marine applications, Icesnow has a solution tailored to your requirements.
          </p>
          <p>
            All Icesnow products are engineered for reliability, energy efficiency, and long service life. Contact our sales team for pricing, specifications, and customization options.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/${locale}/industries`} className="text-blue-600 hover:underline font-medium">
              Browse by Industry →
            </Link>
            <Link href={`/${locale}/tools/ice-production-calculator`} className="text-blue-600 hover:underline font-medium">
              Ice Production Calculator →
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
