import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { categories } from "@/lib/categories";
import { SITE_URL } from "@/lib/constants";
import { organizationJsonLd, websiteJsonLd } from "@/seo/json-ld";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Icesnow Industrial Ice Machines | Flake, Tube, Block, Cube Ice Makers",
  description: "Icesnow industrial ice machines from 0.3 to 50 tons. Flake, tube, block, cube, and commercial ice makers for seafood, fishery, food processing and cold chain logistics. Contact us for pricing.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en": SITE_URL,
    },
  },
  other: {
    "google-site-verification": process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = organizationJsonLd()
  const webJsonLd = websiteJsonLd()

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Organization + Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }}
        />

        {/* hreflang */}
        <link rel="alternate" hrefLang="en" href={SITE_URL} />
        <link rel="alternate" hrefLang="x-default" href={SITE_URL} />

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
      </head>
      <body className="min-h-full flex flex-col">
        <header className="border-b bg-white sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between text-sm">
            <a href="/" className="font-bold text-lg">Icesnow Ice Machines</a>
            <div className="flex gap-4 items-center">
              <div className="relative group">
                <a href="/machines" className="hover:text-blue-600 transition-colors">Machines</a>
                <div className="absolute left-0 top-full mt-1 w-96 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                  <div className="grid grid-cols-2 p-2 gap-0.5">
                    {categories.map(cat => (
                      <a
                        key={cat.slug}
                        href={`/machines/${cat.slug}`}
                        className="block px-3 py-2 rounded-md hover:bg-gray-50 hover:text-blue-600 text-sm leading-tight"
                      >
                        {cat.name}
                        {cat.hasProducts && <span className="text-xs text-gray-400 ml-1">({cat.productCount})</span>}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <a href="/industries" className="hover:text-blue-600 transition-colors">Industries</a>
              <a href="/brands" className="hover:text-blue-600 transition-colors">Brands</a>
              <a href="/regions" className="hover:text-blue-600 transition-colors">Regions</a>
              <a href="/tools/ice-production-calculator" className="hover:text-blue-600 transition-colors">Calculators</a>
              <a href="/blog" className="hover:text-blue-600 transition-colors">Blog</a>
              <a href="mailto:sales@icesnow.cn" className="text-blue-600 font-medium hover:underline">sales@icesnow.cn</a>
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t mt-16 py-8 text-center text-sm text-gray-500">
          <div className="max-w-6xl mx-auto px-4">
            <p className="mb-2">© 2026 Icesnow Ice Machines. All specifications for reference only. Contact: <a href="mailto:sales@icesnow.cn" className="text-blue-600 hover:underline">sales@icesnow.cn</a></p>
            <div className="flex justify-center gap-4">
              <a href="/machines" className="hover:text-blue-600">Machines</a>
              <a href="/industries" className="hover:text-blue-600">Industries</a>
              <a href="/brands" className="hover:text-blue-600">Brands</a>
              <a href="/regions" className="hover:text-blue-600">Regions</a>
              <a href="/tools/ice-production-calculator" className="hover:text-blue-600">Calculators</a>
              <a href="/blog" className="hover:text-blue-600">Blog</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
