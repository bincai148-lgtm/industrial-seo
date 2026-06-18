import rawMachines from "@/data/machines.json"
import rawIndustries from "@/data/industries.json"
import rawBrands from "@/data/brands.json"
import rawRegions from "@/data/regions.json"
import { Machine, Industry, Brand, Region } from "./types"

export type { Machine, Industry, Brand, Region }

const machines = rawMachines as Machine[]
const industries = rawIndustries as Industry[]
const brands = rawBrands as Brand[]
const regions = rawRegions as Region[]

// ---- Machines ----
export function getAllMachines(): Machine[] {
  return machines
}

export function getMachineBySlug(slug: string): Machine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getMachinesByType(type: string): Machine[] {
  return machines.filter(m => m.type === type)
}

export function getAllMachineTypes(): string[] {
  return [...new Set(machines.map(m => m.type))]
}

// ---- Industries ----
export function getAllIndustries(): Industry[] {
  return industries
}

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find(i => i.slug === slug)
}

export function getAllIndustrySlugs(): string[] {
  return industries.map(i => i.slug)
}

export function getIndustrySlugByName(name: string): string | undefined {
  const found = industries.find(i => i.name.toLowerCase() === name.toLowerCase())
  return found?.slug
}

export function getMachinesByIndustry(industrySlug: string): Machine[] {
  const industry = industries.find(i => i.slug === industrySlug)
  if (!industry) return []
  return machines.filter(m =>
    m.industry.some(i => i.toLowerCase() === industry.name.toLowerCase())
  )
}

// ---- Brands ----
export function getAllBrands(): Brand[] {
  return brands
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find(b => b.slug === slug)
}

export function getAllBrandSlugs(): string[] {
  return brands.map(b => b.slug)
}

export function getMachinesByBrand(brandSlug: string): Machine[] {
  const brand = brands.find(b => b.slug === brandSlug)
  if (!brand) return []
  return machines.filter(m =>
    m.brand.toLowerCase() === brand.name.toLowerCase() ||
    (m.compressorBrand && m.compressorBrand.toLowerCase() === brand.name.toLowerCase())
  )
}

// ---- Regions ----
export function getAllRegions(): Region[] {
  return regions
}

export function getRegionBySlug(slug: string): Region | undefined {
  return regions.find(r => r.slug === slug)
}

export function getAllRegionSlugs(): string[] {
  return regions.map(r => r.slug)
}

export function getMachinesByRegion(regionSlug: string): Machine[] {
  const region = regions.find(r => r.slug === regionSlug)
  if (!region) return []
  return machines.filter(m =>
    m.popularRegions.some(r => r.toLowerCase() === region.name.toLowerCase())
  )
}

// ---- Water Type Helpers ----
export function isSeawaterMachine(machine: Machine): boolean {
  return machine.name.toLowerCase().includes("seawater")
}

export function getMachineCategoryPath(machine: Machine): string {
  const category = isSeawaterMachine(machine)
    ? "seawater-flake-ice-machine"
    : "flake-ice-machine"
  return `/machines/${category}/${machine.slug}`
}

// ---- Related / Cross-linking ----
export function getRelatedMachines(machine: Machine, limit = 4): Machine[] {
  return machines
    .filter(m =>
      m.slug !== machine.slug &&
      m.industry.some(i => machine.industry.includes(i))
    )
    .slice(0, limit)
}

export function getMachinesByPriceRange(_min: number, _max: number): Machine[] {
  return machines.filter(m => {
    const price = Number(m.price)
    if (isNaN(price)) return false
    return price >= _min && price <= _max
  })
}
