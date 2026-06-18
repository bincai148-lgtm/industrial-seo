import type { Locale } from './i18n/locales'
import { pick, pickLocale } from './i18n/content-templates'

export interface ProductContent {
  name: string
  capacity: number
  unit: string
  productType: string
  power: number
  cooling: string
  refrigerant: string
  industry: string[]
  compressorBrand?: string
  dimensions?: string
  weight?: number
  categoryName: string
}

function capacityLabel(cap: number): string {
  if (cap < 1) return "compact"
  if (cap < 3) return "small"
  if (cap < 8) return "medium"
  if (cap < 15) return "large"
  return "industrial-scale"
}

// ---- Why Choose ----
export function getWhyChooseTitle(p: ProductContent, locale: Locale = 'en'): string {
  const titles = [
    `Why Choose the ${p.name}?`,
    `Benefits of the ${p.capacity} ${p.productType} Machine`,
    `${p.capacity} ${p.productType}: Key Advantages`,
    `What Makes the ${p.name} a Smart Choice?`,
    `Top Reasons to Invest in the ${p.name}`,
    `${p.name}: The Ideal ${p.capacity} ${p.productType} Machine`,
    `Why the ${p.name} Stands Out in ${p.industry[0] || "Industrial"} Ice Production`,
    `Key Benefits of Choosing the ${p.name}`,
    `Is the ${p.name} Right for Your Business?`,
    `${p.name} Review: Performance, Efficiency, and Value`,
    `What Sets the ${p.name} Apart from Other ${p.productType} Machines?`,
    `${p.capacity} ${p.productType}: Why It's a Top Choice`,
  ]
  return pickLocale(locale, 'product-why-choose-title', titles, p.name, 0)
}

