import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { Geist, Geist_Mono } from 'next/font/google'
import { categories } from '@/lib/categories'
import { SITE_URL } from '@/lib/constants'
import { locales, localeHreflang, isRTL, type Locale } from '@/lib/i18n/locales'
import { organizationJsonLd, websiteJsonLd } from '@/seo/json-ld'
import { Link } from '@/lib/i18n/navigation'
import LocaleSwitcher from '@/components/LocaleSwitcher'
import '../globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  const dir = isRTL(locale) ? 'rtl' : 'ltr'

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}`
  }
  languages['x-default'] = `${SITE_URL}/en`

  return {
    title: t('title'),
    description: t('subtitle'),
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages,
    },
    other: {
      'google-site-verification': process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  const messages = await getMessages()
  const t = await getTranslations({ locale, namespace: 'nav' })
  const foot = await getTranslations({ locale, namespace: 'footer' })
  const common = await getTranslations({ locale, namespace: 'common' })
  const catT = await getTranslations({ locale, namespace: 'category' })

  const orgJsonLd = organizationJsonLd()
  const webJsonLd = websiteJsonLd()
  const dir = isRTL(locale) ? 'rtl' : 'ltr'

  return (
    <>
      {/* Set lang and dir on root html element */}
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${locale}";document.documentElement.dir="${dir}";`,
        }}
      />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }}
      />

      {/* hreflang */}
      {locales.map((loc) => (
        <link
          key={loc}
          rel="alternate"
          hrefLang={localeHreflang[loc]}
          href={`${SITE_URL}/${loc}`}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/en`} />

      {/* Google Analytics */}
      {process.env.NEXT_PUBLIC_GA_ID && (
        <>
          <script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            async
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      {/* Microsoft Clarity */}
      {process.env.NEXT_PUBLIC_CLARITY_ID && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
            `,
          }}
        />
      )}

      <NextIntlClientProvider messages={messages}>
        <header className="border-b bg-white sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between text-sm" dir={dir}>
            <Link href="/" className="font-bold text-lg">Icesnow Ice Machines</Link>
            <div className="flex gap-4 items-center">
              <div className="relative group">
                <Link href="/machines" className="hover:text-blue-600 transition-colors">
                  {t('machines')}
                </Link>
                <div className="absolute left-0 top-full mt-1 w-96 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                  <div className="grid grid-cols-2 p-2 gap-0.5">
                    {categories.map(cat => (
                      <Link
                        key={cat.slug}
                        href={`/machines/${cat.slug}`}
                        className="block px-3 py-2 rounded-md hover:bg-gray-50 hover:text-blue-600 text-sm leading-tight"
                      >
                        {catT(cat.slug)}
                        {cat.hasProducts && <span className="text-xs text-gray-400 ml-1">({cat.productCount})</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link href="/industries" className="hover:text-blue-600 transition-colors">{t('industries')}</Link>
              <Link href="/brands" className="hover:text-blue-600 transition-colors">{t('brands')}</Link>
              <Link href="/regions" className="hover:text-blue-600 transition-colors">{t('regions')}</Link>
              <Link href="/tools/ice-production-calculator" className="hover:text-blue-600 transition-colors">{t('calculators')}</Link>
              <Link href="/blog" className="hover:text-blue-600 transition-colors">{t('blog')}</Link>
              <a href="mailto:sales@icesnow.cn" className="text-blue-600 font-medium hover:underline">{common('contact_email')}</a>
              <LocaleSwitcher />
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t mt-16 py-8 text-center text-sm text-gray-500">
          <div className="max-w-6xl mx-auto px-4">
            <p className="mb-2">
              {foot('copyright')}{' '}
              <a href={`mailto:${common('contact_email')}`} className="text-blue-600 hover:underline">
                {common('contact_email')}
              </a>
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/machines">{t('machines')}</Link>
              <Link href="/industries">{t('industries')}</Link>
              <Link href="/brands">{t('brands')}</Link>
              <Link href="/regions">{t('regions')}</Link>
              <Link href="/tools/ice-production-calculator">{t('calculators')}</Link>
              <Link href="/blog">{t('blog')}</Link>
            </div>
          </div>
        </footer>
      </NextIntlClientProvider>
    </>
  )
}
