import type { Locale } from './i18n/locales'
import { getAllProducts, type ProductSummary } from "./all-products"
import { getAllIndustries, getAllRegions } from "./machines"

export interface LandingPageData {
  slug: string
  title: string
  description: string
  heading: string
  subheading: string
  products: ProductSummary[]
  type: string
  value: string
}

type ProductFilter = (p: ProductSummary) => boolean

interface PageDefinition {
  slug: string
  title: string
  description: string
  heading: string
  subheading: string
  filter: ProductFilter
  group: string
  value: string
}

const allProducts = getAllProducts()

function slugify(text: string): string {
  return text.toLowerCase().replace(/[\s_&/]+/g, "-").replace(/[^a-z0-9-]/g, "")
}

// ---- Capacity range helpers ----

interface CapacityRange {
  slug: string
  label: string
  min: number
  max: number
  unit: string // "ton" or "kg"
}

const tonRanges: CapacityRange[] = [
  { slug: "under-5-ton", label: "Under 5 Ton", min: 0, max: 5, unit: "ton" },
  { slug: "5-to-10-ton", label: "5 to 10 Ton", min: 5, max: 10, unit: "ton" },
  { slug: "10-to-30-ton", label: "10 to 30 Ton", min: 10, max: Infinity, unit: "ton" },
]

const kgRanges: CapacityRange[] = [
  { slug: "under-100-kg", label: "Under 100 KG", min: 0, max: 100, unit: "kg" },
  { slug: "100-to-300-kg", label: "100 to 300 KG", min: 100, max: 300, unit: "kg" },
  { slug: "300-kg-plus", label: "300 KG Plus", min: 300, max: Infinity, unit: "kg" },
]

const crusherKgRanges: CapacityRange[] = [
  { slug: "under-25-kg", label: "Under 25 KG", min: 0, max: 25, unit: "kg" },
  { slug: "25-to-100-kg", label: "25 to 100 KG", min: 25, max: Infinity, unit: "kg" },
]

function capacityFilter(range: CapacityRange, unitKey: string): ProductFilter {
  return (p: ProductSummary) => {
    const unitOk = unitKey === "kg"
      ? p.unit.toLowerCase().includes("kg")
      : p.unit.toLowerCase().includes("ton")
    return unitOk && p.capacity >= range.min && p.capacity < range.max
  }
}

// ---- Category page generators ----

interface CategoryInfo {
  slug: string          // category slug used in URLs
  name: string          // singular, e.g. "Cube Ice Machine"
  plural: string        // plural, e.g. "Cube Ice Machines"
  capacityUnit: "ton" | "kg"
  kgRanges?: CapacityRange[]  // custom kg ranges if capacityUnit is "kg"
}

const nonFlakeCategories: CategoryInfo[] = [
  { slug: "cube-ice-machine", name: "Cube Ice Machine", plural: "Cube Ice Machines", capacityUnit: "ton" },
  { slug: "tube-ice-machine", name: "Tube Ice Machine", plural: "Tube Ice Machines", capacityUnit: "ton" },
  { slug: "block-ice-machine", name: "Block Ice Machine", plural: "Block Ice Machines", capacityUnit: "ton" },
  { slug: "ice-block-machine", name: "Ice Block Machine", plural: "Ice Block Machines", capacityUnit: "ton" },
  { slug: "commercial-ice-maker", name: "Commercial Ice Maker", plural: "Commercial Ice Makers", capacityUnit: "kg", kgRanges },
  { slug: "ice-crusher-machine", name: "Ice Crusher Machine", plural: "Ice Crusher Machines", capacityUnit: "kg", kgRanges: crusherKgRanges },
]

// ---- Helper: industry pages for a category ----

function industryPagesFor(cat: CategoryInfo): PageDefinition[] {
  const catProducts = allProducts.filter(p => p.categorySlug === cat.slug)
  const activeIndustries = getAllIndustries().filter(ind =>
    catProducts.some(p => p.industry.some(i => i.toLowerCase() === ind.name.toLowerCase()))
  )
  return activeIndustries.map(ind => ({
    slug: `${cat.slug}-for-${ind.slug}`,
    group: "industry",
    value: ind.name,
    title: `${cat.plural} for ${ind.name} | Icesnow`,
    description: `Icesnow ${cat.plural.toLowerCase()} for ${ind.name.toLowerCase()}. Reliable ${cat.name.toLowerCase()} solutions designed to meet the specific requirements of the ${ind.name.toLowerCase()} industry.`,
    heading: `${cat.plural} for ${ind.name}`,
    subheading: `Industrial ${cat.name.toLowerCase()} solutions for the ${ind.name.toLowerCase()} industry`,
    filter: (p: ProductSummary) =>
      p.categorySlug === cat.slug &&
      p.industry.some(i => i.toLowerCase() === ind.name.toLowerCase()),
  }))
}

