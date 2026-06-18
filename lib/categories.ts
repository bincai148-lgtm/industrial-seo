export interface ProductCategory {
  slug: string
  name: string
  shortName: string
  description: string
  seoDescription: string
  seoTitle: string
  color: string
  hasProducts: boolean
  productCount?: number
}

export const categories: ProductCategory[] = [
  {
    slug: "flake-ice-machine",
    name: "Flake Ice Machines",
    shortName: "Flake Ice",
    description: "Fresh water flake ice machines from 0.3 to 50 tons. Ideal for seafood, food processing, cold chain, and industrial applications. Energy-efficient, food-grade ice production.",
    seoDescription: "Browse Icesnow fresh water flake ice machines from 0.3 to 50 tons. Reliable, energy-efficient flake ice makers for food processing, cold chain, and industrial cooling.",
    seoTitle: "Icesnow Flake Ice Machines | Fresh Water | 0.3-50 Ton",
    color: "blue",
    hasProducts: true,
    productCount: 18,
  },
  {
    slug: "seawater-flake-ice-machine",
    name: "Seawater Flake Ice Machines",
    shortName: "Seawater Flake",
    description: "Corrosion-resistant seawater flake ice machines from 1 to 50 tons. Designed for fishing vessels, fishery ports, and marine applications with titanium evaporators.",
    seoDescription: "Browse Icesnow seawater flake ice machines from 1 to 50 tons. Corrosion-resistant design with titanium evaporator for fishing vessels and marine applications.",
    seoTitle: "Icesnow Seawater Flake Ice Machines | 1-50 Ton",
    color: "teal",
    hasProducts: true,
    productCount: 14,
  },
  {
    slug: "flake-ice-evaporators",
    name: "Flake Ice Evaporators",
    shortName: "Evaporators",
    description: "Core freezing components for flake ice machines. From 0.3 to 50 tons with ice falling holes from Φ240 to Φ2381. Compatible with major refrigeration systems.",
    seoDescription: "Browse Icesnow flake ice evaporators from 0.3 to 50 tons. Complete specifications including refrigeration capacity, dimensions, and technical data.",
    seoTitle: "Flake Ice Evaporators | Icesnow Ice Machine Components",
    color: "green",
    hasProducts: true,
    productCount: 18,
  },
  {
    slug: "seawater-flake-ice-evaporators",
    name: "Seawater Flake Ice Evaporators",
    shortName: "Seawater Evap",
    description: "Corrosion-resistant flake ice evaporators designed for seawater ice production. Titanium and anti-corrosion materials for marine and coastal applications.",
    seoDescription: "Icesnow seawater flake ice evaporators built with titanium evaporators for direct seawater ice production. Corrosion-resistant, durable, and reliable.",
    seoTitle: "Seawater Flake Ice Evaporators | Icesnow",
    color: "cyan",
    hasProducts: true,
    productCount: 16,
  },
  {
    slug: "cube-ice-machine",
    name: "Cube Ice Machines",
    shortName: "Cube Ice",
    description: "Industrial cube ice machines for producing clear, hard cube ice. Ideal for beverage cooling, food processing, concrete cooling, and hospitality applications.",
    seoDescription: "Browse Icesnow cube ice machines from 2 to 30 tons. High-efficiency cube ice makers with Bitzer and Hanbell compressors for commercial and industrial use.",
    seoTitle: "Cube Ice Machines | Icesnow Industrial | 2-30 Ton",
    color: "indigo",
    hasProducts: true,
    productCount: 6,
  },
  {
    slug: "commercial-ice-maker",
    name: "Commercial Ice Makers",
    shortName: "Commercial",
    description: "Versatile commercial ice makers from 50 to 1000 kg daily capacity. Ideal for restaurants, hotels, supermarkets, and food service. Integrated and split models available.",
    seoDescription: "Browse Icesnow commercial ice makers from 50 to 1000 kg daily capacity. Compact, reliable ice production for restaurants, hotels, and food service businesses.",
    seoTitle: "Commercial Ice Makers | Icesnow | 50-1000 KG",
    color: "purple",
    hasProducts: true,
    productCount: 12,
  },
  {
    slug: "tube-ice-machine",
    name: "Tube Ice Machines",
    shortName: "Tube Ice",
    description: "Industrial tube ice machines from 1 to 30 tons. Producing clear, cylindrical tube ice for beverage cooling, food processing, and concrete cooling applications.",
    seoDescription: "Browse Icesnow tube ice machines from 1 to 30 tons. High-efficiency tube ice makers with Danfoss, Bitzer, and Hanbell compressors for industrial ice production.",
    seoTitle: "Tube Ice Machines | Icesnow Industrial | 1-30 Ton",
    color: "sky",
    hasProducts: true,
    productCount: 9,
  },
  {
    slug: "block-ice-machine",
    name: "Block Ice Machine",
    shortName: "Block Ice (DC)",
    description: "Direct cooling block ice machine for producing large ice blocks efficiently. From 1 to 30 tons, with Danfoss, Bitzer, and Hanbell compressors for industrial ice production.",
    seoDescription: "Browse Icesnow block ice machines from 1 to 30 tons. Direct cooling block ice machines with Danfoss, Bitzer, and Hanbell compressors for industrial ice production.",
    seoTitle: "Block Ice Machine | Icesnow Industrial | 1-30 Ton",
    color: "amber",
    hasProducts: true,
    productCount: 9,
  },
  {
    slug: "ice-block-machine",
    name: "Ice Block Machines",
    shortName: "Ice Block",
    description: "Industrial ice block machines from 1 to 30 tons. Producing large ice blocks for fishing, cold chain logistics, concrete cooling, and industrial cooling.",
    seoDescription: "Browse Icesnow ice block machines from 1 to 30 tons. Reliable block ice makers for fishing, cold chain, and industrial cooling applications.",
    seoTitle: "Ice Block Machines | Icesnow Industrial | 1-30 Ton",
    color: "orange",
    hasProducts: true,
    productCount: 9,
  },
  {
    slug: "ice-crusher-machine",
    name: "Ice Crusher Machines",
    shortName: "Ice Crusher",
    description: "Industrial ice crushers and crusher machines for processing block ice, tube ice, and cube ice into crushed ice for various applications.",
    seoDescription: "Browse Icesnow ice crusher machines from 10 to 100 kg capacity. Industrial-grade crushers for processing block ice, tube ice, and cube ice into crushed ice.",
    seoTitle: "Ice Crusher Machines | Icesnow Industrial",
    color: "red",
    hasProducts: true,
    productCount: 4,
  },
  {
    slug: "water-chiller",
    name: "Water Chillers",
    shortName: "Water Chiller",
    description: "Industrial water chillers for process cooling, concrete cooling, and specialized industrial refrigeration applications.",
    seoDescription: "Icesnow water chillers for industrial process cooling, concrete cooling, and specialized refrigeration applications.",
    seoTitle: "Water Chillers | Icesnow",
    color: "slate",
    hasProducts: false,
  },
  {
    slug: "rake-type-automatic-ice-storage-room",
    name: "Rake Type Automatic Ice Storage Rooms",
    shortName: "Ice Storage",
    description: "Automatic rake-type ice storage rooms for bulk ice storage and retrieval. Designed for high-volume ice production facilities.",
    seoDescription: "Icesnow rake type automatic ice storage rooms for bulk ice storage and automated retrieval. Ideal for high-volume ice production facilities.",
    seoTitle: "Rake Type Automatic Ice Storage Rooms | Icesnow",
    color: "stone",
    hasProducts: false,
  },
  {
    slug: "screw-ice-delivery-system",
    name: "Screw Ice Delivery Systems",
    shortName: "Ice Delivery",
    description: "Screw conveyor ice delivery systems for automated ice transport from storage to point of use. Custom configurations for different facility layouts.",
    seoDescription: "Icesnow screw ice delivery systems for automated ice transport. Custom conveyor configurations from ice storage to point of use.",
    seoTitle: "Screw Ice Delivery Systems | Icesnow",
    color: "neutral",
    hasProducts: false,
  },
]

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return categories.find(c => c.slug === slug)
}

export function getCategoriesWithProducts(): ProductCategory[] {
  return categories.filter(c => c.hasProducts)
}

export function getCategoriesWithoutProducts(): ProductCategory[] {
  return categories.filter(c => !c.hasProducts)
}
