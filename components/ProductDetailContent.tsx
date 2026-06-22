import Link from "next/link"
import { getIndustrySlugByName } from "@/lib/machines"
import type { ProductContent } from "@/lib/product-content"
import type { Locale } from "@/lib/i18n/locales"
import { getTranslatedIndustry } from "@/lib/translate"
import {
  getWhyChooseTitle,
  getWhyChooseContent,
  getEnergyAnalysisTitle,
  getEnergyAnalysisContent,
  getBuyingAdviceTitle,
  getBuyingAdviceContent,
  getUseScenarios,
  getFAQs,
  getFAQPageJsonLd,
} from "@/lib/product-content"
import MachineFAQ from "@/components/MachineFAQ"

export default function ProductDetailContent({
  product,
  categorySlug,
  locale = 'en',
}: {
  product: ProductContent
  categorySlug: string
  locale?: string
}) {
  const loc = locale as Locale

  return (
    <>
      {/* Applications & Industries */}
      {product.industry.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Applications & Industries</h2>
          <p className="text-gray-600 mb-4">
            The {product.name} is ideal for use in the following industries:
          </p>
          <div className="flex flex-wrap gap-3">
            {product.industry.map(ind => {
              const indSlug = getIndustrySlugByName(ind)
              if (!indSlug) return null
              return (
                <Link
                  key={ind}
                  href={`/industries/${indSlug}`}
                  className="inline-block border border-blue-200 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  {getTranslatedIndustry(loc, ind)} →
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Use Scenarios */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Application Scenarios</h2>
        <div className="space-y-4">
          {getUseScenarios(product).map((s, i) => (
            <div key={i} className="border-l-4 border-blue-200 bg-white rounded-r-lg p-4">
              <p className="text-sm text-gray-600 leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getWhyChooseTitle(product)}</h2>
        {getWhyChooseContent(product).map((p, i) => (
          <p key={i} className="text-gray-600 mb-3 leading-relaxed">{p}</p>
        ))}
      </div>

      {/* Energy Analysis */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getEnergyAnalysisTitle(product)}</h2>
        {getEnergyAnalysisContent(product).map((p, i) => (
          <p key={i} className="text-gray-600 mb-3 leading-relaxed">{p}</p>
        ))}
      </div>

      {/* Purchasing Advice */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">{getBuyingAdviceTitle(product)}</h2>
        <ul className="space-y-3">
          {getBuyingAdviceContent(product).map((item, i) => (
            <li key={i} className="flex items-start gap-3 bg-white border rounded-lg p-4">
              <span className="text-blue-500 font-bold mt-0.5">{i + 1}.</span>
              <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQPageJsonLd(product)) }}
        />
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
        <MachineFAQ faqs={getFAQs(product)} />
      </div>
    </>
  )
}