// ---- Helper: capacity pages for a category ----

function capacityPagesFor(cat: CategoryInfo): PageDefinition[] {
  const ranges = cat.capacityUnit === "kg" ? (cat.kgRanges ?? kgRanges) : tonRanges
  return ranges.map(r => ({
    slug: `${r.slug}-${cat.slug}`,
    group: "capacity",
    value: r.label,
    title: `${r.label} ${cat.plural} | Icesnow`,
    description: `Icesnow ${cat.plural.toLowerCase()} in the ${r.label.toLowerCase()} range. Suitable for businesses requiring ${r.label.toLowerCase()} daily ${cat.name.toLowerCase()} production.`,
    heading: `${r.label} ${cat.plural}`,
    subheading: `${r.label} capacity ${cat.name.toLowerCase()}s for reliable ice production`,
    filter: (p: ProductSummary) =>
      p.categorySlug === cat.slug &&
      p.capacity >= r.min && p.capacity < r.max &&
      (cat.capacityUnit === "kg"
        ? p.unit.toLowerCase().includes("kg")
        : p.unit.toLowerCase().includes("ton")),
  }))
}

// ---- Helper: region pages for a category ----

function regionPagesFor(cat: CategoryInfo): PageDefinition[] {
  const catProducts = allProducts.filter(p => p.categorySlug === cat.slug)
  const activeRegions = getAllRegions().filter(reg =>
    catProducts.some(p => p.popularRegions.some(r => r.toLowerCase() === reg.name.toLowerCase()))
  )
  return activeRegions.map(reg => ({
    slug: `${cat.slug}-in-${reg.slug}`,
    group: "region",
    value: reg.name,
    title: `${cat.plural} for ${reg.name} | Icesnow`,
    description: `Icesnow ${cat.plural.toLowerCase()} available in ${reg.name}. Reliable ${cat.name.toLowerCase()} solutions for the ${reg.name} market across various industries.`,
    heading: `${cat.plural} for ${reg.name}`,
    subheading: `Industrial ${cat.name.toLowerCase()} solutions for the ${reg.name} market`,
    filter: (p: ProductSummary) =>
      p.categorySlug === cat.slug &&
      p.popularRegions.some(r => r.toLowerCase() === reg.name.toLowerCase()),
  }))
}

// ---- Helper: compressor brand pages for a category ----

function compressorPagesFor(cat: CategoryInfo): PageDefinition[] {
  const catProducts = allProducts.filter(p => p.categorySlug === cat.slug)
  const activeBrands = [...new Set(catProducts.map(p => p.compressorBrand).filter((b): b is string => !!b && b !== "Icesnow"))]
  return activeBrands.map(brand => {
    const brandSlug = brand.toLowerCase().replace(/[/\s]+/g, "-")
    return {
      slug: `${brandSlug}-compressor-${cat.slug}`,
      group: "compressor",
      value: brand,
      title: `${brand} Compressor ${cat.plural} | Icesnow`,
      description: `Icesnow ${cat.plural.toLowerCase()} with ${brand} compressors. Reliable ${brand} compressor technology for ${cat.name.toLowerCase()} production applications.`,
      heading: `${brand} Compressor ${cat.plural}`,
      subheading: `${brand} compressor technology for ${cat.name.toLowerCase()} production`,
      filter: (p: ProductSummary) =>
        p.categorySlug === cat.slug &&
        p.compressorBrand?.toLowerCase() === brand.toLowerCase(),
    }
  })
}

// ---- Existing flake ice machine definitions (unchanged logic) ----

