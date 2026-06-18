"use client"

import { useState } from "react"
import Link from "next/link"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Result = {
  dailyCapacityTons: number
  iceNeeded: number
  iceWithLoss: number
  heatToRemove: number
  recommendedTypes: string[]
}

const productTypes = [
  { value: "fish", label: "Fish & Seafood" },
  { value: "meat", label: "Meat & Poultry" },
  { value: "vegetables", label: "Vegetables" },
  { value: "dairy", label: "Dairy Products" },
  { value: "beverage", label: "Beverages" },
  { value: "concrete", label: "Concrete Cooling" },
  { value: "chemical", label: "Chemical Processing" },
  { value: "other", label: "Other" },
]

export default function IceProductionCalculator() {
  const [productType, setProductType] = useState("fish")
  const [quantity, setQuantity] = useState(1000)
  const [initialTemp, setInitialTemp] = useState(25)
  const [targetTemp, setTargetTemp] = useState(4)
  const [coolingTime, setCoolingTime] = useState(4)
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(false)

  async function calculate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/calculate/ice-production", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productType, quantity, initialTemp, targetTemp, coolingTime }),
      })
      const data = await res.json()
      setResult(data)
    } catch {
      alert("Calculation failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <Breadcrumb items={[
        { label: "Home", href: "/" },
        { label: "Ice Production Calculator" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Ice Production Calculator</h1>
      <p className="text-lg text-gray-600 mb-8">
        Calculate how much ice you need per day to cool your products. Enter your parameters below.
      </p>

      {/* SEO introduction content */}
      <div className="prose max-w-none text-gray-600 mb-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Why Use This Ice Production Calculator?</h2>
        <p className="text-sm leading-relaxed mb-3">
          Whether you run a seafood processing plant, a cold chain logistics operation, or a concrete cooling project, knowing your exact daily ice requirement is critical to choosing the right ice machine. This tool helps you calculate the ice production capacity needed to cool your products from their initial temperature to your target temperature within a specified time frame.
        </p>
        <p className="text-sm leading-relaxed mb-3">
          Our calculator uses thermodynamic principles — factoring in the specific heat capacity of your product, the required temperature change, and the latent heat of fusion of ice (334 kJ/kg) — to determine how many tons of ice you need per day. A 15% safety margin is automatically applied to account for melting loss during storage and transport.
        </p>
        <p className="text-sm leading-relaxed">
          For help selecting the right machine after your calculation, browse our <Link href="/machines" className="text-blue-600 hover:underline">complete range of industrial ice machines</Link> or <Link href="/tools/cooling-load-calculator" className="text-blue-600 hover:underline">try our Cooling Load Calculator</Link> for cold room sizing.
        </p>
      </div>

      <form onSubmit={calculate} className="border rounded-xl p-6 bg-white space-y-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Product Type</label>
            <select value={productType} onChange={e => setProductType(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm">
              {productTypes.map(pt => (
                <option key={pt.value} value={pt.value}>{pt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Quantity (kg)</label>
            <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))}
              min={1} max={100000}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Initial Temperature (°C)</label>
            <input type="number" value={initialTemp} onChange={e => setInitialTemp(Number(e.target.value))}
              min={-20} max={60}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Target Temperature (°C)</label>
            <input type="number" value={targetTemp} onChange={e => setTargetTemp(Number(e.target.value))}
              min={-20} max={60}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cooling Time (hours)</label>
            <input type="number" value={coolingTime} onChange={e => setCoolingTime(Number(e.target.value))}
              min={0.5} max={72} step={0.5}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50">
          {loading ? "Calculating..." : "Calculate Ice Requirement"}
        </button>
      </form>

      {result && (
        <div className="border rounded-xl p-6 bg-green-50">
          <h2 className="text-2xl font-bold mb-4">Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Daily Ice Required</p>
              <p className="text-3xl font-bold text-blue-600">{result.dailyCapacityTons} Tons</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Ice Needed (with loss)</p>
              <p className="text-3xl font-bold">{Math.round(result.iceWithLoss)} kg</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Heat to Remove</p>
              <p className="text-3xl font-bold">{result.heatToRemove.toLocaleString()} kJ</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border mb-6">
            <h3 className="font-semibold mb-2">Recommended Ice Types</h3>
            <div className="flex flex-wrap gap-2">
              {result.recommendedTypes.map(type => (
                <span key={type} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{type}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/machines" className="text-blue-600 hover:underline font-medium">
              Browse Matching Machines →
            </Link>
            <Link href="/tools/cooling-load-calculator" className="text-blue-600 hover:underline font-medium">
              Cooling Load Calculator →
            </Link>
          </div>
        </div>
      )}

      {/* Machine recommendations section */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Match Your Results to the Right Ice Machine</h2>
        <p className="text-gray-600 mb-4 text-sm">
          Based on your calculated ice requirement, here are the most relevant machine categories:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/machines/flake-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Flake Ice Machines</h3>
            <p className="text-sm text-gray-600">0.3–50 tons/day. Best for seafood, food processing, and rapid cooling applications.</p>
          </Link>
          <Link href="/machines/tube-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Tube Ice Machines</h3>
            <p className="text-sm text-gray-600">1–30 tons/day. Ideal for beverage cooling and concrete cooling applications.</p>
          </Link>
          <Link href="/machines/cube-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Cube Ice Machines</h3>
            <p className="text-sm text-gray-600">2–30 tons/day. Clear, hard ice for hospitality and food processing.</p>
          </Link>
          <Link href="/machines/block-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Block Ice Machines</h3>
            <p className="text-sm text-gray-600">1–30 tons/day. Large blocks for cold chain logistics and industrial cooling.</p>
          </Link>
        </div>
      </div>

      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-3">How Ice Requirement Is Calculated</h2>
        <div className="text-sm text-gray-600 space-y-2">
          <p>Our calculator uses the thermodynamic formula: <strong>Q = m × Cp × ΔT</strong></p>
          <p>Where Q is the heat to be removed, m is the product mass, Cp is the specific heat capacity, and ΔT is the temperature difference.</p>
          <p>We then divide by the latent heat of fusion of ice (334 kJ/kg) and apply a 15% safety margin for melting loss. The result is converted to a daily production capacity in tons/day.</p>
          <p className="mt-3">
            <strong>Typical Applications:</strong> Seafood processing (chilling fresh catch), meat and poultry processing, vegetable precooling, dairy temperature control, beverage cooling, concrete cooling in dam and bridge construction, chemical process cooling, and cold chain logistics for temperature-sensitive goods.
          </p>
        </div>
      </div>

      {/* Internal links */}
      <div className="mt-8 pt-6 border-t">
        <h3 className="font-semibold mb-3 text-sm">Related Resources</h3>
        <div className="flex flex-wrap gap-3">
          <Link href="/industries/seafood-processing" className="text-sm text-blue-600 hover:underline">Ice for Seafood Processing</Link>
          <Link href="/industries/food-processing" className="text-sm text-blue-600 hover:underline">Ice for Food Processing</Link>
          <Link href="/industries/cold-chain-logistics" className="text-sm text-blue-600 hover:underline">Ice for Cold Chain</Link>
          <Link href="/industries/concrete-cooling" className="text-sm text-blue-600 hover:underline">Ice for Concrete Cooling</Link>
        </div>
      </div>
    </main>
  )
}
