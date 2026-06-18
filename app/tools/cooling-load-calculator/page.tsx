"use client"

import { useState } from "react"
import Link from "next/link"
import Breadcrumb from "@/components/Breadcrumb"

export const revalidate = 86400

type Result = {
  totalLoadkW: number
  totalLoadWithSafety: number
  recommendedTypes: string[]
  breakdown: Record<string, string>
  roomVolume: number
}

const insulationOptions = [
  { value: "poor", label: "Poor - Thin insulation" },
  { value: "standard", label: "Standard - 75mm polyurethane" },
  { value: "good", label: "Good - 100mm polyurethane" },
  { value: "excellent", label: "Excellent - 150mm+ polyurethane" },
]

export default function CoolingLoadCalculator() {
  const [length, setLength] = useState(5)
  const [width, setWidth] = useState(4)
  const [height, setHeight] = useState(3)
  const [ambientTemp, setAmbientTemp] = useState(35)
  const [targetTemp, setTargetTemp] = useState(5)
  const [insulation, setInsulation] = useState("standard")
  const [people, setPeople] = useState(0)
  const [equipmentPower, setEquipmentPower] = useState(0)
  const [airChanges, setAirChanges] = useState(2)
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(false)

  async function calculate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/calculate/cooling-load", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ length, width, height, ambientTemp, targetTemp, insulation, people, equipmentPower, airChanges }),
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
        { label: "Cooling Load Calculator" },
      ]} />

      <h1 className="text-4xl font-bold mb-2">Cooling Load Calculator</h1>
      <p className="text-lg text-gray-600 mb-8">
        Calculate the cooling capacity needed for your cold room or ice storage facility.
      </p>

      {/* SEO introduction content */}
      <div className="prose max-w-none text-gray-600 mb-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Why Calculate Your Cold Room Cooling Load?</h2>
        <p className="text-sm leading-relaxed mb-3">
          Properly sizing the cooling capacity for your cold storage room or ice storage facility is essential for maintaining product quality and energy efficiency. An undersized system will struggle to maintain temperature, while an oversized system wastes capital and energy. This cooling load calculator helps you determine the exact refrigeration capacity you need.
        </p>
        <p className="text-sm leading-relaxed mb-3">
          The calculation considers four key factors: <strong>transmission load</strong> (heat entering through walls, ceiling and floor), <strong>air change load</strong> (warm air entering through door openings), <strong>internal heat gains</strong> (from people, lighting, and equipment), and <strong>product load</strong>. A 20% safety factor is automatically applied to ensure adequate capacity for peak conditions.
        </p>
        <p className="text-sm leading-relaxed">
          Once you know your required cooling capacity, browse our selection of <Link href="/machines" className="text-blue-600 hover:underline">industrial ice machines</Link> or use the <Link href="/tools/ice-production-calculator" className="text-blue-600 hover:underline">Ice Production Calculator</Link> to size your ice production equipment.
        </p>
      </div>

      <form onSubmit={calculate} className="border rounded-xl p-6 bg-white space-y-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Length (m)</label>
            <input type="number" value={length} onChange={e => setLength(Number(e.target.value))}
              min={1} max={100} step={0.5}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Width (m)</label>
            <input type="number" value={width} onChange={e => setWidth(Number(e.target.value))}
              min={1} max={100} step={0.5}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Height (m)</label>
            <input type="number" value={height} onChange={e => setHeight(Number(e.target.value))}
              min={1} max={20} step={0.5}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Ambient Temperature (°C)</label>
            <input type="number" value={ambientTemp} onChange={e => setAmbientTemp(Number(e.target.value))}
              min={0} max={60}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Target Temperature (°C)</label>
            <input type="number" value={targetTemp} onChange={e => setTargetTemp(Number(e.target.value))}
              min={-30} max={30}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Insulation Type</label>
            <select value={insulation} onChange={e => setInsulation(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm">
              {insulationOptions.map(io => (
                <option key={io.value} value={io.value}>{io.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">People Inside</label>
            <input type="number" value={people} onChange={e => setPeople(Number(e.target.value))}
              min={0} max={100}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Equipment Power (W)</label>
            <input type="number" value={equipmentPower} onChange={e => setEquipmentPower(Number(e.target.value))}
              min={0} max={100000}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Air Changes (per hour)</label>
            <input type="number" value={airChanges} onChange={e => setAirChanges(Number(e.target.value))}
              min={0} max={20} step={0.5}
              className="w-full border rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50">
          {loading ? "Calculating..." : "Calculate Cooling Load"}
        </button>
      </form>

      {result && (
        <div className="border rounded-xl p-6 bg-green-50">
          <h2 className="text-2xl font-bold mb-4">Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Total Cooling Load</p>
              <p className="text-3xl font-bold text-blue-600">{result.totalLoadWithSafety} kW</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Room Volume</p>
              <p className="text-3xl font-bold">{result.roomVolume} m³</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <p className="text-sm text-gray-500">Base Load (no safety)</p>
              <p className="text-3xl font-bold">{result.totalLoadkW} kW</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border mb-4">
            <h3 className="font-semibold mb-2">Load Breakdown</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              {Object.entries(result.breakdown).map(([key, val]) => (
                <div key={key}>
                  <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                  <p className="font-semibold">{val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border mb-6">
            <h3 className="font-semibold mb-2">Recommended Ice Machine Types</h3>
            <div className="flex flex-wrap gap-2">
              {result.recommendedTypes.map((type: string) => (
                <span key={type} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{type}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/machines" className="text-blue-600 hover:underline font-medium">
              Browse Matching Machines →
            </Link>
            <Link href="/tools/ice-production-calculator" className="text-blue-600 hover:underline font-medium">
              Ice Production Calculator →
            </Link>
          </div>
        </div>
      )}

      {/* Machine recommendations section */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Match Your Results to the Right Equipment</h2>
        <p className="text-gray-600 mb-4 text-sm">
          Based on your calculated cooling load, here are the most relevant machine categories:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/machines/flake-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Flake Ice Machines</h3>
            <p className="text-sm text-gray-600">0.3–50 tons/day. Ideal for rapid cooling in seafood, fishery, and food processing.</p>
          </Link>
          <Link href="/machines/cube-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Cube Ice Machines</h3>
            <p className="text-sm text-gray-600">2–30 tons/day. Clear, slow-melting ice ideal for beverage and hospitality.</p>
          </Link>
          <Link href="/machines/tube-ice-machine" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Tube Ice Machines</h3>
            <p className="text-sm text-gray-600">1–30 tons/day. Cylindrical ice for food processing and concrete cooling.</p>
          </Link>
          <Link href="/machines/water-chiller" className="border rounded-xl p-5 hover:shadow-md transition-shadow bg-white block">
            <h3 className="font-semibold mb-1">Water Chillers</h3>
            <p className="text-sm text-gray-600">Industrial process cooling for cold rooms, HVAC, and manufacturing.</p>
          </Link>
        </div>
      </div>

      <div className="mt-12 border-t pt-8">
        <h2 className="text-xl font-bold mb-3">How Cooling Load Is Calculated</h2>
        <div className="text-sm text-gray-600 space-y-2">
          <p>Total cooling load = <strong>Transmission Load + Air Change Load + Internal Heat Gains</strong></p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Transmission</strong>: Heat entering through walls, ceiling and floor based on surface area, insulation U-value and temperature difference</li>
            <li><strong>Air Changes</strong>: Heat from warm air entering through door openings and infiltration</li>
            <li><strong>Internal Gains</strong>: Heat from people, lighting and equipment inside the cold room</li>
          </ul>
          <p>A 20% safety factor is added to ensure adequate cooling capacity.</p>
          <p className="mt-3">
            <strong>Common Applications:</strong> Cold storage warehouses, ice storage rooms, food processing chillers, fishery cold rooms, supermarket冷藏 storage, cold chain logistics hubs, and industrial process cooling.
          </p>
        </div>
      </div>

      {/* Internal links */}
      <div className="mt-8 pt-6 border-t">
        <h3 className="font-semibold mb-3 text-sm">Related Resources</h3>
        <div className="flex flex-wrap gap-3">
          <Link href="/industries/cold-chain-logistics" className="text-sm text-blue-600 hover:underline">Ice for Cold Chain Logistics</Link>
          <Link href="/industries/seafood-processing" className="text-sm text-blue-600 hover:underline">Ice for Seafood Processing</Link>
          <Link href="/industries/food-processing" className="text-sm text-blue-600 hover:underline">Ice for Food Processing</Link>
          <Link href="/machines/flake-ice-machine" className="text-sm text-blue-600 hover:underline">Browse Flake Ice Machines</Link>
        </div>
      </div>
    </main>
  )
}