export function getWhyChooseContent(p: ProductContent, locale: Locale = 'en'): string[] {
  const label = capacityLabel(p.capacity)
  const kwLabel = Number(p.power) > 0 ? `${p.power} kW of power` : "efficient power consumption"
  const kwPerTon = Number(p.power) > 0 && Number(p.capacity) > 0
    ? (Number(p.power) / Number(p.capacity)).toFixed(1)
    : null

  const firstParas = [
    `The ${p.name} delivers ${p.capacity} ${p.unit} of high-quality ${p.productType.toLowerCase()} every 24 hours while consuming ${kwLabel}. This makes it a ${label} solution for businesses requiring consistent, reliable ice production without excessive energy costs.`,
    kwPerTon
      ? `With ${p.capacity} ${p.unit} daily output and ${p.power} kW power consumption (${kwPerTon} kW per unit), the ${p.name} is a ${label} solution for businesses needing dependable ${p.productType.toLowerCase()} production with controlled energy costs.`
      : `Offering ${p.capacity} ${p.unit} of daily ${p.productType.toLowerCase()} production with ${kwLabel}, the ${p.name} is a ${label} choice for operations that prioritize reliable performance.`,
    `The ${p.name} produces ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day using ${kwLabel}. This ${label} design is ideal for businesses that need consistent output without excessive energy overhead.`,
    `The ${p.name} is a ${label} ${p.productType.toLowerCase()} machine engineered to produce ${p.capacity} ${p.unit} daily with ${kwLabel}. It delivers outstanding value for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} operations seeking to balance output with operating expenses.`,
    kwPerTon
      ? `Offering ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day while consuming ${p.power} kW (${kwPerTon} kW per unit), the ${p.name} is a cost-effective solution for businesses in the ${p.industry[0]?.toLowerCase() || "industrial"} sector.`
      : `Offering ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day with ${kwLabel}, the ${p.name} is a cost-effective solution for businesses in the ${p.industry[0]?.toLowerCase() || "industrial"} sector.`,
    `When it comes to reliable ${p.productType.toLowerCase()} production, the ${p.name} delivers ${p.capacity} ${p.unit} daily with ${kwLabel}. The ${kwPerTon ? `${kwPerTon} kW-per-unit ratio places this ${label} machine among the most efficient options` : `efficient design places this ${label} machine among the top choices`} in its capacity class for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications.`,
    `Businesses in ${p.industry.slice(0, 2).join(" and ").toLowerCase()} can count on the ${p.name} for consistent ${p.productType.toLowerCase()} production. With ${p.capacity} ${p.unit} of daily capacity, this ${label} machine balances throughput with operating efficiency.`,
    `The ${p.name} delivers ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} every 24 hours with ${kwLabel}. This performance makes it a smart investment for operations where energy costs directly impact profitability and operational budgets.`,
    `Producing ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} with ${kwLabel}, the ${p.name} is the ideal choice for ${p.industry[0]?.toLowerCase() || "industrial"} businesses focused on total cost of ownership and long-term value.`,
    `The ${p.name} is designed to produce ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day while consuming ${kwLabel}. As a ${label} solution, it fits seamlessly into ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities where space and efficiency are at a premium.`,
    `${kwPerTon
      ? `With an efficiency rating of ${kwPerTon} kW per unit of production, the ${p.name} offers the performance profile that ${p.industry.slice(0, 2).join(" and ").toLowerCase()} professionals demand.`
      : `The ${p.name} offers the performance profile that ${p.industry.slice(0, 2).join(" and ").toLowerCase()} professionals demand, with a focus on reliability and consistent output.`}`,
    `The ${p.name} produces ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day. This ${label} machine is designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} businesses that need consistent output without compromising on energy efficiency and operating costs.`,
  ]
  const paragraphs = [pickLocale(locale, 'product-why-choose-p1', firstParas, p.name, 0)]

  const techParas = [
    `Equipped with ${p.compressorBrand ? `a ${p.compressorBrand} compressor and ` : ""}${p.cooling !== "-" ? `a ${p.cooling.toLowerCase()} system` : "a robust refrigeration system"}, this ${p.productType.toLowerCase()} machine is engineered for demanding commercial and industrial environments. The ${p.refrigerant !== "-" ? `${p.refrigerant} refrigerant provides efficient heat transfer` : "refrigeration system is designed for reliable performance"} and meets environmental standards.`,
    `The ${p.cooling !== "-" ? p.cooling.toLowerCase() + " design" : "robust design"} means this machine maintains stable performance even in challenging operating conditions. Users benefit from reduced maintenance intervals and extended equipment lifespan.`,
    `This model delivers consistent ice production across a wide range of operating conditions. Every component is selected to maximize efficiency while maintaining ice quality standards.`,
    `Built with ${p.compressorBrand ? `a ${p.compressorBrand} compressor and ` : ""}${p.cooling !== "-" ? `a ${p.cooling.toLowerCase()} configuration` : "proven refrigeration technology"}, this ${p.productType.toLowerCase()} machine is designed for durability and consistent operation in commercial settings.`,
    `The ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} in this ${p.productType.toLowerCase()} machine ensures stable ice production regardless of ambient conditions, while the ${p.compressorBrand || "carefully selected"} compressor delivers reliable long-term performance.`,
    `The ${p.compressorBrand || "heavy-duty"} compressor and ${p.cooling !== "-" ? p.cooling.toLowerCase() + " technology" : "advanced refrigeration circuit"} work together in this ${p.productType.toLowerCase()} machine to deliver consistent performance. ${p.refrigerant !== "-" ? `The ${p.refrigerant} refrigerant ensures efficient heat transfer across a wide temperature range.` : "The refrigeration system is optimized for consistent ice quality."}`,
    `This ${p.productType.toLowerCase()} machine is built with ${p.compressorBrand ? `a ${p.compressorBrand} compressor` : "a high-efficiency compressor"} and ${p.cooling !== "-" ? `a ${p.cooling.toLowerCase()} heat rejection system` : "an optimized refrigeration loop"} that together ensure reliable ice production even under sustained heavy use.`,
    `Reliability is engineered into every component of this ${p.productType.toLowerCase()} machine. The ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} maintains optimal operating conditions, while the ${p.compressorBrand || "premium"} compressor delivers consistent performance day after day.`,
    `Designed for continuous operation, this ${p.productType.toLowerCase()} machine features ${p.compressorBrand ? `a ${p.compressorBrand} compressor` : "an efficient compressor"} and ${p.cooling !== "-" ? `a ${p.cooling.toLowerCase()} condenser` : "a high-performance refrigeration system"} that keep ice quality consistent regardless of fluctuations in ambient temperature or load.`,
    `This ${p.productType.toLowerCase()} machine incorporates ${p.cooling !== "-" ? `${p.cooling.toLowerCase()} technology` : "advanced refrigeration technology"} and ${p.compressorBrand ? `a ${p.compressorBrand} compressor` : "a durable compressor"} to deliver efficient, reliable ice production. Every component is selected for performance, durability, and ease of maintenance.`,
    `From the ${p.compressorBrand || "heavy-duty"} compressor to the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"}, this ${p.productType.toLowerCase()} machine is built for longevity and consistent output. ${p.refrigerant !== "-" ? `The ${p.refrigerant} refrigerant provides excellent thermodynamic properties.` : "The system is optimized for reliable operation."}`,
    `The ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} in this ${p.productType.toLowerCase()} machine is engineered to handle demanding commercial environments. Paired with ${p.compressorBrand ? `a ${p.compressorBrand} compressor` : "a high-quality compressor"}, it delivers dependable performance and consistent ${p.productType.toLowerCase()} quality.`,
  ]
  paragraphs.push(pickLocale(locale, 'product-why-choose-tech', techParas, p.name, 1))

  const appParas = [
    `This ${label} ice machine is suitable for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} operations. ${p.dimensions ? `With dimensions of ${p.dimensions} ${p.weight ? `and weighing ${p.weight} kg` : ""}, it fits efficiently into existing facilities.` : ""} Backed by Icesnow quality, it represents a reliable investment for your ice production needs.`,
    `Designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications, this ${label} ${p.productType.toLowerCase()} machine delivers consistent performance day after day.`,
    `Ideal for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, this ${label} ${p.productType.toLowerCase()} machine provides a stable, durable platform for years of reliable service.`,
    `For ${p.industry.slice(0, 2).join(" and ").toLowerCase()} businesses, this ${label} ${p.productType.toLowerCase()} machine offers a practical balance of capacity, footprint, and reliability. It integrates seamlessly into existing workflows with minimal installation complexity.`,
    `This ${label} ${p.productType.toLowerCase()} is well-matched to the demands of ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, providing consistent ice output with straightforward installation and operation.`,
    `The ${p.name} is purpose-built for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications${p.dimensions ? `, with a ${p.dimensions} footprint` : ""}${p.weight ? ` and ${p.weight} kg operating weight` : ""}. It delivers reliable performance backed by Icesnow quality and durability.`,
    `For ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, the ${p.name} offers a practical solution${p.dimensions ? ` measuring ${p.dimensions}` : ""}${p.weight ? ` and weighing ${p.weight} kg` : ""}. This ${label} ${p.productType.toLowerCase()} machine can be deployed with minimal disruption to existing operations.`,
    `The ${p.name} is engineered for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} environments${p.dimensions ? ` with a ${p.dimensions} footprint` : ""}${p.weight ? ` and ${p.weight} kg weight` : ""}. This ${label} ${p.productType.toLowerCase()} machine delivers consistent performance with straightforward installation requirements.`,
    `This ${label} ${p.productType.toLowerCase()} machine is designed specifically for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications${p.dimensions ? `, occupying ${p.dimensions} of floor space` : ""}. It provides a durable platform for years of reliable service with minimal maintenance concerns.`,
    `Businesses in ${p.industry.slice(0, 2).join(" and ").toLowerCase()} will find the ${p.name} a valuable addition to their operations. This ${label} ${p.productType.toLowerCase()} machine${p.dimensions ? ` occupies ${p.dimensions}` : ""} and delivers consistent output for daily production needs.`,
    `Installation of the ${p.name} is designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities${p.dimensions ? `: the unit occupies ${p.dimensions}` : ""}${p.weight ? ` and weighs ${p.weight} kg` : ""}. This ${label} ${p.productType.toLowerCase()} machine integrates smoothly into existing production workflows.`,
    `The ${p.name} fits the operational needs of ${p.industry.slice(0, 2).join(" and ").toLowerCase()} businesses${p.dimensions ? ` with its ${p.dimensions} footprint` : ""}${p.weight ? ` and ${p.weight} kg weight` : ""}. This ${label} ${p.productType.toLowerCase()} machine delivers consistent performance day after day.`,
  ]
  paragraphs.push(pickLocale(locale, 'product-why-choose-app', appParas, p.name, 2))

  return paragraphs
}

