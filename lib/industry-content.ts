import type { Locale } from './i18n/locales'

export function getIndustryContent(
  industryName: string,
  industrySlug: string,
  machineCount: number,
  locale: Locale = 'en',
): { intro: string[]; faqs: { question: string; answer: string }[] } {
  // Try to load locale-specific content
  if (locale !== 'en') {
    try {
      const localeContent = require(`../content/${locale}/industry-content.json`)
      if (localeContent[industrySlug]) {
        const entry = localeContent[industrySlug]
        return {
          intro: entry.intro || [],
          faqs: entry.faqs || [],
        }
      }
    } catch {
      // Fall through to hardcoded content
    }
  }
  const advice: Record<string, { intro: string[]; faqs: { question: string; answer: string }[] }> = {
    seafood: {
      intro: [
        `In the ${industryName.toLowerCase()} industry, maintaining product freshness from catch to delivery is critical. Ice plays a central role in preserving seafood quality by rapidly lowering the core temperature of fish and shellfish, slowing bacterial growth, and preventing dehydration during transport and storage.`,
        `Icesnow offers a complete range of flake ice machines, seawater flake ice machines, and ice storage systems designed specifically for the demanding conditions of seafood processing. From onboard fishing vessel installations to large-scale processing plant operations, our machines deliver the consistent ice supply needed to maintain cold chain integrity.`,
      ],
      faqs: [
        { question: `What type of ice is best for ${industryName.toLowerCase()}?`, answer: `Flake ice is widely preferred in the ${industryName.toLowerCase()} industry because its irregular shape and large surface area provide rapid cooling and uniform coverage around seafood products. Dry, subcooled flake ice does not clump together, making it easy to handle and apply directly to fresh catch.` },
        { question: `Can ice machines be used on fishing vessels?`, answer: `Yes. Icesnow offers seawater flake ice machines specifically designed for onboard installation. These machines feature titanium evaporators that resist corrosion from seawater, compact footprints for limited vessel space, and the ability to make ice directly from seawater without requiring fresh water supplies.` },
        { question: `How much ice does a seafood processing plant need daily?`, answer: `The ice requirement varies by throughput. A small seafood market may need 0.5-1 ton daily, while a medium processing plant typically requires 3-10 tons. Large-scale seafood export facilities may need 20-50 tons per day. Icesnow machines cover the full range from 0.3 to 50 tons daily capacity.` },
      ],
    },
    fishery: {
      intro: [
        `The fishery industry relies on immediate access to ice to preserve the quality of the catch from the moment it leaves the water. Whether operating offshore fishing vessels or running harbor-side processing facilities, having a reliable on-site ice supply is essential for maintaining market value and meeting food safety standards.`,
        `Icesnow provides flake ice and seawater flake ice machines built for the harsh realities of fishery operations. Our machines are engineered for corrosion resistance, continuous duty cycles, and easy maintenance — ensuring fishing operations never face interruptions in their ice supply.`,
      ],
      faqs: [
        { question: `Why is flake ice preferred in fishery operations?`, answer: `Flake ice provides rapid, uniform cooling around fish, preventing temperature abuse during storage and transport. Its dry, non-clumping nature makes it easy to apply directly to the catch, and it causes less physical damage to fish compared to larger ice forms.` },
        { question: `What capacity ice machine is suitable for a fishing vessel?`, answer: `For small to medium fishing vessels, 1-3 ton seawater flake ice machines are common. Larger factory trawlers and fishing fleets may require 5-10 tons or more. Icesnow offers models from 1 to 50 tons to accommodate vessels and harbor facilities of all sizes.` },
        { question: `What is the difference between seawater and fresh water ice machines?`, answer: `Seawater ice machines use titanium evaporators to resist corrosion when making ice directly from seawater. Fresh water machines use stainless steel evaporators and require a fresh water supply. For onboard fishery use, seawater machines eliminate the need to carry fresh water for ice production.` },
      ],
    },
    "food-processing": {
      intro: [
        `Temperature control is a critical factor in food processing operations. Ice is used for ingredient cooling, temperature regulation during mixing and blending, and end-product preservation. Consistent access to sanitary, food-grade ice helps maintain product quality and compliance with food safety regulations.`,
        `Icesnow's commercial and industrial ice machines serve food processing facilities of all sizes. Our machines feature stainless steel construction, food-grade evaporators, and automated operation to deliver hygienic ice production with minimal labor requirements.`,
      ],
      faqs: [
        { question: `What ice type is commonly used in food processing?`, answer: `Both flake ice and cube ice are used in food processing depending on the application. Flake ice is preferred for rapid cooling and temperature maintenance of ingredients, while cube ice is often used in beverage production and specific cooling processes.` },
        { question: `Are Icesnow ice machines food-safe?`, answer: `Yes. Icesnow ice machines use food-grade stainless steel evaporators (SS304 or SS316) and incorporate automatic water makeup systems with fresh water flushing to ensure hygienic ice production. All materials in contact with ice or water comply with food safety standards.` },
        { question: `What capacity range is suitable for food processing?`, answer: `Small food processing operations may need 1-3 tons daily, while medium to large facilities typically require 5-20 tons. Icesnow offers ice machines from 0.3 to 50 tons capacity to match facilities of any scale.` },
      ],
    },
    logistics: {
      intro: [
        `Cold chain logistics depends on maintaining precise temperature control throughout the transportation and storage of perishable goods. Ice is a primary cooling medium for insulated containers, refrigerated trucks, and cold storage facilities, providing reliable temperature maintenance without reliance on mechanical refrigeration alone.`,
        `Icesnow's industrial ice machines are designed to meet the high-volume ice demands of cold chain operators. Our machines produce the consistent, high-quality ice needed for packing, shipping container pre-cooling, and emergency temperature management.`,
      ],
      faqs: [
        { question: `How is ice used in cold chain logistics?`, answer: `Ice is used in cold chain logistics for packing perishable goods in insulated containers, pre-cooling shipping containers, providing backup cooling during mechanical failures, and maintaining temperature in cold storage facilities. Flake ice is particularly effective due to its high surface area and rapid cooling properties.` },
        { question: `What ice machine capacity is needed for cold chain operations?`, answer: `Cold chain logistics facilities typically need 5-30 tons of daily ice production depending on their throughput. Icesnow offers industrial-grade machines from 3 to 50 tons with water-cooled systems for continuous, high-volume production.` },
        { question: `Do Icesnow machines work in high-ambient temperature environments?`, answer: `Yes. For warm climate cold chain operations, Icesnow offers water-cooled machines that maintain stable performance even at ambient temperatures above 40°C. Air-cooled options are also available for moderate climates.` },
      ],
    },
  }

  const defaultContent = {
    intro: [
      `The ${industryName.toLowerCase()} industry benefits from reliable, on-site ice production to maintain product quality, ensure food safety, and improve operational efficiency. Choosing the right ice machine for your specific application helps reduce costs and streamline daily workflows.`,
      `Icesnow offers ${machineCount} ice machine models suited to the ${industryName.toLowerCase()} industry, ranging from compact commercial units to large-scale industrial systems. Our machines combine energy-efficient operation with durable construction for long-term reliability.`,
    ],
    faqs: [
      { question: `What ice machine is best for the ${industryName.toLowerCase()} industry?`, answer: `The best ice machine depends on your specific application within the ${industryName.toLowerCase()} industry. Flake ice machines are versatile and widely used, while cube, tube, and block ice machines serve specialized applications. Contact Icesnow for a recommendation based on your needs.` },
      { question: `How much ice does a ${industryName.toLowerCase()} business need daily?`, answer: `Daily ice requirements vary by operation size. Small businesses may need 0.5-1 ton, while medium operations require 2-10 tons. Large facilities can need 20 tons or more per day. Icesnow machines cover the full range from 50 kg commercial ice makers to 50-ton industrial systems.` },
      { question: `What is the warranty on Icesnow ice machines?`, answer: `Icesnow ice machines come with 2-5 year warranties depending on the model and capacity. All machines include manufacturer support and access to spare parts through our global distribution network.` },
    ],
  }

  return advice[industrySlug] || defaultContent
}
