import Link from "next/link"
import { getTranslations } from 'next-intl/server'
import type { ProductCategory } from "@/lib/categories"
import { categories } from "@/lib/categories"
import type { Locale } from "@/lib/i18n/locales"

export default async function CategoryPage({ category, children, locale = 'en' }: { category: ProductCategory; children?: React.ReactNode; locale?: string }) {
  const related = categories.filter(c => c.slug !== category.slug).slice(0, 6)
  const bc = await getTranslations({ locale, namespace: 'breadcrumb' })
  const catT = await getTranslations({ locale, namespace: 'category' })
  const catName = catT(category.slug)

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600">{bc('home')}</Link>
        <span className="mx-2">/</span>
        <Link href="/machines" className="hover:text-blue-600">{bc('machines')}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{catName}</span>
      </nav>

      <h1 className="text-4xl font-bold mb-4">{catName}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">{category.description}</p>

      {category.hasProducts ? (
        <div className="border border-blue-200 bg-blue-50 rounded-xl p-6 mb-8">
          <p className="text-blue-800 font-medium">
            Browse our range of {catName?.toLowerCase()} →
          </p>
          <div className="mt-3">
            <Link
              href={`/machines/${category.slug}`}
              className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View All {category.productCount} Models
            </Link>
          </div>
        </div>
      ) : (
        <div className="border border-gray-200 bg-gray-50 rounded-xl p-6 mb-8">
          <p className="text-gray-700 font-medium">Product details coming soon</p>
          <p className="text-sm text-gray-500 mt-1">
            We are currently updating our product catalog. Contact our sales team for information about {catName?.toLowerCase()}.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="mailto:sales@icesnow.cn"
              className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
            >
              Contact Sales →
            </a>
            <Link
              href="/machines"
              className="inline-block border border-gray-300 px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm"
            >
              Browse Other Categories
            </Link>
          </div>
        </div>
      )}

      {/* Related categories */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-4">Browse Other Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {related.map(cat => {
            const relCatName = catT(cat.slug)
            return (
              <Link
                key={cat.slug}
                href={`/machines/${cat.slug}`}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
              >
                <h3 className="font-semibold text-sm">{relCatName}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{cat.description}</p>
                {cat.hasProducts && (
                  <span className="text-xs text-blue-600 mt-2 inline-block">{cat.productCount} models →</span>
                )}
              </Link>
            )
          })}
        </div>
        <div className="mt-4">
          <Link href="/machines" className="text-blue-600 hover:underline font-medium text-sm">
            All Categories →
          </Link>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="mt-8 border rounded-xl p-6 bg-gray-50 text-center">
        <h3 className="font-semibold text-lg mb-2">Need Help Choosing?</h3>
        <p className="text-sm text-gray-600 mb-4">
          Our team can help you find the right ice machine for your specific requirements.
        </p>
        <a
          href="mailto:sales@icesnow.cn"
          className="inline-block bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Email sales@icesnow.cn
        </a>
      </div>

      {children}
    </main>
  )
}