// ---- Energy Analysis ----
export function getEnergyAnalysisTitle(p: ProductContent, locale: Locale = 'en'): string {
  const titles = [
    `Energy Efficiency Analysis: ${p.name}`,
    `Power Consumption and Efficiency: ${p.name}`,
    `${p.name} Energy Analysis: Efficiency Breakdown`,
    `Understanding the Energy Costs of the ${p.name}`,
    `Energy Efficiency Profile: ${p.capacity} ${p.productType}`,
    `How Efficient Is the ${p.name}? A Detailed Look`,
    `Operating Cost Analysis for the ${p.capacity} ${p.name}`,
    `Electrical Consumption and Efficiency Metrics: ${p.name}`,
    `${p.name}: Balancing Production with Energy Use`,
    `What Does It Cost to Run the ${p.name}? Energy Insights`,
    `Energy Performance Review: ${p.capacity} ${p.productType}`,
    `A Close Look at the ${p.name}'s Power Efficiency`,
  ]
  return pickLocale(locale, 'product-energy-title', titles, p.name, 5)
}

export function getEnergyAnalysisContent(p: ProductContent, locale: Locale = 'en'): string[] {
  const dailyKwh = Number(p.power) > 0 ? Math.round(Number(p.power) * 24) : 0
  const kwPerTon = Number(p.power) > 0 && Number(p.capacity) > 0
    ? (Number(p.power) / Number(p.capacity)).toFixed(1)
    : null

  const energyFirst = [
    kwPerTon
      ? `The ${p.name} consumes ${p.power} kW of power, resulting in approximately ${dailyKwh} kWh of electricity over a 24-hour operating cycle. At ${p.capacity} ${p.unit} of daily ice production, this equates to ${kwPerTon} kW per unit — a key efficiency metric for industrial ice machines.`
      : `The ${p.name} is designed for energy-efficient operation, helping businesses minimize their electricity costs while maintaining reliable ice production.`,
    kwPerTon
      ? `At ${p.power} kW rated power, the ${p.name} uses roughly ${dailyKwh} kWh per day to produce ${p.capacity} ${p.unit} of ice. This works out to ${kwPerTon} kW per unit of production, making it a competitive option for operations mindful of energy costs.`
      : `Energy efficiency is a core consideration in the ${p.name}'s design, helping businesses control electricity expenses while meeting their ice production targets.`,
    kwPerTon
      ? `The ${p.name}'s power draw of ${p.power} kW produces approximately ${dailyKwh} kWh of daily electricity consumption when running continuously. Against a production output of ${p.capacity} ${p.unit} per day, the efficiency works out to ${kwPerTon} kW per unit.`
      : `The ${p.name} is designed with energy efficiency as a priority, helping facilities maintain reasonable operating costs while meeting their daily ice production needs.`,
    kwPerTon
      ? `Energy efficiency is a defining feature of the ${p.name}. With ${p.power} kW of power consumption and ${p.capacity} ${p.unit} of daily production, it achieves ${kwPerTon} kW per unit. This translates to an estimated ${dailyKwh} kWh per 24-hour cycle.`
      : `The ${p.name} prioritizes energy-efficient operation, helping businesses control their electricity expenses while ensuring consistent ice production for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications.`,
    kwPerTon
      ? `When evaluating the ${p.name}'s energy profile, the key figure is ${kwPerTon} kW per unit — derived from ${p.power} kW of power and ${p.capacity} ${p.unit} of daily capacity. Over a continuous 24-hour period, the machine will consume roughly ${dailyKwh} kWh.`
      : `When evaluating the ${p.name}'s energy profile, its efficient design helps minimize electricity consumption while maintaining consistent ${p.productType.toLowerCase()} production throughout the day.`,
    kwPerTon
      ? `The ${p.name} draws ${p.power} kW of electrical power to produce ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per day. This gives an efficiency ratio of ${kwPerTon} kW per unit. At continuous operation, expect approximately ${dailyKwh} kWh of daily energy use.`
      : `The ${p.name} is engineered for efficient operation, drawing minimal power while producing ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} daily for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities.`,
    kwPerTon
      ? `Operating the ${p.name} continuously requires ${p.power} kW of power, amounting to about ${dailyKwh} kWh per day. For ${p.capacity} ${p.unit} of ice produced, this yields an efficiency of ${kwPerTon} kW per unit.`
      : `The ${p.name} is designed for energy-conscious operation, providing ${p.capacity} ${p.unit} of daily ${p.productType.toLowerCase()} production while keeping power consumption in check.`,
    kwPerTon
      ? `In terms of energy performance, the ${p.name} delivers ${p.capacity} ${p.unit} of ice production on ${p.power} kW of power input. The resulting ${kwPerTon} kW per unit ratio places it competitively within its category.`
      : `The ${p.name} delivers efficient ${p.productType.toLowerCase()} production, with a design that minimizes energy waste and helps reduce operating costs over its service life.`,
    kwPerTon
      ? `With ${p.power} kW of rated power and ${p.capacity} ${p.unit} of daily ice output, the ${p.name} offers an efficiency ratio of ${kwPerTon} kW per unit. The estimated energy usage of ${dailyKwh} kWh per day makes it a competitive option.`
      : `The ${p.name}'s efficient design helps ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities manage their energy costs while ensuring reliable ${p.productType.toLowerCase()} production.`,
    kwPerTon
      ? `From an energy standpoint, the ${p.name} requires ${p.power} kW to sustain its ${p.capacity}-${p.unit}-per-day output. At ${kwPerTon} kW per unit, it offers efficient operation for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} businesses.`
      : `From an energy standpoint, the ${p.name} is designed to minimize power consumption while delivering ${p.capacity} ${p.unit} of daily ${p.productType.toLowerCase()} production.`,
    kwPerTon
      ? `The ${p.name}'s combination of ${p.power} kW power draw and ${p.capacity} ${p.unit} daily capacity results in a favorable ${kwPerTon} kW per unit efficiency metric.`
      : `The ${p.name} is built with energy-saving features that help reduce overall power consumption while maintaining consistent ${p.productType.toLowerCase()} output.`,
    kwPerTon
      ? `The ${p.name} is rated at ${p.power} kW for a production capacity of ${p.capacity} ${p.unit} per day. This yields an efficiency of ${kwPerTon} kW per unit — an important metric for evaluating long-term operating costs.`
      : `The ${p.name} offers efficient ${p.productType.toLowerCase()} production with a focus on minimizing energy consumption while meeting the daily capacity requirements of ${p.industry.slice(0, 2).join(" and ").toLowerCase()} operations.`,
  ]

  const coolingParas = [
    p.cooling !== "-"
      ? `The ${p.cooling.toLowerCase()} system contributes to overall energy performance. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled condensers typically maintain lower head pressures than air-cooled units, reducing compressor work and energy consumption in high-ambient environments." : "Air-cooled condensers eliminate the need for a constant water supply and associated water treatment costs, making them more economical to install and maintain."}`
      : "The efficient design of this ice machine minimizes energy waste and helps reduce operating costs over its service life.",
    p.cooling !== "-"
      ? `The ${p.cooling.toLowerCase()} configuration directly affects the machine's overall energy profile. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled systems maintain more stable operating pressures across varying ambient temperatures, which translates to consistent energy performance year-round." : "Air-cooled systems offer straightforward installation and lower upfront costs since no water piping or treatment is needed. Their energy efficiency is highest in cooler ambient conditions."}`
      : "The energy-efficient design of this machine helps businesses reduce electricity costs while maintaining reliable ice production throughout the day.",
    p.cooling !== "-"
      ? `From an efficiency perspective, the ${p.cooling.toLowerCase()} design of this ${p.productType.toLowerCase()} machine offers distinct advantages. ${p.cooling.toLowerCase().includes("water") ? "Water cooling delivers superior heat rejection in high-temperature environments, keeping condensing pressures and compressor energy draw lower than equivalent air-cooled systems." : "Air cooling simplifies the overall system by eliminating water consumption and treatment. While condensing temperatures may run higher in hot weather, the reduced maintenance often offsets the difference."}`
      : "This machine's efficient refrigeration design minimizes energy consumption while ensuring consistent ice quality and production rates.",
    p.cooling !== "-"
      ? `The choice of ${p.cooling.toLowerCase()} technology plays a significant role in the ${p.name}'s thermal performance. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled condensers operate at lower temperatures than air-cooled alternatives, which directly reduces the compressor's workload." : "Air-cooled condensers use ambient air for heat rejection, simplifying installation and reducing ongoing water-related expenses."}`
      : `The efficient design of this ${p.productType.toLowerCase()} machine helps maintain low operating costs while delivering consistent performance.`,
    p.cooling !== "-"
      ? `When assessing the ${p.cooling.toLowerCase()} system's contribution to energy use, consider the operating environment. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled machines maintain their efficiency advantage as ambient temperatures rise, making them ideal for facilities in warm climates." : "Air-cooled machines offer reliable performance with lower installation complexity. Proper ventilation around the condenser is essential for maintaining rated performance."}`
      : `This machine's energy-efficient design helps facilities in ${p.industry.slice(0, 2).join(" and ").toLowerCase()} maintain reasonable operating costs.`,
    p.cooling !== "-"
      ? `The ${p.cooling.toLowerCase()} heat rejection method influences both energy consumption and installation requirements. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled systems achieve lower condensing temperatures, reducing the compressor's pressure ratio and energy draw." : "Air-cooled condensers use fans to dissipate heat, requiring no water supply. While they consume additional fan power, the system simplicity often results in lower total ownership costs."}`
      : "The refrigeration system in this machine is designed for efficient operation, helping to minimize energy waste and reduce environmental impact.",
  ]

  const operatingParas = [
    `For operations running continuously, the daily energy cost should be factored into your operating budget. ${p.compressorBrand ? `The ${p.compressorBrand} compressor in this model is designed for efficient operation` : "This model is designed for efficient operation"}, meaning reliable performance with controlled energy consumption.`,
    `When planning your operating budget, consider the daily energy consumption of this ${p.productType.toLowerCase()} machine. ${p.compressorBrand ? `The ${p.compressorBrand} compressor modulates power draw based on ice demand,` : "The compressor system modulates power draw based on ice demand,"} so real-world energy use may be lower than maximum during partial-load conditions.`,
    `This ${p.productType.toLowerCase()} machine's ${p.compressorBrand || "efficient"} compressor incorporates features that reduce energy consumption during periods of lower ice demand. The average power draw over a 24-hour cycle is typically lower than the maximum rated consumption.`,
    `Beyond the headline efficiency figures, this ${p.productType.toLowerCase()} machine is engineered for real-world conditions. It operates efficiently across a range of load profiles, meaning your actual energy costs may be lower than estimates based on full-load continuous operation.`,
    `To optimize energy costs with the ${p.name}, consider the daily ice demand profile of your facility. Matching production to actual consumption rather than running continuously can further reduce operating costs.`,
    `The ${p.compressorBrand || "efficient"} compressor's part-load capability means the ${p.name} adjusts its power draw to match ice demand. This intelligent operation typically results in lower average energy consumption than the full-load rating would suggest, delivering savings over the machine's service life.`,
  ]

  return [pickLocale(locale, 'product-energy-p1', energyFirst, p.name, 0), pickLocale(locale, 'product-energy-cooling', coolingParas, p.name, 3), pickLocale(locale, 'product-energy-operating', operatingParas, p.name, 4)]
}

