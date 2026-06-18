import { Machine } from "@/lib/types"
import { SITE_URL } from "@/lib/constants"

export function machineToJsonLd(machine: Machine) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": machine.name,
    "description": machine.description,
    "brand": {
      "@type": "Brand",
      "name": "Icesnow"
    },
    "material": machine.evaporator,
    "category": `Industrial ${machine.type} Machine`,
    "additionalProperty": [
      { "@type": "PropertyValue", "name": "Capacity", "value": `${machine.capacity} ${machine.unit}` },
      { "@type": "PropertyValue", "name": "Power", "value": `${machine.power} kW` },
      { "@type": "PropertyValue", "name": "Cooling Method", "value": machine.cooling },
      { "@type": "PropertyValue", "name": "Refrigerant", "value": machine.refrigerant },
      { "@type": "PropertyValue", "name": "Compressor", "value": machine.compressor },
      { "@type": "PropertyValue", "name": "Voltage", "value": machine.voltage },
    ]
  }
}

export function productJsonLd(params: {
  name: string
  description: string
  category: string
  properties: { name: string; value: string }[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": params.name,
    "description": params.description,
    "brand": { "@type": "Brand", "name": "Icesnow" },
    "category": params.category,
    "additionalProperty": params.properties.map(p => ({
      "@type": "PropertyValue", "name": p.name, "value": p.value
    })),
  }
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": item.url
    }))
  }
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Icesnow Ice Machines",
    "url": SITE_URL,
    "logo": `${SITE_URL}/vercel.svg`,
    "description": "Industrial ice machine manufacturer. Flake, tube, block, cube, and commercial ice makers from 0.3 to 50 tons.",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "sales@icesnow.cn",
      "contactType": "sales",
      "availableLanguage": ["English", "Chinese"]
    },
    "sameAs": [
      "https://icesnow.cn"
    ]
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Icesnow Industrial Ice Machines",
    "url": SITE_URL,
    "description": "Industrial ice machine manufacturer. Flake, tube, block, cube, and commercial ice makers from 0.3 to 50 tons daily capacity.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  }
}
