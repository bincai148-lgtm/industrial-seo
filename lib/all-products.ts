import { getAllMachines } from "@/lib/machines"
import { getAllCubeIceMachines } from "@/lib/cube-ice-machines"
import { getAllTubeIceMachines } from "@/lib/tube-ice-machines"
import { getAllCommercialIceMakers } from "@/lib/commercial-ice-makers"
import { getAllBlockIceMachines } from "@/lib/block-ice-machines"
import { getAllIceBlockMachines } from "@/lib/ice-block-machines"
import { getAllIceCrusherMachines } from "@/lib/ice-crusher-machines"
import type { Machine } from "@/lib/types"

export interface ProductSummary {
  slug: string
  name: string
  type: string
  capacity: number
  unit: string
  power: number
  cooling: string
  refrigerant: string
  brand: string
  compressorBrand?: string
  description: string
  industry: string[]
  popularRegions: string[]
  categorySlug: string
}

function flatten() {
  const all: ProductSummary[] = []

  // Flake ice machines (fresh water + seawater)
  for (const m of getAllMachines()) {
    const cat = m.name.toLowerCase().includes("seawater")
      ? "seawater-flake-ice-machine"
      : "flake-ice-machine"
    all.push(machineToSummary(m, cat))
  }

  // Cube ice machines
  for (const m of getAllCubeIceMachines()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Cube Ice",
      capacity: m.capacity,
      unit: "Ton/24H",
      power: m.totalPower,
      cooling: m.coolingMode,
      refrigerant: m.refrigerant,
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      compressorBrand: m.compressorBrand,
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "cube-ice-machine",
    })
  }

  // Tube ice machines
  for (const m of getAllTubeIceMachines()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Tube Ice",
      capacity: m.capacity,
      unit: "Ton/24H",
      power: m.totalPower,
      cooling: m.coolingMode,
      refrigerant: m.refrigerant,
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      compressorBrand: m.compressorBrand,
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "tube-ice-machine",
    })
  }

  // Commercial ice makers
  for (const m of getAllCommercialIceMakers()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Commercial Ice",
      capacity: m.capacity,
      unit: m.unit,
      power: Math.round(m.power / 1000), // convert W to kW
      cooling: m.coolingMode,
      refrigerant: "-",
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "commercial-ice-maker",
    })
  }

  // Block ice machines (direct cooling)
  for (const m of getAllBlockIceMachines()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Block Ice",
      capacity: m.capacity,
      unit: "Ton/24H",
      power: m.totalPower,
      cooling: m.coolingWay,
      refrigerant: "R404A/R22/R507",
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      compressorBrand: m.compressorBrand,
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "block-ice-machine",
    })
  }

  // Ice block machines
  for (const m of getAllIceBlockMachines()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Ice Block",
      capacity: m.capacity,
      unit: "Ton/24H",
      power: m.compressorPower,
      cooling: m.coolingWay,
      refrigerant: "-",
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      compressorBrand: m.compressorBrand,
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "ice-block-machine",
    })
  }

  // Ice crusher machines
  for (const m of getAllIceCrusherMachines()) {
    all.push({
      slug: m.slug,
      name: m.name,
      type: "Ice Crusher",
      capacity: m.capacity,
      unit: m.unit,
      power: m.motorPower,
      cooling: "-",
      refrigerant: "-",
      brand: (m as unknown as Record<string, unknown>).brand as string || "Icesnow",
      description: m.description,
      industry: (m as unknown as Record<string, unknown>).industry as string[] || [],
      popularRegions: (m as unknown as Record<string, unknown>).popularRegions as string[] || [],
      categorySlug: "ice-crusher-machine",
    })
  }

  return all
}

function machineToSummary(m: Machine, categorySlug: string): ProductSummary {
  return {
    slug: m.slug,
    name: m.name,
    type: m.type,
    capacity: m.capacity,
    unit: m.unit,
    power: m.power,
    cooling: m.cooling,
    refrigerant: m.refrigerant,
    brand: m.brand,
    compressorBrand: m.compressorBrand,
    description: m.description,
    industry: m.industry,
    popularRegions: m.popularRegions,
    categorySlug,
  }
}

const allProducts = flatten()

export function getAllProducts(): ProductSummary[] {
  return allProducts
}

// ---- Industry queries ----
export function getProductsByIndustry(industrySlug: string): ProductSummary[] {
  const { industries } = getIndustryNameLookup()
  const name = industries[industrySlug]
  if (!name) return []
  return allProducts.filter(p =>
    p.industry.some(i => i.toLowerCase() === name.toLowerCase())
  )
}

// ---- Brand queries ----
export function getProductsByBrand(brandSlug: string): ProductSummary[] {
  const { brands } = getBrandNameLookup()
  const name = brands[brandSlug]
  if (!name) return []
  return allProducts.filter(p =>
    p.brand.toLowerCase() === name.toLowerCase() ||
    (p.compressorBrand && p.compressorBrand.toLowerCase() === name.toLowerCase())
  )
}

// ---- Region queries ----
export function getProductsByRegion(regionSlug: string): ProductSummary[] {
  const { regions } = getRegionNameLookup()
  const name = regions[regionSlug]
  if (!name) return []
  return allProducts.filter(p =>
    p.popularRegions.some(r => r.toLowerCase() === name.toLowerCase())
  )
}

// ---- Name lookups (avoid circular imports) ----
let cachedIndustries: Record<string, string> | null = null
let cachedBrands: Record<string, string> | null = null
let cachedRegions: Record<string, string> | null = null

function getIndustryNameLookup() {
  if (!cachedIndustries) {
    const raw = require("@/data/industries.json") as { slug: string; name: string }[]
    cachedIndustries = Object.fromEntries(raw.map(i => [i.slug, i.name]))
  }
  return { industries: cachedIndustries }
}

function getBrandNameLookup() {
  if (!cachedBrands) {
    const raw = require("@/data/brands.json") as { slug: string; name: string }[]
    cachedBrands = Object.fromEntries(raw.map(b => [b.slug, b.name]))
  }
  return { brands: cachedBrands }
}

function getRegionNameLookup() {
  if (!cachedRegions) {
    const raw = require("@/data/regions.json") as { slug: string; name: string }[]
    cachedRegions = Object.fromEntries(raw.map(r => [r.slug, r.name]))
  }
  return { regions: cachedRegions }
}