const machines = (() => {
  // For backward compatibility, get flake products
  const flakeProducts = allProducts.filter(p =>
    p.categorySlug === "flake-ice-machine" || p.categorySlug === "seawater-flake-ice-machine"
  )

  function isSeawater(p: ProductSummary): boolean {
    return p.name.toLowerCase().includes("seawater")
  }

  const coolingPages: PageDefinition[] = [
    { slug: "air-cooled-flake-ice-machine", group: "cooling", value: "Air Cooling", title: "Air Cooled Flake Ice Machines | Icesnow", description: "Browse Icesnow air cooled flake ice machines. Energy-efficient and compact designs ideal for moderate climates in seafood, fishery, and cold chain applications.", heading: "Air Cooled Flake Ice Machines", subheading: "Energy-efficient air cooled designs for moderate climate operations", filter: m => m.cooling === "Air Cooling" && !isSeawater(m) },
    { slug: "water-cooled-flake-ice-machine", group: "cooling", value: "Water Cooling", title: "Water Cooled Flake Ice Machines | Icesnow", description: "Browse Icesnow water cooled flake ice machines. Stable performance in high-temperature environments for industrial fishery, food processing, and cold storage applications.", heading: "Water Cooled Flake Ice Machines", subheading: "High-capacity water cooled systems for demanding environments", filter: m => m.cooling === "Water Cooling" && !isSeawater(m) },
  ]

  const compressorPages: PageDefinition[] = [
    { slug: "panasonic-compressor-flake-ice-machine", group: "compressor", value: "Panasonic", title: "Panasonic Compressor Flake Ice Machines | Icesnow", description: "Icesnow flake ice machines with Panasonic compressors. Compact and energy-efficient for small-scale commercial ice production from 0.3 ton daily.", heading: "Panasonic Compressor Flake Ice Machines", subheading: "Compact efficiency with Japanese compressor technology", filter: m => m.compressorBrand === "Panasonic" },
    { slug: "danfoss-compressor-flake-ice-machine", group: "compressor", value: "Danfoss", title: "Danfoss Compressor Flake Ice Machines | Icesnow", description: "Icesnow flake ice machines with Danfoss compressors. Reliable Danish compressor technology for medium-small ice production from 0.5 to 2.5 tons daily.", heading: "Danfoss Compressor Flake Ice Machines", subheading: "Reliable Danish compressor technology for mid-range production", filter: m => m.compressorBrand === "Danfoss" },
    { slug: "bitzer-compressor-flake-ice-machine", group: "compressor", value: "Bitzer", title: "Bitzer Compressor Flake Ice Machines | Icesnow", description: "Icesnow flake ice machines with Bitzer compressors. Industrial-grade German compressor technology for medium to large ice production from 3 to 50 tons daily.", heading: "Bitzer Compressor Flake Ice Machines", subheading: "Industrial-grade German engineering for demanding operations", filter: m => m.compressorBrand === "Bitzer" },
    { slug: "hanbell-compressor-flake-ice-machine", group: "compressor", value: "Hanbell", title: "Hanbell Compressor Flake Ice Machines | Icesnow", description: "Icesnow flake ice machines with Hanbell screw compressors. High-efficiency Chinese compressor technology for large-scale industrial ice production from 10 to 50 tons daily.", heading: "Hanbell Compressor Flake Ice Machines", subheading: "High-efficiency screw compressor for large-scale production", filter: m => m.compressorBrand === "Hanbell" },
  ]

  const industryPages: PageDefinition[] = getAllIndustries()
    .filter(ind => flakeProducts.some(m => m.industry.some(i => i.toLowerCase() === ind.name.toLowerCase())))
    .map(ind => ({
      slug: `flake-ice-machine-for-${ind.slug}`,
      group: "industry",
      value: ind.name,
      title: `Flake Ice Machines for ${ind.name} | Icesnow`,
      description: `Icesnow flake ice machines for ${ind.name.toLowerCase()}. Reliable ice production solutions designed to meet the specific requirements of the ${ind.name.toLowerCase()} industry.`,
      heading: `Flake Ice Machines for ${ind.name}`,
      subheading: `Specialized ice production solutions for the ${ind.name.toLowerCase()} industry`,
      filter: (m: ProductSummary) =>
        !isSeawater(m) && m.industry.some(i => i.toLowerCase() === ind.name.toLowerCase()),
    }))

  const applicationPages: PageDefinition[] = [
    { slug: "seawater-flake-ice-machine", group: "application", value: "Seawater", title: "Seawater Flake Ice Machines | Icesnow", description: "Icesnow seawater flake ice machines with titanium evaporators for corrosion-resistant ice production directly from seawater. Ideal for fishing vessels, fishery ports, and marine applications.", heading: "Seawater Flake Ice Machines", subheading: "Titanium evaporator seawater ice makers for marine applications", filter: isSeawater },
    { slug: "fresh-water-flake-ice-machine", group: "application", value: "Fresh Water", title: "Fresh Water Flake Ice Machines | Icesnow", description: "Icesnow fresh water flake ice machines for standard commercial and industrial ice production. Suitable for food processing, cold chain logistics, and general industrial cooling.", heading: "Fresh Water Flake Ice Machines", subheading: "Versatile fresh water ice makers for commercial and industrial use", filter: m => !isSeawater(m) },
  ]

  const capacityRanges: CapacityRange[] = [
    { slug: "under-5-ton", label: "Under 5 Ton", min: 0, max: 5, unit: "ton" },
    { slug: "5-to-10-ton", label: "5 to 10 Ton", min: 5, max: 10, unit: "ton" },
    { slug: "10-to-20-ton", label: "10 to 20 Ton", min: 10, max: 20, unit: "ton" },
    { slug: "20-to-50-ton", label: "20 to 50 Ton", min: 20, max: Infinity, unit: "ton" },
  ]

  const capacityPages: PageDefinition[] = capacityRanges.map(r => ({
    slug: `${r.slug}-flake-ice-machine`,
    group: "capacity",
    value: r.label,
    title: `${r.label} Flake Ice Machines | Icesnow`,
    description: `Icesnow flake ice machines in the ${r.label.toLowerCase()} range. Suitable for businesses requiring ${r.label.toLowerCase()} daily ice production for commercial and industrial applications.`,
    heading: `${r.label} Flake Ice Machines`,
    subheading: `${r.label} capacity flake ice makers for reliable production`,
    filter: (m: ProductSummary) =>
      !isSeawater(m) && m.capacity >= r.min && m.capacity < r.max,
  }))

  const regionPages: PageDefinition[] = getAllRegions()
    .filter(reg => flakeProducts.some(m => m.popularRegions.some(r => r.toLowerCase() === reg.name.toLowerCase())))
    .map(reg => ({
      slug: `flake-ice-machine-in-${reg.slug}`,
      group: "region",
      value: reg.name,
      title: `Flake Ice Machines for ${reg.name} | Icesnow`,
      description: `Icesnow flake ice machines available in ${reg.name}. Reliable industrial ice production solutions tailored to the ${reg.name} market for fishery, food processing, and cold chain applications.`,
      heading: `Flake Ice Machines for ${reg.name}`,
      subheading: `Industrial ice production solutions for the ${reg.name} market`,
      filter: (m: ProductSummary) =>
        !isSeawater(m) && m.popularRegions.some(r => r.toLowerCase() === reg.name.toLowerCase()),
    }))

  return [
    ...coolingPages,
    ...compressorPages,
    ...industryPages,
    ...applicationPages,
    ...capacityPages,
    ...regionPages,
  ]
})()

