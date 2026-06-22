import type { Metadata } from "next"
import { getCategoryBySlug } from "@/lib/categories"
import { SITE_URL } from "@/lib/constants"
import CategoryPage from "@/components/CategoryPage"
import { notFound } from "next/navigation"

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
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/machines/screw-ice-delivery-system`
  }

  return {
    title: "Screw Ice Delivery Systems | Icesnow",
    description: "Icesnow screw ice delivery systems for automated ice transport. Custom conveyor configurations from ice storage to point of use.",
    alternates: {
      canonical: `${SITE_URL}/${locale}/machines/screw-ice-delivery-system`,
      languages,
    },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  const category = getCategoryBySlug("screw-ice-delivery-system")
  if (!category) notFound()
  return (
    <CategoryPage category={category} locale={locale}>
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Screw Ice Delivery Systems</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Screw ice delivery systems (also known as screw conveyors or auger systems) transport ice automatically from storage to point of use. They are a critical component in automated ice production and distribution facilities, enabling continuous, hygienic ice transport without manual handling.
          </p>
          <p>
            The system works through a rotating helical screw blade within a trough or tube, moving ice along the conveyor path. Screw conveyors can be configured horizontally, inclined, or vertically depending on facility layout and delivery requirements. They are particularly well-suited for flake ice and crushed ice, which flow well through screw mechanisms.
          </p>
          <p>
            Icesnow screw ice delivery systems are built with food-grade stainless steel contact surfaces, making them suitable for seafood processing, food production, and other applications where hygiene is critical. Features include variable-speed drives for precise flow control, multiple discharge points for distribution to different use areas, and insulation options to minimize melting during transport.
          </p>
          <p>
            These systems are commonly used in conjunction with rake type ice storage rooms and automated bagging lines to create complete, end-to-end automated ice production and distribution solutions.
          </p>
        </div>
      </div>
    </CategoryPage>
  )
}
