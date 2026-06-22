import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { getAllMachines, getAllIndustries, getMachineCategoryPath } from '@/lib/machines'
import { SITE_URL } from '@/lib/constants'
import { locales, localeHreflang, type Locale } from '@/lib/i18n/locales'
import { getTranslatedIndustry } from '@/lib/translate'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  return locales.map((locale: string) => ({ locale }))
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}`
  }
  languages['x-default'] = `${SITE_URL}/en`

  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  const hp = await getTranslations({ locale, namespace: 'homepage' })
  const common = await getTranslations({ locale, namespace: 'common' })

  const machines = getAllMachines()
  const industries = getAllIndustries()
  const flakeMachines = machines.filter(m => m.brand === 'Icesnow')
  const featured = flakeMachines.slice(0, 9)

  return (
    <main className="p-10 max-w-6xl mx-auto">
      {/* Hero */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold tracking-tight">{t('title')}</h1>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">{t('subtitle')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/machines"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            {t('browse_all', { count: machines.length })}
          </Link>
          <Link
            href="/brands/icesnow"
            className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            {t('about')}
          </Link>
          <a
            href={`mailto:${common('contact_email')}`}
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors"
          >
            {t('contact_sales')}
          </a>
        </div>
      </section>

      {/* Product Range */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">{t('product_range')}</h2>
        <p className="text-gray-600 mb-6">
          {t('subtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(machine => (
            <Link
              key={machine.slug}
              href={getMachineCategoryPath(machine)}
              className="block border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold">{machine.name}</h3>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                  {machine.capacity}T
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                {machine.capacity} Ton/day · {machine.power} kW · {machine.cooling}
              </p>
              <p className="text-xs text-gray-500 mb-3 line-clamp-2">{machine.description}</p>
              <div className="flex flex-wrap gap-1">
                {machine.industry.slice(0, 3).map(ind => (
                  <span key={ind} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {ind}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link href="/machines" className="text-blue-600 hover:underline font-medium">
            {t('browse_all', { count: machines.length })} →
          </Link>
        </div>
      </section>

      {/* Evaporators */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">{t('evaporators')}</h2>
        <p className="text-gray-600 mb-6">
          {hp('evaporator_desc')}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/machines/flake-ice-evaporators" className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors">
            {hp('browse_evaporators')} →
          </Link>
          <Link href="/machines/flake-ice-evaporators/icesnow-10-ton-flake-ice-evaporator" className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors text-sm">
            {hp('ton_evaporator', { capacity: '10' })}
          </Link>
          <Link href="/machines/flake-ice-evaporators/icesnow-20-ton-flake-ice-evaporator" className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors text-sm">
            {hp('ton_evaporator', { capacity: '20' })}
          </Link>
          <Link href="/machines/flake-ice-evaporators/icesnow-50-ton-flake-ice-evaporator" className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors text-sm">
            {hp('ton_evaporator', { capacity: '50' })}
          </Link>
        </div>
      </section>

      {/* Industries */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{t('industries_served')}</h2>
          <Link href="/industries" className="text-blue-600 hover:underline text-sm font-medium">
            {t('browse_all', { count: industries.length })} →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {industries.slice(0, 10).map(industry => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="border rounded-xl p-4 text-center hover:shadow-md transition-shadow bg-white"
            >
              <h3 className="font-semibold text-sm">{getTranslatedIndustry(locale as Locale, industry.name)}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">{t('tools')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/tools/ice-production-calculator" className="border rounded-xl p-6 bg-white hover:shadow-md transition-shadow block">
            <h3 className="font-semibold mb-2">{hp('tool_calculator_title')}</h3>
            <p className="text-sm text-gray-600 mb-4">{hp('tool_calculator_desc')}</p>
            <span className="text-blue-600 text-sm font-medium">{hp('try_now')} →</span>
          </Link>
          <Link href="/tools/cooling-load-calculator" className="border rounded-xl p-6 bg-white hover:shadow-md transition-shadow block">
            <h3 className="font-semibold mb-2">{hp('tool_cooling_title')}</h3>
            <p className="text-sm text-gray-600 mb-4">{hp('tool_cooling_desc')}</p>
            <span className="text-blue-600 text-sm font-medium">{hp('try_now')} →</span>
          </Link>
          <div className="border rounded-xl p-6 bg-white">
            <h3 className="font-semibold mb-2">{t('custom_solution')}</h3>
            <p className="text-sm text-gray-600 mb-4">{t('custom_solution_text')}</p>
            <a href={`mailto:${common('contact_email')}`} className="text-blue-600 text-sm font-medium hover:underline">{common('contact_email')} →</a>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border rounded-xl p-8 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold mb-3">{t('custom_solution')}</h2>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">{t('custom_solution_text')}</p>
        <a
          href={`mailto:${common('contact_email')}`}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-colors inline-block"
        >
          {t('contact_sales')}
        </a>
      </section>

      {/* Internal links */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <span className="mx-2">{common('popular')}</span>
        {flakeMachines.slice(0, 4).map(m => (
          <Link key={m.slug} href={getMachineCategoryPath(m)} className="mx-2 text-blue-600 hover:underline">
            {m.name}
          </Link>
        ))}
        <Link href="/machines/flake-ice-evaporators" className="mx-2 text-green-600 hover:underline">
          {t('evaporators')}
        </Link>
      </div>

      {/* Category links */}
      <div className="mt-8 border-t pt-8">
        <h2 className="text-xl font-bold mb-4 text-center">{hp('browse_by_category')}</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/ice-machines/water-cooled-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('water_cooled')}</Link>
          <Link href="/ice-machines/air-cooled-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('air_cooled')}</Link>
          <Link href="/ice-machines/seawater-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('seawater')}</Link>
          <Link href="/ice-machines/fresh-water-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('fresh_water')}</Link>
          <Link href="/ice-machines/under-5-ton-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('under_5_ton')}</Link>
          <Link href="/ice-machines/5-to-10-ton-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('range_5_10_ton')}</Link>
          <Link href="/ice-machines/10-to-20-ton-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('range_10_20_ton')}</Link>
          <Link href="/ice-machines/20-to-50-ton-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('range_20_50_ton')}</Link>
          <Link href="/ice-machines/bitzer-compressor-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('bitzer_compressor')}</Link>
          <Link href="/ice-machines/hanbell-compressor-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('hanbell_compressor')}</Link>
          <Link href="/ice-machines/danfoss-compressor-flake-ice-machine" className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">{hp('danfoss_compressor')}</Link>
        </div>
      </div>
    </main>
  )
}
