import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllRegionSlugs, getRegionBySlug } from "@/lib/machines"
import { getProductsByRegion } from "@/lib/all-products"
import { SITE_URL } from "@/lib/constants"
import ProductCard from "@/components/ProductCard"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllRegionSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const region = getRegionBySlug(slug)
  if (!region) return {}
  return {
    title: `Industrial Ice Machines in ${region.name} | Available Models`,
    description: region.description,
    alternates: { canonical: `${SITE_URL}/regions/${slug}` },
  }
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params
  const region = getRegionBySlug(slug)
  if (!region) notFound()

  const machines = getProductsByRegion(slug)

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Regions", href: "/regions" },
        { label: region.name },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Ice Machines in {region.name}</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">{region.description}</p>

      {machines.length === 0 ? (
        <p className="text-gray-500">No machines found for this region.</p>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{machines.length} machine{machines.length !== 1 ? "s" : ""} available in {region.name}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map(machine => (
              <ProductCard key={machine.slug} product={machine} />
            ))}
          </div>
        </>
      )}

      <div className="mt-12 border-t pt-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/regions" className="text-blue-600 hover:underline font-medium">
            All Regions →
          </Link>
          <Link href="/machines" className="text-blue-600 hover:underline font-medium">
            All Machines →
          </Link>
        </div>
      </div>
    </main>
  )
}
