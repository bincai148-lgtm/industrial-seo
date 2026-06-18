import { Link } from "@/lib/i18n/navigation"
import type { Metadata } from "next"
import { getMachineBySlug, getRelatedMachines, getMachineCategoryPath } from "@/lib/machines"
import { getAllSlugs } from "@/lib/machines"
import { SITE_URL } from "@/lib/constants"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const { locales } = await import('@/lib/i18n/locales')
  const slugs = getAllSlugs()
  return locales.flatMap((locale: string) =>
    slugs.map(slug => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const { locales, localeHreflang } = await import('@/lib/i18n/locales')
  const machine = getMachineBySlug(slug)
  if (!machine) return {}

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[localeHreflang[loc]] = `${SITE_URL}/${loc}/compare/${slug}`
  }

  return {
    title: `${machine.name} | Compare & Review`,
    description: `Compare ${machine.name} with other industrial ice machines. Full specs, price, and application guide.`,
    alternates: {
      canonical: `${SITE_URL}/${locale}/compare/${slug}`,
      languages,
    },
  }
}

export default async function ComparePage({ params }: Props) {
  const { locale, slug } = await params
  const machine = getMachineBySlug(slug)
  if (!machine) return <div className="p-10">Machine not found</div>

  const related = getRelatedMachines(machine, 3)

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: `/${locale}` },
        { label: "Machines", href: `/${locale}/machines` },
        { label: machine.name, href: `/${locale}/${getMachineCategoryPath(machine)}` },
        { label: "Compare" },
      ]} />

      <h1 className="text-3xl font-bold mb-2">Compare {machine.name}</h1>
      <p className="text-gray-600 mb-8">
        See how {machine.name} stacks up against similar {machine.type.toLowerCase()} machines.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-3 border font-medium">Specification</th>
              <th className="text-left px-4 py-3 border font-medium text-blue-700">{machine.name}</th>
              {related.map(m => (
                <th key={m.slug} className="text-left px-4 py-3 border font-medium">{m.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Capacity", `${machine.capacity} Ton`, ...related.map(m => `${m.capacity} Ton`)],
              ["Power", `${machine.power} kW`, ...related.map(m => `${m.power} kW`)],
              ["Ice Type", machine.type, ...related.map(m => m.type)],
              ["Cooling", machine.cooling, ...related.map(m => m.cooling)],
              ["Refrigerant", machine.refrigerant, ...related.map(m => m.refrigerant)],
              ["Compressor", machine.compressor, ...related.map(m => m.compressor)],
              ["Evaporator", machine.evaporator, ...related.map(m => m.evaporator)],
              ["Price", "Contact for Price", ...related.map(() => "Contact for Price")],
            ].map((row, i) => {
              const isPriceRow = row[0] === "Price"
              return (
              <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                {row.map((cell, j) => {
                  const isMainMachine = j === 1
                  const machineForCell = j === 1 ? machine : related[j - 2]
                  const cellContent = isPriceRow && j > 0 && machineForCell
                    ? <a href={`mailto:${machineForCell.price}`} className="text-blue-600 hover:underline font-medium">Contact for Price →</a>
                    : cell
                  return (
                    <td key={j} className={`px-4 py-3 border ${isMainMachine ? "font-semibold text-blue-700" : ""}`}>
                      {j === 0 ? <span className="font-medium text-gray-700">{cell}</span> : cellContent}
                    </td>
                  )
                })}
              </tr>
            )})}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href={`/${locale}/${getMachineCategoryPath(machine)}`}
          className="text-blue-600 hover:underline"
        >
          ← Back to {machine.name}
        </Link>
        <Link href={`/${locale}/machines`} className="text-blue-600 hover:underline">
          All Machines →
        </Link>
      </div>
    </main>
  )
}
