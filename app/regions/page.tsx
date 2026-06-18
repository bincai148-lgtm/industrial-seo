import type { Metadata } from "next"
import Link from "next/link"
import { getAllRegions, getMachinesByRegion } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Industrial Ice Machines by Region | Global Availability",
  description: "Find industrial ice machines available in your region. North America, Europe, Asia Pacific, Middle East & Africa, Latin America.",
  alternates: { canonical: `${SITE_URL}/regions` },
}

export default function RegionsPage() {
  const regions = getAllRegions()

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Regions" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Machines by Region</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-3xl">
        Industrial ice machines available and popular in different global regions. Select your region to find suitable machines.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regions.map(region => {
          const count = getMachinesByRegion(region.slug).length
          return (
            <Link
              key={region.slug}
              href={`/regions/${region.slug}`}
              className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-white"
            >
              <h2 className="text-xl font-bold mb-2">{region.name}</h2>
              <p className="text-sm text-gray-600 mb-4">{region.description}</p>
              <span className="text-blue-600 font-medium text-sm">{count} machines available →</span>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
