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
import blogPosts from "@/data/blog.json"

const baseUrl = "https://industrial-seo.vercel.app"
const now = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/machines`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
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
  return categories.map(cat => ({
    url: `${baseUrl}/machines/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: cat.hasProducts ? 0.8 : 0.6,
  }))
}

function productPages(): MetadataRoute.Sitemap {
  const allMachines = getAllMachines()
  const freshWaterSlugs = allMachines.filter(m => !m.name.toLowerCase().includes("seawater")).map(m => m.slug)
  const seawaterSlugs = allMachines.filter(m => m.name.toLowerCase().includes("seawater")).map(m => m.slug)

  return [
    ...freshWaterSlugs.map(slug => ({
      url: `${baseUrl}/machines/flake-ice-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...seawaterSlugs.map(slug => ({
      url: `${baseUrl}/machines/seawater-flake-ice-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllCubeIceMachineSlugs().map(slug => ({
      url: `${baseUrl}/machines/cube-ice-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllCommercialIceMakerSlugs().map(slug => ({
      url: `${baseUrl}/machines/commercial-ice-maker/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllTubeIceMachineSlugs().map(slug => ({
      url: `${baseUrl}/machines/tube-ice-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllBlockIceMachineSlugs().map(slug => ({
      url: `${baseUrl}/machines/block-ice-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllIceBlockMachineSlugs().map(slug => ({
      url: `${baseUrl}/machines/ice-block-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getAllIceCrusherMachineSlugs().map(slug => ({
      url: `${baseUrl}/machines/ice-crusher-machine/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...getFreshWaterEvaporatorSlugs().map(slug => ({
      url: `${baseUrl}/machines/flake-ice-evaporators/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getSeawaterEvaporatorSlugs().map(slug => ({
      url: `${baseUrl}/machines/seawater-flake-ice-evaporators/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Static product pages (no detail route)
    ...["water-chiller", "rake-type-automatic-ice-storage-room", "screw-ice-delivery-system"].map(slug => ({
      url: `${baseUrl}/machines/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ]
}

function landingPages(): MetadataRoute.Sitemap {
  return getAllLandingSlugs().map(slug => ({
    url: `${baseUrl}/ice-machines/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))
}

function industryPages(): MetadataRoute.Sitemap {
  return getAllIndustrySlugs().map(slug => ({
    url: `${baseUrl}/industries/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))
}

function brandPages(): MetadataRoute.Sitemap {
  return getAllBrandSlugs().map(slug => ({
    url: `${baseUrl}/brands/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))
}

function regionPages(): MetadataRoute.Sitemap {
  return getAllRegionSlugs().map(slug => ({
    url: `${baseUrl}/regions/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }))
}

function comparePages(): MetadataRoute.Sitemap {
  return getAllSlugs().map(slug => ({
    url: `${baseUrl}/compare/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }))
}

function toolPages(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/tools/ice-production-calculator`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/tools/cooling-load-calculator`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
  ]
}

function blogPages(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