// ---- Buying Advice ----
export function getBuyingAdviceTitle(p: ProductContent, locale: Locale = 'en'): string {
  const titles = [
    `Purchasing Considerations for a ${p.capacity} ${p.productType}`,
    `Buying Guide: ${p.capacity} ${p.productType}`,
    `What to Consider When Buying a ${p.capacity} ${p.productType}`,
    `${p.capacity} ${p.productType}: A Complete Buying Guide`,
    `How to Choose the Right ${p.capacity} ${p.productType}`,
    `Key Factors When Purchasing the ${p.name}`,
    `${p.name} Buying Guide: What You Need to Know`,
    `Essential Considerations for Your ${p.capacity} ${p.productType} Purchase`,
    `${p.capacity} ${p.productType}: Investment Analysis`,
    `Selecting the Perfect ${p.capacity} ${p.productType}: A Buyer's Perspective`,
    `What to Look for in a ${p.capacity} ${p.productType}`,
    `A Practical Buying Guide for the ${p.name}`,
  ]
  return pickLocale(locale, 'product-buying-title', titles, p.name, 6)
}

export function getBuyingAdviceContent(p: ProductContent, locale: Locale = 'en'): string[] {
  const items: string[] = []

  // Slot 0 - Daily ice requirement
  const slot0 = [
    `Daily ice requirement: With ${p.capacity} ${p.unit} per day capacity, this machine suits operations that need reliable daily ice supply for ${p.industry[0]?.toLowerCase() || "industrial"} applications.`,
    `Production capacity: The ${p.name} produces ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} daily, making it an ideal fit for ${p.industry[0]?.toLowerCase() || "industrial"} operations with sustained demand.`,
    `Capacity assessment: At ${p.capacity} ${p.unit} per day, this ${p.productType.toLowerCase()} machine meets the needs of ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities requiring a consistent and dependable ice supply.`,
    `Output evaluation: Consider whether ${p.capacity} ${p.unit} of daily ice production aligns with your peak and average demand. This machine handles continuous operation for ${p.industry[0]?.toLowerCase() || "industrial"} applications.`,
    `Daily output planning: Evaluate your facility's ice consumption patterns against the ${p.capacity} ${p.unit} per day capacity of this ${p.productType.toLowerCase()} machine, designed for steady production requirements.`,
    `Matching capacity to demand: The ${p.name} offers ${p.capacity} ${p.unit} of daily production capacity. For ${p.industry.slice(0, 2).join(" and ").toLowerCase()} operations, this provides a comfortable buffer for peak periods.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot0', slot0, p.name, 7))

  // Slot 1 - Installation requirements
  const slot1 = [
    `Installation requirements: ${p.dimensions ? `This unit requires ${p.dimensions} of floor space. ` : ""}Ensure adequate ventilation and proper electrical supply for the refrigeration system.`,
    `Site preparation: ${p.dimensions ? `The ${p.name} occupies ${p.dimensions} of floor space. ` : ""}Plan for proper electrical connections and ventilation for the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"}.`,
    `Installation considerations: ${p.dimensions ? `Verify that your facility can accommodate the ${p.dimensions} footprint. ` : ""}${p.cooling !== "-" && p.cooling.toLowerCase().includes("water") ? "The water-cooled design needs access to a reliable water source and drainage." : "Ensure adequate airflow around the unit for proper operation."}`,
    `Space and utilities: ${p.dimensions ? `Confirm the ${p.dimensions} footprint fits your allocated space. ` : ""}Check that your electrical supply matches the machine's requirements before installation.`,
    `Facility readiness: ${p.dimensions ? `The ${p.name} requires ${p.dimensions} of floor area. ` : ""}${p.cooling !== "-" && p.cooling.toLowerCase().includes("water") ? "Factor in water line installation and drainage for the cooling system." : "Allow adequate clearance for air circulation around the unit."}`,
    `Pre-installation checklist: ${p.dimensions ? `Ensure your facility has ${p.dimensions} of available space. ` : ""}Verify power supply compatibility and plan for ${p.cooling !== "-" && p.cooling.toLowerCase().includes("water") ? "water supply connections" : "proper ventilation clearance"}.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot1', slot1, p.name, 8))

  // Slot 2 - Operating environment
  const slot2 = [
    `Operating environment: Designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} environments. Consider the specific conditions of your facility when planning installation.`,
    `Environmental suitability: This ${p.productType.toLowerCase()} machine is designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications, performing reliably in typical commercial and industrial operating conditions.`,
    `Application environment: Well-suited for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} environments, this ${p.productType.toLowerCase()} machine delivers consistent performance in standard operating conditions.`,
    `Site conditions: This ${p.productType.toLowerCase()} machine is engineered for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities with standard ambient conditions and ventilation requirements.`,
    `Workspace integration: The ${p.name} integrates into ${p.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, providing reliable service in standard commercial and industrial environments.`,
    `Operating conditions: Designed for ${p.industry.slice(0, 2).join(" and ").toLowerCase()} applications, this machine maintains consistent performance under normal operating conditions with efficient ice production.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot2', slot2, p.name, 9))

  // Slot 3 - Total cost of ownership
  const slot3 = [
    `Total cost of ownership: Evaluate the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} maintenance requirements and overall efficiency when assessing long-term operating costs.`,
    `Long-term value: Factor in the ongoing maintenance of the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} and overall efficiency when calculating the total cost of ownership.`,
    `Cost analysis: Account for ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} upkeep and energy costs. These factors collectively determine the machine's long-term value.`,
    `Investment perspective: Evaluate the routine maintenance schedule for the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} and overall efficiency as key components of the total ownership cost.`,
    `Operating economics: The overall efficiency and ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} maintenance requirements give a comprehensive picture of this machine's long-term operating costs.`,
    `ROI considerations: When assessing the ${p.name}'s return on investment, factor in periodic ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system" : "refrigeration system"} servicing and overall energy efficiency.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot3', slot3, p.name, 10))

  // Slot 4 - Water quality and treatment (new)
  const slot4 = [
    `Water quality considerations: Using filtered or treated water can reduce scale buildup on the evaporator and extend maintenance intervals for this ${p.productType.toLowerCase()} machine.`,
    `Water treatment: The quality of feed water directly affects ice clarity and equipment lifespan. Consider installing a water filtration system to remove minerals and impurities.`,
    `Feed water planning: Evaluate your local water hardness and consider pre-treatment options to protect the evaporator and maintain consistent ice quality over the machine's service life.`,
    `Water supply factors: Water hardness and purity affect ice production efficiency. Pre-filtration is recommended to minimize cleaning frequency and maintain peak performance.`,
    `Water management: Regular water quality monitoring and periodic descaling help maintain heat transfer efficiency and extend equipment life, reducing total operating costs.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot4', slot4, p.name, 11))

  // Slot 5 - Installation location and layout (new)
  const slot5 = [
    `Installation location: ${p.dimensions ? `With dimensions of ${p.dimensions}${p.weight ? ` and weighing ${p.weight} kg` : ""}, ` : ""}choose a location that allows convenient access for operation and routine maintenance.`,
    `Facility layout planning: ${p.dimensions ? `The ${p.name} measures ${p.dimensions}${p.weight ? ` and weighs ${p.weight} kg` : ""}. ` : ""}Plan the location to allow convenient access for operation and maintenance.`,
    `Space planning: ${p.dimensions ? `Beyond the ${p.dimensions} base dimensions` : "Beyond the machine's base dimensions"}, allow additional clearance for routine maintenance and service access. Proper planning ensures smooth installation.`,
    `Operational footprint: ${p.dimensions ? `The ${p.name} occupies ${p.dimensions}` : `The ${p.name} has a compact design`} and should be placed in a well-ventilated area with easy access for daily operation and periodic maintenance.`,
    `Positioning considerations: Choose a location that provides adequate support${p.weight ? ` for the ${p.weight} kg unit weight` : ""} and access for routine maintenance. The ${p.cooling !== "-" ? p.cooling.toLowerCase() + " system's" : "system's"} requirements should guide final placement.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot5', slot5, p.name, 12))

  // Slot 6 - After-sales support (new)
  const slot6 = [
    `After-sales support: Consider establishing a preventive maintenance schedule with your supplier to maximize the ${p.name}'s service life and operational reliability.`,
    `Warranty and service: Inquire about service plans and availability of spare parts${p.compressorBrand ? ` for the ${p.compressorBrand} compressor` : ""} to ensure long-term support for your investment.`,
    `Support infrastructure: Verify that replacement components are readily available through local distributors, and confirm technical support availability in your region.`,
    `Maintenance planning: Develop a preventive maintenance schedule aligned with the manufacturer's recommendations. Regular servicing will ensure optimal performance and longevity.`,
    `Service network: Confirm that your supplier offers technical support and spare parts. The availability of certified technicians in your region is an important factor in your purchasing decision.`,
  ]
  items.push(pickLocale(locale, 'product-buying-slot6', slot6, p.name, 13))

  return items
}

// ---- FAQ ----
export interface FAQ {
  question: string
  answer: string
}

export function getFAQs(p: ProductContent, locale: Locale = 'en'): FAQ[] {
  const faqs: FAQ[] = []

  // FAQ 1 - Production capacity
  const q1 = [
    `How much ice does the ${p.name} produce per day?`,
    `What is the daily output of the ${p.name}?`,
    `How many ${p.unit} of ice can the ${p.name} make in 24 hours?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q0', q1, p.name, 20),
    answer: `The ${p.name} produces ${p.capacity} ${p.unit} of ${p.productType.toLowerCase()} per 24-hour period under standard operating conditions.`,
  })

  if (Number(p.power) > 0) {
    const q2 = [
      `What is the power consumption of the ${p.name}?`,
      `How much electricity does the ${p.name} use?`,
      `What are the power requirements for the ${p.name}?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'product-faq-q1', q2, p.name, 21),
      answer: `This ${p.productType.toLowerCase()} machine has a rated power consumption of ${p.power} kW. Under typical continuous operation, daily electricity usage is approximately ${Math.round(Number(p.power) * 24)} kWh. Actual consumption may vary depending on operating conditions.`,
    })
  }

  if (p.compressorBrand) {
    const q3 = [
      `What type of compressor does the ${p.name} use?`,
      `Which compressor is installed in the ${p.name}?`,
      `What compressor does the ${p.capacity} ${p.productType.toLowerCase()} use?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'product-faq-q2', q3, p.name, 22),
      answer: `The ${p.name} is equipped with a ${p.compressorBrand} compressor, selected for its reliability and efficiency in ${p.productType.toLowerCase()} production.`,
    })
  }

  if (p.refrigerant !== "-") {
    const q4 = [
      `What refrigerant does this ${p.productType.toLowerCase()} use?`,
      `What type of refrigerant is used in the ${p.name}?`,
      `Which refrigerant does the ${p.capacity} ${p.productType.toLowerCase()} require?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'product-faq-q3', q4, p.name, 23),
      answer: `This machine uses ${p.refrigerant} refrigerant, which provides efficient heat transfer and is widely available for service and maintenance worldwide.`,
    })
  }

  if (p.cooling !== "-") {
    const q5 = [
      `What cooling method does the ${p.name} use?`,
      `How is the ${p.name} cooled?`,
      `What type of cooling system does the ${p.name} use?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'product-faq-q4', q5, p.name, 24),
      answer: `This model features a ${p.cooling.toLowerCase()} system. ${p.cooling.toLowerCase().includes("water") ? "Water-cooled systems provide stable performance in high-temperature environments." : "Air-cooled systems are simpler to install and maintain, with no need for a separate water supply."}`,
    })
  }

  // FAQ 6 - Industries
  const q6 = [
    `What industries is the ${p.name} suitable for?`,
    `Which applications is the ${p.name} best suited for?`,
    `What types of businesses use the ${p.capacity} ${p.productType.toLowerCase()}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q5', q6, p.name, 25),
    answer: `This ${p.productType.toLowerCase()} is designed for use in ${p.industry.join(", ")}. Its ${p.capacity} ${p.unit} daily capacity makes it particularly well-suited for these applications.`,
  })

  if (p.dimensions) {
    const q7 = [
      `What are the dimensions and weight of the ${p.name}?`,
      `How big is the ${p.name} and how much does it weigh?`,
      `What is the physical size of this ${p.productType.toLowerCase()}?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'product-faq-q6', q7, p.name, 26),
      answer: `The dimensions are ${p.dimensions}${p.weight ? ` and the net weight is ${p.weight} kg` : ""}. Please verify clearances for installation and maintenance access before ordering.`,
    })
  }

  // Additional general FAQs (5 new)

  // FAQ 8 - Ice quality
  const q8 = [
    `What is the quality of ice produced by the ${p.name}?`,
    `Is the ice from the ${p.name} suitable for direct contact with food?`,
    `How consistent is the ice quality from the ${p.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q7', q8, p.name, 32),
    answer: `The ${p.name} produces ${p.productType.toLowerCase()} ice that is suitable for a wide range of commercial applications. The ice is dry, non-clumping, and provides rapid cooling without damaging the products it contacts.`,
  })

  // FAQ 9 - Maintenance
  const q9 = [
    `What maintenance does the ${p.name} require?`,
    `How often should the ${p.name} be serviced?`,
    `What routine maintenance is needed for this ${p.productType.toLowerCase()} machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q8', q9, p.name, 33),
    answer: `Routine maintenance for the ${p.name} includes periodic inspection of the compressor, cleaning of the ${p.cooling !== "-" ? p.cooling.toLowerCase() + " condenser" : "condenser"}, and monitoring for scale buildup. A preventive maintenance schedule every 3-6 months is recommended.`,
  })

  // FAQ 10 - Lifespan
  const q10 = [
    `What is the expected lifespan of the ${p.name}?`,
    `How long does this ${p.productType.toLowerCase()} machine typically last?`,
    `What is the service life of the ${p.name} with proper maintenance?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q9', q10, p.name, 34),
    answer: `With proper maintenance, this ${p.productType.toLowerCase()} machine has an expected service life of 10-15 years. Key factors affecting longevity include regular maintenance, water quality management, and adherence to operating guidelines.`,
  })

  // FAQ 11 - Ice storage
  const q11 = [
    `Does the ${p.name} include ice storage?`,
    `How should I store ice from the ${p.name}?`,
    `What ice storage options are recommended for this machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q10', q11, p.name, 35),
    answer: `The ${p.name} produces ice continuously and requires a separate ice storage bin or conveying system for collection. We recommend insulated storage bins sized to hold a significant portion of the daily production capacity. Proper drainage and cleaning access should be considered in the storage design.`,
  })

  // FAQ 12 - Spare parts
  const q12 = [
    `Are spare parts readily available for the ${p.name}?`,
    `Where can I get replacement parts for this ${p.productType.toLowerCase()} machine?`,
    `How easy is it to find spare parts for the ${p.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'product-faq-q11', q12, p.name, 36),
    answer: `Spare parts for the ${p.name} are available through our global distribution network. Commonly requested components include evaporator parts, filters, and consumable items. Most orders are fulfilled within 5-10 business days.`,
  })

  return faqs
}

