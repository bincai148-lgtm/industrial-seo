import { MetadataRoute } from "next"
import { getAllMachines, getAllSlugs, getAllIndustrySlugs, getAllBrandSlugs, getAllRegionSlugs } from "@/lib/machines"
import { getAllLandingSlugs } from "@/lib/landing-pages"
import { getFreshWaterEvaporatorSlugs, getSeawaterEvaporatorSlugs } from "@/lib/evaporators"
import { getAllCubeIceMachineSlugs } from "@/lib/cube-ice-machines"
import { getAllCommercialIceMakerSlugs } from "@/lib/commercial-ice-makers"
import { getAllTubeIceMachineSlugs } from "@/lib/tube-ice-machines"
import { getAllBlockIceMachineSlugs } from "@/lib/block-ice-machines"
import { getAllIceBlockMachineSlugs } from "@/lib/ice-block-machines"
import { getAllIceCrusherMachineSlugs } from "@/lib/ice-crusher-machines"
import { categories } from "@/lib/categories"
import { locales } from "@/lib/i18n/locales"
import type { Locale } from "@/lib/i18n/locales"
import blogPosts from "@/data/blog.json"

const baseUrl = "https://industrial-seo.vercel.app"
const now = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage for each locale
    ...locales.map((locale: string) => ({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 1.0,
    })),
    // Machines master page for each locale
    ...locales.map((locale: string) => ({
      url: `${baseUrl}/${locale}/machines`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...categoryPages(),
    ...productPages(),
    ...landingPages(),
    ...industryPages(),
    ...brandPages(),
    ...regionPages(),
    ...comparePages(),
    ...toolPages(),
    ...blogPages(),
  ]
}

function categoryPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...categories.map(cat => ({
        url: `${baseUrl}/${locale}/machines/${cat.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: cat.hasProducts ? 0.8 : 0.6,
      }))
    )
  }
  return entries
}

function productPages(): MetadataRoute.Sitemap {
  const allMachines = getAllMachines()
  const freshWaterSlugs = allMachines.filter(m => !m.name.toLowerCase().includes("seawater")).map(m => m.slug)
  const seawaterSlugs = allMachines.filter(m => m.name.toLowerCase().includes("seawater")).map(m => m.slug)

  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    // Flake ice machine detail pages
    entries.push(
      ...freshWaterSlugs.map(slug => ({
        url: `${baseUrl}/${locale}/machines/flake-ice-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Seawater flake ice machine detail pages
    entries.push(
      ...seawaterSlugs.map(slug => ({
        url: `${baseUrl}/${locale}/machines/seawater-flake-ice-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Cube ice machine detail pages
    entries.push(
      ...getAllCubeIceMachineSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/cube-ice-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Commercial ice maker detail pages
    entries.push(
      ...getAllCommercialIceMakerSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/commercial-ice-maker/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Tube ice machine detail pages
    entries.push(
      ...getAllTubeIceMachineSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/tube-ice-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Block ice machine detail pages
    entries.push(
      ...getAllBlockIceMachineSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/block-ice-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Ice block machine detail pages
    entries.push(
      ...getAllIceBlockMachineSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/ice-block-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Ice crusher machine detail pages
    entries.push(
      ...getAllIceCrusherMachineSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/ice-crusher-machine/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      }))
    )
    // Fresh water evaporator detail pages
    entries.push(
      ...getFreshWaterEvaporatorSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/flake-ice-evaporators/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }))
    )
    // Seawater evaporator detail pages
    entries.push(
      ...getSeawaterEvaporatorSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/machines/seawater-flake-ice-evaporators/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }))
    )
    // Static product pages (no detail route)
    entries.push(
      ...["water-chiller", "rake-type-automatic-ice-storage-room", "screw-ice-delivery-system"].map(slug => ({
        url: `${baseUrl}/${locale}/machines/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))
    )
  }

  return entries
}

function landingPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...getAllLandingSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/ice-machines/${slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    )
  }
  return entries
}

function industryPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...getAllIndustrySlugs().map(slug => ({
        url: `${baseUrl}/${locale}/industries/${slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    )
  }
  return entries
}

function brandPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...getAllBrandSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/brands/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    )
  }
  return entries
}

function regionPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...getAllRegionSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/regions/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))
    )
  }
  return entries
}

function comparePages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      ...getAllSlugs().map(slug => ({
        url: `${baseUrl}/${locale}/compare/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.4,
      }))
    )
  }
  return entries
}

function toolPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      {
        url: `${baseUrl}/${locale}/tools/ice-production-calculator`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      },
      {
        url: `${baseUrl}/${locale}/tools/cooling-load-calculator`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }
    )
  }
  return entries
}

function blogPages(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  for (const locale of locales) {
    entries.push(
      {
        url: `${baseUrl}/${locale}/blog`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }
    )
    entries.push(
      ...blogPosts.map((post) => ({
        url: `${baseUrl}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }))
    )
  }
  return entries
}