// ---- Generate non-flake definitions ----

const nonFlakeDefinitions: PageDefinition[] = nonFlakeCategories.flatMap(cat => [
  ...industryPagesFor(cat),
  ...capacityPagesFor(cat),
  ...regionPagesFor(cat),
  ...compressorPagesFor(cat),
])

// ---- Combine all ----

const allDefinitions: PageDefinition[] = [
  ...machines,
  ...nonFlakeDefinitions,
]

// Remove duplicate slugs (if any)
const seen = new Set<string>()
const uniqueDefinitions = allDefinitions.filter(d => {
  if (seen.has(d.slug)) return false
  seen.add(d.slug)
  return true
})

// ---- Public API ----

export function getAllLandingSlugs(): string[] {
  return uniqueDefinitions
    .map(d => ({ def: d, count: allProducts.filter(d.filter).length }))
    .filter(x => x.count > 0)
    .map(x => x.def.slug)
}

function loadLandingPageLocale(slug: string, locale: Locale): Partial<Pick<LandingPageData, 'title' | 'description' | 'heading' | 'subheading'>> | null {
  if (locale === 'en') return null
  try {
    const data = require(`../content/${locale}/landing-pages.json`)
    if (data && data[slug]) {
      return {
        title: data[slug].title,
        description: data[slug].description,
        heading: data[slug].heading,
        subheading: data[slug].subheading,
      }
    }
  } catch {
    // File not found, fall through
  }
  return null
}

export function getLandingPageData(slug: string, locale: Locale = 'en'): LandingPageData | null {
  const def = uniqueDefinitions.find(d => d.slug === slug)
  if (!def) return null
  const matched = allProducts.filter(def.filter)
  if (matched.length === 0) return null
  const localeOverrides = loadLandingPageLocale(slug, locale)
  return {
    slug: def.slug,
    title: localeOverrides?.title ?? def.title,
    description: localeOverrides?.description ?? def.description,
    heading: localeOverrides?.heading ?? def.heading,
    subheading: localeOverrides?.subheading ?? def.subheading,
    products: matched,
    type: def.group,
    value: def.value,
  }
}

export function getRelatedLandingPages(currentSlug: string, max = 6, locale: Locale = 'en'): LandingPageData[] {
  const current = uniqueDefinitions.find(d => d.slug === currentSlug)
  if (!current) return []
  return uniqueDefinitions
    .filter(d => d.slug !== currentSlug && d.group !== current.group)
    .map(d => getLandingPageData(d.slug, locale))
    .filter((p): p is LandingPageData => p !== null)
    .slice(0, max)
}

export function getAllLandingPageData(locale: Locale = 'en'): LandingPageData[] {
  return uniqueDefinitions
    .map(d => getLandingPageData(d.slug, locale))
    .filter((p): p is LandingPageData => p !== null)
}
