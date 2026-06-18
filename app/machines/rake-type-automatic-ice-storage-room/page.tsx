import type { Metadata } from "next"
import { getCategoryBySlug } from "@/lib/categories"
import { SITE_URL } from "@/lib/constants"
import CategoryPage from "@/components/CategoryPage"
import { notFound } from "next/navigation"

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Rake Type Automatic Ice Storage Rooms | Icesnow",
  description: "Icesnow rake type automatic ice storage rooms for bulk ice storage and automated retrieval. Ideal for high-volume ice production facilities.",
  alternates: { canonical: `${SITE_URL}/machines/rake-type-automatic-ice-storage-room` },
}

export default function Page() {
  const category = getCategoryBySlug("rake-type-automatic-ice-storage-room")
  if (!category) notFound()
  return (
    <CategoryPage category={category}>
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">About Rake Type Automatic Ice Storage Rooms</h2>
        <div className="prose max-w-none text-gray-600 space-y-4">
          <p>
            Rake type automatic ice storage rooms are large-scale ice storage and retrieval systems designed for high-volume ice production facilities. These systems use automated rake mechanisms to collect, store, and discharge ice without manual intervention, making them essential for industrial ice plants producing 20 tons or more per day.
          </p>
          <p>
            The rake system operates by moving along the length of the storage room, gathering ice from the storage floor and feeding it into discharge conveyors or directly into transport vehicles. This automation eliminates the need for front-end loaders or manual handling, reducing labor costs and improving operational efficiency.
          </p>
          <p>
            Icesnow rake type ice storage rooms are engineered for seamless integration with flake ice machines, tube ice machines, and block ice production lines. Key features include automated temperature control, variable-speed rake drives, corrosion-resistant construction, and customizable storage capacities to match production output.
          </p>
          <p>
            These systems are ideal for large fishing ports, seafood processing facilities, concrete cooling plants, and district cooling installations where reliable bulk ice storage and retrieval is critical to operations.
          </p>
        </div>
      </div>
    </CategoryPage>
  )
}