export function getFAQPageJsonLd(p: ProductContent, locale: Locale = 'en'): object {
  const faqs = getFAQs(p)
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer,
      },
    })),
  }
}

// ---- Use Scenarios ----
export function getUseScenarios(p: ProductContent, locale: Locale = 'en'): string[] {
  return p.industry.map((ind, idx) => {
    const map: Record<string, string[]> = {
      "Seafood Processing": [
        `In ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} provides ice for rapid chilling of fresh catch, maintaining core temperature during processing, and preserving product quality from dock to delivery.`,
        `This ${p.capacity} ${p.productType.toLowerCase()} ice maker serves ${ind.toLowerCase()} facilities by supplying the ice needed for immediate chilling of freshly caught seafood, ensuring freshness throughout the supply chain.`,
        `For ${ind.toLowerCase()} operations, this ${p.productType.toLowerCase()} machine delivers ice that rapidly brings down the temperature of fresh catch, inhibiting bacterial growth and extending shelf life from the moment of harvest.`,
        `${ind.toLowerCase()} facilities rely on this ${p.productType.toLowerCase()} machine for a steady supply of food-grade ice, essential for critical chilling processes that maintain product quality and safety standards.`,
      ],
      "Fishery & Fishing": [
        `For ${ind.toLowerCase()} operations, this ${p.capacity} ${p.productType.toLowerCase()} supplies ice directly to fishing vessels, harbor facilities, and processing lines for immediate preservation of the catch.`,
        `In ${ind.toLowerCase()} applications, this ${p.productType.toLowerCase()} machine provides the ice volume needed for both vessel-based fishing operations and shore-side processing, ensuring catch quality from sea to market.`,
        `This ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} by producing ice that can be loaded onto fishing vessels before departure or used dockside for immediate catch cooling upon return.`,
        `${ind.toLowerCase()} operations benefit from this machine's reliable ice production, which maintains the cold chain from the moment fish are brought aboard through processing and distribution.`,
      ],
      "Food Processing": [
        `Within ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} delivers ice for ingredient temperature control, mixing processes, and end-product cooling across production lines.`,
        `This ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} operations by providing consistent ice for dough temperature management, sauce cooling, and rapid product chilling after heat processing steps.`,
        `${ind.toLowerCase()} facilities use this machine for precise temperature control during mixing, grinding, and blending operations where heat buildup can compromise product quality.`,
        `In ${ind.toLowerCase()}, consistent ice from this ${p.productType.toLowerCase()} machine helps maintain HACCP compliance by ensuring rapid cooling of cooked products through the temperature danger zone.`,
      ],
      "Supermarket & Retail": [
        `In ${ind.toLowerCase()} settings, this unit provides ice for seafood counters, display cases, and back-of-house inventory, ensuring product freshness throughout the day.`,
        `For ${ind.toLowerCase()} businesses, this ${p.productType.toLowerCase()} machine supplies both presentation-quality ice for fresh seafood displays and bulk ice for cold storage, reducing dependency on external suppliers.`,
        `This ice machine helps ${ind.toLowerCase()} operations maintain attractive seafood displays while ensuring sufficient backup ice for inventory preservation during peak hours and busy periods.`,
        `${ind.toLowerCase()} locations use this ${p.productType.toLowerCase()} machine to produce ice on-site, eliminating delivery logistics and ensuring ice availability during busy periods.`,
      ],
      "Cold Chain Logistics": [
        `For ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} generates the ice needed for insulated transport containers, ensuring temperature integrity during long-distance shipping.`,
        `In ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} machine produces the ice required for packing perishable shipments, maintaining cold chain integrity from warehouse to final destination.`,
        `This ${p.capacity} ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} operations by producing ice for refrigerated containers and transport packaging, critical for temperature-sensitive cargo.`,
        `${ind.toLowerCase()} providers use this ${p.productType.toLowerCase()} machine to generate consistent ice supply for their shipping operations, ensuring products arrive within required temperature ranges.`,
      ],
      "Chemical & Industrial": [
        `${ind.toLowerCase()} facilities use this ${p.productType.toLowerCase()} for process cooling, reaction temperature control, and emergency cooling applications.`,
        `In ${ind.toLowerCase()} settings, this ${p.productType.toLowerCase()} machine provides the ice needed for exothermic reaction control, batch cooling, and temperature-sensitive manufacturing processes.`,
        `This ${p.productType.toLowerCase()} machine serves ${ind.toLowerCase()} applications where precise temperature management is critical for product quality, safety compliance, and process efficiency.`,
        `${ind.toLowerCase()} operations depend on this ${p.productType.toLowerCase()} machine for reliable process cooling, using ice to maintain optimal reaction temperatures and prevent thermal runaway events.`,
      ],
      "Catering": [
        `In ${ind.toLowerCase()} applications, this ${p.productType.toLowerCase()} delivers food-grade ice for buffet displays, beverage service, and food storage.`,
        `For ${ind.toLowerCase()} businesses, this ${p.productType.toLowerCase()} machine provides high-quality ice that elevates food presentation while meeting food safety requirements for direct food contact.`,
        `This ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} operations by producing ice for salad bars, seafood buffets, beverage stations, and cold storage during large events.`,
        `In ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} machine ensures a continuous supply of hygienic ice for both front-of-house presentation and back-of-house food storage needs.`,
      ],
      "Hotel & Hospitality": [
        `In ${ind.toLowerCase()} settings, this ${p.productType.toLowerCase()} provides reliable ice production for guest services, restaurants, bars, and banquet operations.`,
        `For ${ind.toLowerCase()} businesses, this ${p.productType.toLowerCase()} machine ensures a steady ice supply for guest room service, poolside amenities, restaurant operations, and large-scale event catering.`,
        `This ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} operations by delivering consistent ice output for cocktail bars, buffet displays, and kitchen food preparation areas throughout busy service periods.`,
        `${ind.toLowerCase()} establishments use this ${p.productType.toLowerCase()} machine to maintain high service standards with on-demand ice availability for guests, dining, and event functions.`,
      ],
      "Beverage Industry": [
        `For ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} supplies clear, high-quality ice for beverage production, bottling operations, and drink cooling.`,
        `In ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} machine provides the consistent ice quality needed for bottled beverages, mixed drinks, and rapid cooling during production.`,
        `This ${p.productType.toLowerCase()} machine supports ${ind.toLowerCase()} operations by delivering hygienic ice for beverage chilling, ingredient cooling, and end-product temperature control.`,
        `${ind.toLowerCase()} facilities use this ${p.productType.toLowerCase()} machine to ensure their beverages are served or shipped at optimal temperatures, enhancing product quality and consumer satisfaction.`,
      ],
      "Concrete Cooling": [
        `In ${ind.toLowerCase()} applications, this ${p.productType.toLowerCase()} delivers the precise ice output needed for mass concrete temperature control in dam, bridge, and high-rise construction projects.`,
        `For ${ind.toLowerCase()}, this ${p.productType.toLowerCase()} machine supplies the ice required to control hydration heat in large-volume concrete pours, preventing thermal cracking and ensuring structural integrity.`,
        `This ${p.productType.toLowerCase()} machine is essential for ${ind.toLowerCase()} operations where temperature-controlled concrete is critical for meeting engineering specifications and construction timelines.`,
        `${ind.toLowerCase()} projects benefit from this ${p.productType.toLowerCase()} machine's consistent ice production, which enables precise temperature management during large-scale concrete placement and curing.`,
      ],
    }
    const variants = map[ind]
    return variants
      ? pickLocale(locale, 'product-use-scenarios', variants, p.name, idx + 40)
      : `In ${ind.toLowerCase()} applications, this ${p.capacity} ${p.productType.toLowerCase()} provides reliable ice production for daily operational needs.`
  })
}
