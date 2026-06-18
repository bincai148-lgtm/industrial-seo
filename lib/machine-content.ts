import type { Machine } from "./types"
import type { Locale } from './i18n/locales'
import { pick, pickLocale } from './i18n/content-templates'

function capacityLabel(cap: number): string {
  if (cap < 1) return "compact"
  if (cap < 3) return "small"
  if (cap < 8) return "medium"
  if (cap < 15) return "large"
  return "industrial-scale"
}

function machineType(m: Machine): string {
  const isSW = m.name.toLowerCase().includes("seawater")
  return isSW ? "seawater flake ice" : "flake ice"
}

// ---- Why Choose section ----

export function getWhyChooseTitle(machine: Machine, locale: Locale = 'en'): string {
  const titles = [
    `Why Choose the ${machine.name}?`,
    `Benefits of the ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `${machine.capacity} Ton ${machine.type} Ice Machine: Key Advantages`,
    `What Makes the ${machine.name} a Smart Choice?`,
    `Top Reasons to Invest in the ${machine.name}`,
    `${machine.name}: The Ideal ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `Why the ${machine.name} Stands Out in ${machine.industry[0] || "Industrial"} Ice Production`,
    `Key Benefits of Choosing the ${machine.name}`,
    `Is the ${machine.name} Right for Your Business?`,
    `${machine.name} Review: Performance, Efficiency, and Value`,
    `What Sets the ${machine.name} Apart from Other ${machine.type} Ice Machines?`,
    `${machine.capacity} Ton ${machine.type} Ice Machine: Why It's a Top Choice`,
  ]
  return pickLocale(locale, 'machine-why-choose-title', titles, machine.slug, 0)
}

export function getWhyChooseContent(machine: Machine, locale: Locale = 'en'): string[] {
  const isSW = machine.name.toLowerCase().includes("seawater")
  const label = capacityLabel(machine.capacity)
  const type = machineType(machine)
  const kwPerTon = (machine.power / machine.capacity).toFixed(1)

  const firstParas = [
    `The ${machine.name} delivers ${machine.capacity} tons of high-quality ${type} ice every 24 hours while consuming just ${machine.power} kW of power — an efficiency of ${kwPerTon} kW per ton of ice produced. This makes it a ${label} solution for businesses requiring consistent, reliable ice production without excessive energy costs.`,
    `Producing ${machine.capacity} tons of ${type} ice per day using only ${machine.power} kW of power (${kwPerTon} kW/ton), the ${machine.name} offers a ${label} footprint for operations that need dependable ice output without high energy overhead.`,
    `With a daily output of ${machine.capacity} tons and power consumption of just ${machine.power} kW, the ${machine.name} achieves an efficiency rating of ${kwPerTon} kW per ton. This ${label} ice machine is designed for businesses that prioritize consistent production and controlled operating costs.`,
    `The ${machine.name} is a ${label} ${type} ice machine engineered to produce ${machine.capacity} tons of ice daily using only ${machine.power} kW of power. With an efficiency of ${kwPerTon} kW per ton, it delivers outstanding value for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} operations seeking to balance output with operating expenses.`,
    `Offering ${machine.capacity} tons of ${type} ice per day at just ${machine.power} kW (${kwPerTon} kW/ton), the ${machine.name} provides a cost-effective solution for businesses in the ${machine.industry[0]?.toLowerCase() || "industrial"} sector. Its ${label} design makes installation straightforward and operation economical.`,
    `When it comes to reliable ${type} ice production, the ${machine.name} delivers ${machine.capacity} tons daily with a power draw of only ${machine.power} kW. The ${kwPerTon} kW-per-ton ratio places this ${label} machine among the most efficient options in its capacity class for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} applications.`,
    `The ${machine.name} combines robust construction with efficient performance: ${machine.capacity} tons of ${type} ice per day from just ${machine.power} kW of power input. At ${kwPerTon} kW per ton, this ${label} machine helps businesses maintain competitive operating costs while ensuring a steady ice supply.`,
    `Businesses in ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} can count on the ${machine.name} for consistent ${type} ice production. With ${machine.capacity} tons of daily capacity and ${machine.power} kW power consumption (${kwPerTon} kW/ton), this ${label} ice machine balances throughput with energy efficiency.`,
    `The ${machine.name} delivers ${machine.capacity} tons of ${type} ice every 24 hours, drawing just ${machine.power} kW of electrical power. The resulting ${kwPerTon} kW per ton performance makes this ${label} machine a smart investment for operations where energy costs directly impact profitability.`,
    `Producing ${machine.capacity} tons of ${type} ice with only ${machine.power} kW of connected load, the ${machine.name} achieves industry-leading efficiency at ${kwPerTon} kW per ton. This ${label} ice machine is the ideal choice for ${machine.industry[0]?.toLowerCase() || "industrial"} businesses focused on total cost of ownership.`,
    `The ${machine.name} is designed to produce ${machine.capacity} tons of ${type} ice per day while consuming ${machine.power} kW — an efficiency rating of ${kwPerTon} kW per ton. As a ${label} solution, it fits seamlessly into ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities where space and power are at a premium.`,
    `At the heart of the ${machine.name} is a ${machine.compressor} compressor that delivers ${machine.capacity} tons of ${type} ice daily. With ${machine.power} kW power consumption and ${kwPerTon} kW per ton efficiency, this ${label} machine offers the performance profile that ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} professionals demand.`,
  ]
  const paragraphs = [pickLocale(locale, 'machine-why-choose-p1', firstParas, machine.slug, 0)]

  // Second paragraph - cooling/technology specific
  const techParas = [
    `Equipped with a ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} system, this ${type} ice machine is engineered for ${isSW ? "corrosive marine" : "demanding industrial"} environments. The ${machine.evaporator} evaporator ensures ${isSW ? "excellent corrosion resistance and long service life in seawater applications" : "food-grade ice quality and reliable performance"}, while the ${machine.refrigerant} refrigerant provides efficient heat transfer and complies with environmental regulations.`,
    `The ${machine.cooling.toLowerCase()} design means this machine maintains stable performance even in elevated ambient temperatures. Combined with the ${machine.compressor} compressor, users benefit from reduced maintenance intervals and extended equipment lifespan compared to conventional designs.`,
    `Built around a ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} condenser, this model delivers consistent ice production across a wide range of operating conditions. The ${machine.evaporator} evaporator is specifically selected to maximize heat transfer efficiency while maintaining ice quality standards.`,
    `Featuring a ${machine.compressor} compressor paired with a ${machine.cooling.toLowerCase()} condenser, this ${type} ice machine prioritizes reliability and efficiency. The ${machine.evaporator} evaporator and ${machine.refrigerant} refrigerant work together to deliver consistent ice quality while keeping energy consumption in check.`,
    `${isSW ? "Designed specifically for seawater applications" : "Engineered for continuous industrial operation"}, this ${type} ice machine leverages a ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} system to maintain peak performance. The ${machine.refrigerant} refrigerant ensures efficient heat exchange and broad serviceability across global markets.`,
    `With ${machine.cooling.toLowerCase()} technology and a ${machine.compressor} compressor at its core, this ${type} ice machine delivers dependable performance in ${isSW ? "marine" : "industrial"} settings. The ${machine.evaporator} evaporator is built for ${isSW ? "corrosion resistance in saltwater environments" : "hygienic food-grade ice production"}, making it a versatile choice for demanding operations.`,
    `The ${machine.compressor} compressor forms the backbone of this ${type} ice machine's refrigeration circuit. Paired with a ${machine.cooling.toLowerCase()} condenser and ${machine.evaporator} evaporator, it delivers consistent ${machine.capacity}-ton output even under varying load conditions. The ${machine.refrigerant} refrigerant completes a system optimized for ${isSW ? "marine durability" : "industrial reliability"}.`,
    `Reliability is engineered into every component of this ${type} ice machine. The ${machine.compressor} compressor operates with a ${machine.cooling.toLowerCase()} system that maintains optimal operating pressures, while the ${machine.evaporator} evaporator is precision-matched to the ${machine.refrigerant} refrigerant for maximum heat transfer efficiency in ${isSW ? "saltwater environments" : "demanding production settings"}.`,
    `This ${type} ice machine utilizes a ${machine.cooling.toLowerCase()} condenser system coupled with a ${machine.compressor} compressor to achieve efficient ice production. The ${machine.evaporator} evaporator design, combined with ${machine.refrigerant} refrigerant, ensures ${isSW ? "superior corrosion resistance" : "consistent ice quality and rapid freezing cycles"} across the full operating range.`,
    `From the ${machine.compressor} compressor to the ${machine.evaporator} evaporator, every component in this ${type} ice machine is selected for longevity and performance. The ${machine.cooling.toLowerCase()} system is engineered to handle ${isSW ? "the corrosive effects of seawater exposure" : "continuous heavy-duty operation"}, while the ${machine.refrigerant} refrigerant meets current environmental standards.`,
    `The ${machine.cooling.toLowerCase()} condenser works in tandem with the ${machine.compressor} compressor to maintain efficient refrigeration cycles in this ${type} ice machine. The ${machine.evaporator} evaporator, using ${machine.refrigerant} refrigerant, produces ${isSW ? "corrosion-resistant flake ice suitable for direct seawater contact" : "food-grade flake ice with consistent thickness and temperature"}.`,
    `Engineered with a ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} heat rejection system, this ${type} ice machine operates efficiently across a broad range of ambient conditions. The ${machine.evaporator} evaporator and ${machine.refrigerant} refrigerant combination ensures ${isSW ? "dependable ice production in marine environments" : "reliable ice quality and production rates in industrial applications"}.`,
  ]
  paragraphs.push(pickLocale(locale, 'machine-why-choose-tech', techParas, machine.slug, 1))

  // Third paragraph - application
  const appParas = [
    `With a compact footprint of ${machine.dimensions} and weighing ${machine.weight} kg, this ${label} ice machine is suitable for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} operations. The ${machine.voltage} power requirement makes it compatible with standard industrial electrical installations in most markets. Backed by a ${machine.warranty} warranty, it represents a reliable investment for your ice production needs.`,
    `This ${label} ice machine fits easily into existing production lines with its ${machine.dimensions} footprint and ${machine.weight} kg weight. Designed for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} applications, it operates on ${machine.voltage} power supply and comes with a ${machine.warranty} warranty for peace of mind.`,
    `Ideal for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, this ${label} ${type} ice machine requires ${machine.voltage} power and occupies ${machine.dimensions} of floor space. At ${machine.weight} kg, it provides a stable, durable platform for years of reliable service, backed by a ${machine.warranty} warranty.`,
    `The ${machine.name} is purpose-built for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} applications, with a ${machine.dimensions} footprint and ${machine.weight} kg operating weight. Its ${machine.voltage} power supply aligns with standard industrial electrical infrastructure, and the ${machine.warranty} warranty provides long-term confidence.`,
    `Installation is straightforward with the ${machine.name}: it requires ${machine.dimensions} of floor space, ${machine.voltage} power, and weighs ${machine.weight} kg. Designed primarily for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()}, this ${label} ice machine delivers reliable performance backed by a ${machine.warranty} warranty.`,
    `Thanks to its ${machine.dimensions} footprint and ${machine.weight} kg weight, the ${machine.name} integrates into ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities with minimal site preparation. Operating on ${machine.voltage} power and backed by a ${machine.warranty} warranty, this ${label} ice machine is ready for years of dependable service.`,
    `The ${machine.name} is engineered for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} environments, with a ${machine.dimensions} footprint and ${machine.weight} kg shipping weight. Its ${machine.voltage} power configuration matches common electrical standards, and the ${machine.warranty} warranty underscores our confidence in its long-term durability.`,
    `For ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, the ${machine.name} offers a space-efficient solution measuring ${machine.dimensions} and weighing ${machine.weight} kg. Requiring ${machine.voltage} power, this ${label} ${type} ice machine can be deployed quickly, supported by a comprehensive ${machine.warranty} warranty.`,
    `Space and power requirements are clearly defined for the ${machine.name}: ${machine.dimensions} footprint, ${machine.weight} kg weight, and ${machine.voltage} electrical supply. Designed for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} applications, this ${label} ice machine delivers ROI from day one with a ${machine.warranty} warranty backing.`,
    `The ${machine.name} is a ${label} ${type} ice machine purpose-built for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()}. With dimensions of ${machine.dimensions} and a net weight of ${machine.weight} kg, it requires ${machine.voltage} power and is covered by a ${machine.warranty} warranty — a complete package for discerning buyers.`,
    `Installation of the ${machine.name} is straightforward: the unit occupies ${machine.dimensions}, weighs ${machine.weight} kg, and operates on ${machine.voltage}. Ideal for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} operations, this ${label} ice machine is backed by a ${machine.warranty} warranty for complete peace of mind.`,
    `The ${machine.name} fits the operational needs of ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} businesses with its ${machine.dimensions} footprint and ${machine.weight} kg weight. Running on ${machine.voltage} power and protected by a ${machine.warranty} warranty, this ${label} ${type} ice machine delivers consistent performance with minimal maintenance concerns.`,
  ]
  paragraphs.push(pickLocale(locale, 'machine-why-choose-app', appParas, machine.slug, 2))

  return paragraphs
}

// ---- Energy Analysis ----

export function getEnergyAnalysisTitle(machine: Machine, locale: Locale = 'en'): string {
  const titles = [
    `Energy Efficiency Analysis: ${machine.name}`,
    `Power Consumption and Efficiency: ${machine.name}`,
    `${machine.name} Energy Analysis: kW per Ton Breakdown`,
    `Understanding the Energy Costs of the ${machine.name}`,
    `Energy Efficiency Profile: ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `How Efficient Is the ${machine.name}? A Detailed Look`,
    `Operating Cost Analysis for the ${machine.capacity} Ton ${machine.name}`,
    `Electrical Consumption and Efficiency Metrics: ${machine.name}`,
    `${machine.name}: Balancing Ice Production with Energy Use`,
    `What Does It Cost to Run the ${machine.name}? Energy Insights`,
    `Energy Performance Review: ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `A Close Look at the ${machine.name}'s Power Efficiency`,
  ]
  return pickLocale(locale, 'machine-energy-title', titles, machine.slug, 6)
}

export function getEnergyAnalysisContent(machine: Machine, locale: Locale = 'en'): string[] {
  const dailyKwh = machine.power * 24
  const kwPerTon = (machine.power / machine.capacity).toFixed(1)
  const isSW = machine.name.toLowerCase().includes("seawater")
  const type = machineType(machine)
  const label = capacityLabel(machine.capacity)

  const energyFirst = [
    `The ${machine.name} consumes ${machine.power} kW of power, resulting in approximately ${dailyKwh} kWh of electricity over a 24-hour operating cycle. At ${machine.capacity} tons of daily ice production, this equates to ${kwPerTon} kW per ton of ice — a key efficiency metric for industrial ice machines.`,
    `With ${machine.power} kW rated power and ${machine.capacity} tons of daily output, the ${machine.name} achieves ${kwPerTon} kW per ton. This translates to roughly ${dailyKwh} kWh over a full day of continuous operation, a competitive figure for this capacity class.`,
    `The ${machine.name}'s power draw of ${machine.power} kW produces approximately ${dailyKwh} kWh of daily electricity consumption when running continuously. Against a production output of ${machine.capacity} tons per day, the efficiency works out to ${kwPerTon} kW per ton — a metric that directly impacts your facility's energy budget.`,
    `Energy efficiency is a defining feature of the ${machine.name}. With ${machine.power} kW of power consumption and ${machine.capacity} tons of daily production, it achieves ${kwPerTon} kW per ton. This translates to an estimated ${dailyKwh} kWh per 24-hour cycle, making it a competitive choice for energy-conscious operations.`,
    `When evaluating the ${machine.name}'s energy profile, the key figure is ${kwPerTon} kW per ton — derived from ${machine.power} kW of power and ${machine.capacity} tons of daily capacity. Over a continuous 24-hour period, the machine will consume roughly ${dailyKwh} kWh, which should be factored into your operating cost projections.`,
    `The ${machine.name} draws ${machine.power} kW of electrical power to produce ${machine.capacity} tons of ${type} per day. This gives an efficiency ratio of ${kwPerTon} kW per ton. At continuous operation, expect approximately ${dailyKwh} kWh of daily energy use, though actual figures will vary with ambient and operating conditions.`,
    `Operating the ${machine.name} around the clock requires ${machine.power} kW of power, amounting to about ${dailyKwh} kWh per day. For the ${machine.capacity} tons of ice produced, this yields an efficiency of ${kwPerTon} kW per ton — a solid benchmark for ${label} ${type} ice machines serving ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities.`,
    `In terms of energy performance, the ${machine.name} delivers ${machine.capacity} tons of ice production on ${machine.power} kW of power input. The resulting ${kwPerTon} kW per ton ratio places it competitively within the ${label} ice machine category. Estimated daily energy consumption is ${dailyKwh} kWh under full-load conditions.`,
    `The ${machine.name} is rated at ${machine.power} kW for a production capacity of ${machine.capacity} tons per day. This yields an efficiency of ${kwPerTon} kW per ton. Continuous operation would consume approximately ${dailyKwh} kWh daily, representing a significant consideration for long-term operational planning.`,
    `With ${machine.power} kW of rated power and ${machine.capacity} tons of daily ice output, the ${machine.name} offers an efficiency ratio of ${kwPerTon} kW per ton. The estimated energy usage of ${dailyKwh} kWh per day makes it a competitive option compared to other ${label} ${type} ice machines in the market.`,
    `From an energy standpoint, the ${machine.name} requires ${machine.power} kW to sustain its ${machine.capacity}-ton-per-day output. At ${kwPerTon} kW per ton, this ${label} ${type} ice machine offers efficient operation that helps ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} businesses manage their electricity expenses while maintaining production targets.`,
    `The ${machine.name}'s combination of ${machine.power} kW power draw and ${machine.capacity} tons daily capacity results in a favorable ${kwPerTon} kW per ton efficiency metric. Over a full day of continuous operation, power consumption reaches approximately ${dailyKwh} kWh, a figure worth comparing against alternative ${type} ice machines in this class.`,
  ]

  const coolingParas = [
    `The ${machine.cooling.toLowerCase()} system contributes to overall energy performance. ${machine.cooling === "Water Cooling" ? "Water-cooled condensers typically maintain lower head pressures than air-cooled units, reducing compressor work and energy consumption in high-ambient environments. This makes water-cooled machines more efficient for continuous 24/7 operation in warm climates." : "Air-cooled condensers eliminate the need for a constant water supply and associated water treatment costs, making them more economical to install and maintain. They are ideal for moderate climates where ambient temperatures remain below 35°C."}`,
    `The ${machine.cooling.toLowerCase()} configuration directly affects the machine's overall energy profile. ${machine.cooling === "Water Cooling" ? "Water-cooled systems maintain more stable operating pressures across varying ambient temperatures, which translates to consistent energy performance year-round. The trade-off is the need for a reliable water supply and cooling tower or drain connection." : "Air-cooled systems offer straightforward installation and lower upfront costs since no water piping or treatment is needed. Their energy efficiency is highest in cooler ambient conditions, making them ideal for temperate climate operations."}`,
    `From an efficiency perspective, the ${machine.cooling.toLowerCase()} design of this ${type} ice machine offers distinct advantages. ${machine.cooling === "Water Cooling" ? "Water cooling delivers superior heat rejection in high-temperature environments, keeping condensing pressures — and therefore compressor energy draw — lower than equivalent air-cooled systems. This efficiency advantage compounds during sustained high-load operation." : "Air cooling simplifies the overall system by eliminating water consumption and treatment. While condensing temperatures may run higher in hot weather, the reduced maintenance and utility costs often offset the marginal efficiency difference."}`,
    `The choice of ${machine.cooling.toLowerCase()} technology plays a significant role in the ${machine.name}'s thermal performance. ${machine.cooling === "Water Cooling" ? "Water-cooled condensers operate at lower temperatures than air-cooled alternatives, which directly reduces the compressor's workload. This makes them particularly well-suited for facilities in warm climates or those requiring continuous ice production." : "Air-cooled condensers use ambient air for heat rejection, which simplifies installation and reduces water-related expenses. Performance is optimal in well-ventilated areas with moderate ambient temperatures."}`,
    `When assessing the ${machine.cooling.toLowerCase()} system's contribution to energy use, consider the operating environment. ${machine.cooling === "Water Cooling" ? "Water-cooled machines maintain their efficiency advantage as ambient temperatures rise, making them the preferred choice for facilities in tropical or desert climates where summer heat can significantly impact air-cooled performance." : "Air-cooled machines offer reliable performance with lower installation complexity. Their efficiency is highest in cooler conditions, and proper ventilation around the condenser is essential for maintaining rated performance."}`,
    `The ${machine.cooling.toLowerCase()} heat rejection method influences both energy consumption and installation requirements. ${machine.cooling === "Water Cooling" ? "Water-cooled systems achieve lower condensing temperatures, reducing the compressor's pressure ratio and energy draw. This makes them particularly efficient in facilities where water supply and treatment infrastructure already exist." : "Air-cooled condensers use fans to dissipate heat, requiring no water supply. While they consume additional fan power, the overall system simplicity and reduced maintenance often result in lower total ownership costs."}`,
  ]

  const operatingParas = [
    `For operations running continuously, the daily energy cost should be factored into your operating budget. The ${machine.compressor} compressor in this model is designed for efficient part-load operation, meaning actual energy consumption may be lower during periods of reduced ice demand.`,
    `When planning your operating budget, factor in the continuous-duty energy consumption of approximately ${dailyKwh} kWh per day. The ${machine.compressor} compressor is designed to modulate power draw based on actual ice demand, so real-world energy use may be lower than the theoretical maximum during partial-load conditions.`,
    `The ${machine.name}'s ${machine.compressor} compressor incorporates efficiency features that reduce energy consumption during periods of lower ice demand. While full-load operation consumes approximately ${machine.power} kW, the average power draw over a 24-hour cycle is typically lower, helping to reduce overall operating costs.`,
    `Beyond the headline efficiency figures, the ${machine.compressor} compressor in this ${type} ice machine is engineered for real-world conditions. It operates efficiently across a range of load profiles, meaning your actual energy costs may be lower than estimates based on full-load continuous operation.`,
    `To optimize energy costs with the ${machine.name}, consider the daily ice demand profile of your facility. The ${machine.compressor} compressor performs efficiently at partial load, so matching production to actual consumption — rather than running continuously — can further reduce the ${kwPerTon} kW per ton operating cost.`,
    `The ${machine.compressor} compressor's part-load capability means the ${machine.name} adjusts its power draw to match ice demand. This intelligent operation typically results in lower average energy consumption than the full-load rating of ${machine.power} kW would suggest, delivering savings over the machine's service life.`,
  ]

  return [pickLocale(locale, 'machine-energy-p1', energyFirst, machine.slug, 3), pickLocale(locale, 'machine-energy-cooling', coolingParas, machine.slug, 4), pickLocale(locale, 'machine-energy-operating', operatingParas, machine.slug, 5)]
}

// ---- Purchasing Advice ----

export function getBuyingAdviceTitle(machine: Machine, locale: Locale = 'en'): string {
  const titles = [
    `Purchasing Considerations for a ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `Buying Guide: ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `What to Consider When Buying a ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `${machine.capacity} Ton ${machine.type} Ice Machine: A Complete Buying Guide`,
    `How to Choose the Right ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `Key Factors When Purchasing the ${machine.name}`,
    `${machine.name} Buying Guide: What You Need to Know`,
    `Essential Considerations for Your ${machine.capacity} Ton Ice Machine Purchase`,
    `${machine.capacity} Ton ${machine.type} Ice Machine: Investment Analysis`,
    `Selecting the Perfect ${machine.capacity} Ton ${machine.type} Ice Machine: A Buyer's Perspective`,
    `What to Look for in a ${machine.capacity} Ton ${machine.type} Ice Machine`,
    `A Practical Buying Guide for the ${machine.name}`,
  ]
  return pickLocale(locale, 'machine-buying-title', titles, machine.slug, 7)
}

export function getBuyingAdviceContent(machine: Machine, locale: Locale = 'en'): string[] {
  const isSW = machine.name.toLowerCase().includes("seawater")
  const label = capacityLabel(machine.capacity)
  const type = machineType(machine)
  const items: string[] = []

  // Slot 0 - Daily ice requirement
  const slot0 = [
    `Daily ice requirement: With ${machine.capacity} tons per day capacity, this machine suits operations that need ${machine.capacity >= 10 ? "large-scale continuous" : "reliable daily"} ice supply for ${machine.industry[0]?.toLowerCase() || "industrial"} applications.`,
    `Production capacity: The ${machine.name} produces ${machine.capacity} tons of ${type} ice daily, making it an ideal fit for ${machine.industry[0]?.toLowerCase() || "industrial"} operations with sustained ice demand throughout the day.`,
    `Capacity assessment: At ${machine.capacity} tons per day, this ${type} ice machine meets the needs of ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities requiring a consistent and dependable ice supply for their daily processes.`,
    `Output evaluation: Consider whether ${machine.capacity} tons of daily ice production aligns with your peak and average demand. This ${label} machine handles continuous operation for ${machine.industry[0]?.toLowerCase() || "industrial"} applications with room to spare during high-demand periods.`,
    `Daily output planning: Evaluate your facility's ice consumption patterns against the ${machine.capacity}-ton-per-day capacity of this ${type} ice machine. It is designed for ${machine.industry[0]?.toLowerCase() || "industrial"} environments with steady production requirements and occasional peak loads.`,
    `Matching capacity to demand: The ${machine.name} offers ${machine.capacity} tons of daily production capacity. For ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} operations, this level of output provides a comfortable buffer for peak demand periods while maintaining efficiency during normal operation.`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot0', slot0, machine.slug, 8))

  // Slot 1 - Installation requirements
  const slot1 = [
    `Installation requirements: This unit requires ${machine.dimensions} of floor space and a ${machine.voltage} power supply. ${machine.cooling === "Water Cooling" ? "A water supply line with adequate flow and drainage is needed for the water-cooled condenser." : "Ensure adequate ventilation around the unit for proper air-cooled condenser operation."}`,
    `Site preparation: The ${machine.name} occupies ${machine.dimensions} and requires a ${machine.voltage} electrical connection. ${machine.cooling === "Water Cooling" ? "Plan for water supply and drainage lines to support the water-cooled condenser system." : "Ensure sufficient airflow around the air-cooled condenser for optimal heat rejection."}`,
    `Installation considerations: Verify that your facility can accommodate the ${machine.dimensions} footprint and ${machine.voltage} power requirement. ${machine.cooling === "Water Cooling" ? "The water-cooled design needs access to a reliable water source and drainage." : "The air-cooled system requires unobstructed airflow and adequate ventilation space."}`,
    `Space and utilities: Before purchasing, confirm the ${machine.dimensions} footprint and ${machine.voltage} power availability. ${machine.cooling === "Water Cooling" ? "Water supply and drainage infrastructure are necessary for proper water-cooled operation." : "Proper ventilation clearance around the air-cooled condenser is essential for efficient operation."}`,
    `Facility readiness: The ${machine.name} requires ${machine.dimensions} of floor area and a ${machine.voltage} power supply. ${machine.cooling === "Water Cooling" ? "Factor in water line installation and drainage for the water-cooled condenser." : "Allow adequate clearance for air circulation around the air-cooled condenser unit."}`,
    `Pre-installation checklist: Ensure your facility has ${machine.dimensions} of available space and a ${machine.voltage} power source. ${machine.cooling === "Water Cooling" ? "The water-cooled system requires plumbing connections for supply and return water lines." : "The air-cooled design needs proper ventilation clearance and ambient temperatures within specified limits."}`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot1', slot1, machine.slug, 9))

  // Slot 2 - Operating environment
  const slot2 = [
    `Operating environment: ${isSW ? "Built with titanium evaporator for seawater ice production — ideal for fishing vessels, fishery ports, and coastal installations where corrosion resistance is critical." : "Suitable for standard industrial environments. The ${machine.evaporator} evaporator provides reliable ice quality for food processing and cold chain applications."}`,
    `Environmental suitability: ${isSW ? `This seawater flake ice machine is designed for marine environments, featuring corrosion-resistant materials throughout. Ideal for fishing vessels, harbors, and coastal processing facilities where saltwater exposure is constant.` : `Designed for industrial environments, this ${type} ice machine performs reliably in ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} settings with standard operating conditions and ambient temperatures.`}`,
    `Application environment: ${isSW ? `Purpose-built for seawater ice production, this machine excels in marine and coastal applications where saltwater corrosion resistance is essential for long-term reliability and consistent ice quality.` : `Well-suited for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} environments, this ${type} ice machine delivers consistent performance in typical industrial operating conditions with minimal environmental impact.`}`,
    `Site conditions: ${isSW ? `Rated for seawater use with corrosion-resistant evaporator and components, this machine is the preferred choice for fishing industry and marine applications requiring dependable ice production in saltwater environments.` : `This ${type} ice machine is engineered for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities with standard ambient conditions and ventilation requirements, providing reliable service day after day.`}`,
    `Workspace integration: ${isSW ? `Designed from the ground up for seawater ice making, the corrosion-resistant construction ensures years of reliable service in challenging marine environments where freshwater is scarce.` : `The ${machine.name} integrates into ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} facilities, providing reliable service in standard industrial environments with straightforward installation requirements.`}`,
    `Operating conditions: ${isSW ? `This seawater ice machine is built to withstand corrosive saltwater exposure, making it the go-to choice for fishing vessels, seafood processors, and coastal cold storage facilities that operate in marine environments.` : `Designed for ${machine.industry.slice(0, 2).join(" and ").toLowerCase()} applications, this machine maintains consistent performance under normal industrial operating conditions with efficient ice production.`}`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot2', slot2, machine.slug, 10))

  // Slot 3 - Total cost of ownership
  const slot3 = [
    `Total cost of ownership: Consider the ${machine.warranty} warranty coverage, ${machine.cooling.toLowerCase()} system maintenance requirements, and the ${kwPerTon(machine)} kW/ton efficiency when evaluating long-term operating costs.`,
    `Long-term value: Factor in the ${machine.warranty} warranty, ongoing maintenance of the ${machine.cooling.toLowerCase()} system, and the ${kwPerTon(machine)} kW per ton efficiency when calculating the total cost of ownership over the machine's service life.`,
    `Cost analysis: Beyond the purchase price, account for ${machine.cooling.toLowerCase()} system upkeep, energy costs at ${kwPerTon(machine)} kW per ton, and the protection offered by the ${machine.warranty} warranty. These factors collectively determine the machine's long-term value proposition.`,
    `Investment perspective: Evaluate the ${machine.warranty} warranty terms, routine maintenance schedule for the ${machine.cooling.toLowerCase()} system, and the ${kwPerTon(machine)} kW per ton energy efficiency as key components of the total ownership cost equation for your budget planning.`,
    `Operating economics: The ${kwPerTon(machine)} kW per ton efficiency rating, combined with the ${machine.warranty} warranty and ${machine.cooling.toLowerCase()} system maintenance requirements, gives a comprehensive picture of the ${machine.name}'s long-term operating costs and expected return on investment.`,
    `ROI considerations: When assessing the ${machine.name}'s return on investment, factor in the ${machine.warranty} warranty coverage, periodic ${machine.cooling.toLowerCase()} system servicing, and the energy savings from its ${kwPerTon(machine)} kW per ton efficiency over the machine's anticipated lifespan.`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot3', slot3, machine.slug, 11))

  // Slot 4 - Water quality and treatment (new)
  const slot4 = [
    `Water quality considerations: For optimal ice quality and machine longevity, consider your water source characteristics. ${isSW ? `This seawater model is designed to handle saline water directly, with corrosion-resistant components throughout the water circuit.` : `Using filtered or treated water can reduce scale buildup on the evaporator and extend maintenance intervals for this ${type} ice machine.`}`,
    `Water treatment: The quality of feed water directly affects ice clarity and equipment lifespan. ${isSW ? `This machine is engineered for direct seawater intake, eliminating the need for freshwater supply in marine applications.` : `Consider installing a water filtration system to remove minerals and impurities that can accumulate on the ${machine.evaporator} evaporator over time, reducing efficiency.`}`,
    `Feed water planning: ${isSW ? `No freshwater source is needed — this machine produces ice directly from seawater, making it ideal for marine and coastal installations where fresh water is limited or expensive.` : `Evaluate your local water hardness and consider pre-treatment options to protect the ${machine.evaporator} evaporator and maintain consistent ice quality throughout the machine's service life.`}`,
    `Water supply factors: ${isSW ? "Direct seawater utilization eliminates freshwater costs and logistics, a significant advantage for fishing vessels and coastal processing plants that operate far from municipal water supplies." : "Water hardness and purity affect ice production efficiency. Pre-filtration is recommended to minimize evaporator cleaning frequency and maintain peak performance over the long term."}`,
    `Water management: ${isSW ? `This seawater ice machine automatically handles salinity levels, producing ice suitable for fishery preservation without the need for freshwater blending or desalination equipment.` : `Regular water quality monitoring and periodic descaling help maintain the ${machine.evaporator} evaporator's heat transfer efficiency and extend equipment life, reducing total operating costs.`}`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot4', slot4, machine.slug, 12))

  // Slot 5 - Noise and workplace integration (new)
  const slot5 = [
    `Noise and workplace impact: The ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} system operate at sound levels appropriate for ${machine.industry[0]?.toLowerCase() || "industrial"} environments. Consider placement relative to work areas and noise-sensitive zones in your facility for optimal working conditions.`,
    `Workplace integration: The ${machine.name}'s ${machine.dimensions} footprint and ${machine.cooling.toLowerCase()} operation allow it to be positioned conveniently within existing production areas. ${machine.cooling === "Water Cooling" ? "Water-cooled units are generally quieter than air-cooled alternatives since they lack condenser fan noise, making them better suited for indoor installation near work areas." : "Ensure the installation area provides adequate airflow and consider the fan noise from the air-cooled condenser in your layout planning for operator comfort."}`,
    `Facility layout planning: With dimensions of ${machine.dimensions} and weighing ${machine.weight} kg, plan the ${machine.name}'s location to allow convenient access for operation, maintenance, and ${isSW ? "seawater" : "freshwater"} supply connections. Allow extra clearance for service access.`,
    `Installation location: Choose a location that provides adequate support for the ${machine.weight} kg unit weight and access for routine maintenance. The ${machine.cooling.toLowerCase()} system's requirements should guide your final site selection and preparation.`,
    `Operational footprint: Beyond the ${machine.dimensions} base dimensions, allow additional clearance for condenser access, evaporator maintenance, and electrical connections. Proper planning during the site preparation phase ensures smooth installation and service access throughout the machine's life.`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot5', slot5, machine.slug, 13))

  // Slot 6 - After-sales support (new)
  const slot6 = [
    `After-sales support: The ${machine.warranty} warranty provides coverage for manufacturing defects. Consider extending the coverage and establishing a preventive maintenance schedule with your supplier to maximize the ${machine.name}'s service life and operational reliability.`,
    `Warranty and service: Beyond the standard ${machine.warranty} warranty, inquire about extended service plans and availability of spare parts for the ${machine.compressor} compressor and ${machine.evaporator} evaporator to ensure long-term support.`,
    `Support infrastructure: Verify that replacement components for the ${machine.compressor} compressor, ${machine.evaporator} evaporator, and ${machine.cooling.toLowerCase()} system are readily available through local distributors. The ${machine.warranty} warranty provides a solid foundation for long-term support and peace of mind.`,
    `Maintenance planning: Develop a maintenance schedule aligned with the ${machine.warranty} warranty requirements. Regular servicing of the ${machine.compressor} compressor and ${machine.cooling.toLowerCase()} system will ensure optimal performance and longevity for your investment.`,
    `Service network: Confirm that your supplier offers technical support and spare parts for the ${machine.name}. The ${machine.warranty} warranty coverage and availability of certified technicians in your region are important factors in your purchasing decision and ongoing operational confidence.`,
  ]
  items.push(pickLocale(locale, 'machine-buying-slot6', slot6, machine.slug, 14))

  return items
}

function kwPerTon(m: Machine): string {
  return (m.power / m.capacity).toFixed(1)
}

// ---- FAQ ----

export interface FAQ {
  question: string
  answer: string
}

export function getFAQs(machine: Machine, locale: Locale = 'en'): FAQ[] {
  const faqs: FAQ[] = []

  // FAQ 1 - Production capacity
  const q1 = [
    `How much ice does the ${machine.name} produce per day?`,
    `What is the daily ice output of the ${machine.name}?`,
    `How many tons of ice can the ${machine.name} make in 24 hours?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q0', q1, machine.slug, 20),
    answer: `The ${machine.name} produces ${machine.capacity} tons of ${machineType(machine)} ice per 24-hour period. This is based on standard operating conditions with ${machine.cooling.toLowerCase()} system at ambient temperatures up to 35°C.`,
  })

  // FAQ 2 - Power consumption
  const q2 = [
    `What is the power consumption of the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
    `How much electricity does the ${machine.name} use?`,
    `What are the power requirements for the ${machine.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q1', q2, machine.slug, 21),
    answer: `This ${machine.type.toLowerCase()} ice machine has a rated power consumption of ${machine.power} kW. Under typical continuous operation, daily electricity usage is approximately ${(machine.power * 24).toFixed(0)} kWh. The actual consumption may vary depending on ambient temperature, water temperature, and operating conditions.`,
  })

  // FAQ 3 - Compressor type
  const q3 = [
    `What type of compressor does the ${machine.name} use?`,
    `Which compressor is installed in the ${machine.name}?`,
    `What compressor brand and type does the ${machine.capacity} ton ice machine use?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q2', q3, machine.slug, 22),
    answer: `The ${machine.name} is equipped with a ${machine.compressor} compressor. This compressor is selected for its reliability and efficiency in ${machineType(machine)} ice production applications.`,
  })

  // FAQ 4 - Refrigerant
  const q4 = [
    `What refrigerant does this ${machine.type.toLowerCase()} ice machine use?`,
    `What type of refrigerant is used in the ${machine.name}?`,
    `Which refrigerant does the ${machine.capacity} ton ice machine require?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q3', q4, machine.slug, 23),
    answer: `This ice machine uses ${machine.refrigerant} refrigerant, which provides efficient heat transfer and is widely available for service and maintenance worldwide.`,
  })

  // FAQ 5 - Cooling method
  const q5 = [
    `What cooling method does the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine use?`,
    `How is the ${machine.name} cooled?`,
    `What type of condenser does the ${machine.name} use?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q4', q5, machine.slug, 24),
    answer: `This model features a ${machine.cooling.toLowerCase()} condenser. ${machine.cooling === "Water Cooling" ? "Water-cooled systems provide stable performance in high-temperature environments and are ideal for continuous operation in warm climates." : "Air-cooled systems are simpler to install and maintain, with no need for a separate water supply or water treatment."}`,
  })

  // FAQ 6 - Industries
  const q6 = [
    `What industries is the ${machine.name} suitable for?`,
    `Which applications is the ${machine.name} best suited for?`,
    `What types of businesses use the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q5', q6, machine.slug, 25),
    answer: `This ice machine is designed for use in ${machine.industry.join(", ")}. Its ${machine.capacity} ton daily capacity and ${machineType(machine)} output make it particularly well-suited for these applications.`,
  })

  // FAQ 7 - Dimensions and weight
  const q7 = [
    `What are the dimensions and weight of the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
    `How big is the ${machine.name} and how much does it weigh?`,
    `What is the physical size and weight of this ${machine.type.toLowerCase()} ice machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q6', q7, machine.slug, 26),
    answer: `The dimensions are ${machine.dimensions} and the net weight is ${machine.weight} kg. Please verify clearances for installation and maintenance access before ordering.`,
  })

  // FAQ 8 - Warranty
  const q8 = [
    `What is the warranty period for this ${machine.type.toLowerCase()} ice machine?`,
    `What warranty coverage comes with the ${machine.name}?`,
    `How long is the ${machine.name} warranted for?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q7', q8, machine.slug, 27),
    answer: `This ${machine.type.toLowerCase()} ice machine comes with a ${machine.warranty} warranty covering manufacturing defects. Extended warranty options may be available upon request.`,
  })

  // FAQ 9 - Power supply
  const q9 = [
    `What power supply is required for the ${machine.name}?`,
    `What voltage does the ${machine.name} require?`,
    `What electrical specifications are needed to operate the ${machine.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q8', q9, machine.slug, 28),
    answer: `This ice machine requires a ${machine.voltage} power supply. Please confirm your local electrical specifications match these requirements before installation.`,
  })

  // FAQ 10 - Cooling system benefits
  const q10 = [
    `How does the ${machine.cooling.toLowerCase()} system benefit ice production?`,
    `What are the advantages of the ${machine.cooling.toLowerCase()} system on the ${machine.name}?`,
    `Why choose a ${machine.cooling.toLowerCase()} ice machine for ${machine.industry[0]?.toLowerCase() || "industrial"} applications?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q9', q10, machine.slug, 29),
    answer: `The ${machine.cooling.toLowerCase()} system ${machine.cooling === "Water Cooling" ? "maintains lower condensing temperatures, which reduces compressor energy consumption and extends equipment life. It is particularly effective in warm climates where air-cooled systems may struggle." : "eliminates the need for a continuous water supply, reducing installation complexity and operating costs. It is well-suited for moderate climate conditions."}`,
  })

  // For seawater machines, add a specific FAQ
  if (machine.name.toLowerCase().includes("seawater")) {
    const qSea = [
      `Can the ${machine.name} make ice directly from seawater?`,
      `Does the ${machine.name} require fresh water or can it use seawater?`,
      `How does the ${machine.name} handle saltwater ice production?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'machine-faq-sea', qSea, machine.slug, 30),
      answer: `Yes, this seawater flake ice machine is specifically designed with a ${machine.evaporator} evaporator to resist corrosion when making ice directly from seawater. It includes automatic salinity management and anti-corrosion protection for reliable marine operation.`,
    })
  }

  // Compressor brand FAQ
  if (machine.compressorBrand && machine.compressorBrand !== "Icesnow") {
    const qComp = [
      `Why does this ${machine.type.toLowerCase()} ice machine use a ${machine.compressorBrand} compressor?`,
      `What is special about the ${machine.compressorBrand} compressor in the ${machine.name}?`,
      `How does the ${machine.compressorBrand} compressor benefit the ${machine.name}'s performance?`,
    ]
    faqs.push({
      question: pickLocale(locale, 'machine-faq-comp', qComp, machine.slug, 31),
      answer: `${machine.compressorBrand} compressors are selected for this capacity range because they offer proven reliability and efficiency for ${machine.type.toLowerCase()} ice production at the ${machine.capacity} ton level. The compressor brand is matched to the specific refrigeration load and operating conditions of this model.`,
    })
  }

  // Additional general FAQs (5 new)

  // FAQ 11 - Ice quality
  const q11 = [
    `What is the quality of ice produced by the ${machine.name}?`,
    `Is the ice from the ${machine.name} suitable for direct contact with food?`,
    `What temperature is the ice produced by the ${machine.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q10', q11, machine.slug, 32),
    answer: `The ${machine.name} produces ${machineType(machine)} ice at approximately -5°C to -8°C. The flake ice is dry, non-clumping, and provides rapid cooling without damaging the products it contacts. The ${machine.evaporator} evaporator ensures consistent ice thickness and quality.`,
  })

  // FAQ 12 - Maintenance
  const q12 = [
    `What maintenance does the ${machine.name} require?`,
    `How often should the ${machine.name} be serviced?`,
    `What routine maintenance is needed for the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q11', q12, machine.slug, 33),
    answer: `Routine maintenance for the ${machine.name} includes periodic inspection of the ${machine.compressor} compressor, cleaning of the ${machine.cooling.toLowerCase()} condenser, and monitoring of the ${machine.evaporator} evaporator for scale buildup. A preventive maintenance schedule every 3-6 months is recommended for optimal performance.`,
  })

  // FAQ 13 - Lifespan
  const q13 = [
    `What is the expected lifespan of the ${machine.name}?`,
    `How long does the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine typically last?`,
    `What is the service life of the ${machine.name} with proper maintenance?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q12', q13, machine.slug, 34),
    answer: `With proper maintenance, the ${machine.name} has an expected service life of 10-15 years. Key factors affecting longevity include the ${machine.compressor} compressor maintenance, ${machine.cooling.toLowerCase()} system care, water quality management, and adherence to the ${machine.warranty} warranty guidelines.`,
  })

  // FAQ 14 - Spare parts
  const q14 = [
    `Are spare parts readily available for the ${machine.name}?`,
    `Where can I get replacement parts for the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
    `How easy is it to find spare parts for the ${machine.name}?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q13', q14, machine.slug, 35),
    answer: `Spare parts for the ${machine.name} are available through our global distribution network. Commonly requested components include the ${machine.evaporator} evaporator, filters for the ${machine.cooling.toLowerCase()} system, and consumable parts. Most orders are fulfilled within 5-10 business days.`,
  })

  // FAQ 15 - Ice storage
  const q15 = [
    `Does the ${machine.name} include ice storage?`,
    `How should I store ice from the ${machine.name}?`,
    `What ice storage options are recommended for the ${machine.capacity} ton ${machine.type.toLowerCase()} ice machine?`,
  ]
  faqs.push({
    question: pickLocale(locale, 'machine-faq-q14', q15, machine.slug, 36),
    answer: `The ${machine.name} produces ice continuously and requires a separate ice storage bin or conveying system for collection. We recommend insulated storage bins sized to hold at least 30-50% of the daily production capacity of ${machine.capacity} tons. Proper drainage and cleaning access should be considered in the storage design.`,
  })

  return faqs
}

export function getFAQPageJsonLd(machine: Machine, locale: Locale = 'en'): object {
  const faqs = getFAQs(machine)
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

export function getUseScenarios(machine: Machine, locale: Locale = 'en'): string[] {
  const scenarios = machine.industry.map((ind, idx) => {
    const map: Record<string, string[]> = {
      "Seafood Processing": [
        `In ${ind.toLowerCase()}, this machine provides ${machineType(machine)} ice for rapid chilling of fresh catch, maintaining core temperature during processing, and preserving product quality from dock to delivery.`,
        `This ${machine.capacity}-ton ${machineType(machine)} ice maker serves ${ind.toLowerCase()} facilities by supplying the ice needed for immediate chilling of freshly caught seafood, ensuring freshness throughout the supply chain.`,
        `For ${ind.toLowerCase()} operations, the ${machine.name} delivers ${machineType(machine)} ice that rapidly brings down the temperature of fresh catch, inhibiting bacterial growth and extending shelf life from the moment of harvest.`,
        `${ind.toLowerCase()} facilities rely on the ${machine.name} for a steady supply of food-grade ${machineType(machine)} ice, essential for critical chilling processes that maintain product quality and safety standards during peak seasons.`,
      ],
      "Fishery & Fishing": [
        `For ${ind.toLowerCase()} operations, this ${machine.capacity}-ton ${machineType(machine)} ice maker supplies ice directly to fishing vessels, harbor facilities, and processing lines for immediate preservation of the catch.`,
        `In ${ind.toLowerCase()} applications, the ${machine.name} provides the ice volume needed for both vessel-based fishing operations and shore-side processing, ensuring catch quality from sea to market.`,
        `This ${machineType(machine)} ice machine supports ${ind.toLowerCase()} by producing ice that can be loaded onto fishing vessels before departure or used dockside for immediate catch cooling upon return.`,
        `${ind.toLowerCase()} operations benefit from the ${machine.name}'s reliable ice production, which maintains the cold chain from the moment fish are brought aboard through processing and distribution to customers.`,
      ],
      "Food Processing": [
        `Within ${ind.toLowerCase()}, this ice machine delivers ${machineType(machine)} ice for ingredient temperature control, mixing processes, and end-product cooling across production lines.`,
        `The ${machine.name} supports ${ind.toLowerCase()} operations by providing consistent ${machineType(machine)} ice for dough temperature management, sauce cooling, and rapid product chilling after heat processing steps.`,
        `${ind.toLowerCase()} facilities use the ${machine.name}'s ${machine.capacity}-ton daily output for precise temperature control during mixing, grinding, and blending operations where heat buildup can compromise product quality and consistency.`,
        `In ${ind.toLowerCase()}, consistent ${machineType(machine)} ice from the ${machine.name} helps maintain HACCP compliance by ensuring rapid cooling of cooked products through the temperature danger zone, enhancing food safety.`,
      ],
      "Supermarket & Retail": [
        `In ${ind.toLowerCase()} settings, this unit provides display ice for seafood counters and storage ice for back-of-house inventory, ensuring product freshness throughout the day.`,
        `For ${ind.toLowerCase()} businesses, the ${machine.name} supplies both presentation-quality ice for fresh seafood displays and bulk ice for cold storage, reducing dependency on external ice suppliers and delivery schedules.`,
        `This ${machineType(machine)} ice machine helps ${ind.toLowerCase()} operations maintain attractive seafood displays while ensuring sufficient backup ice for inventory preservation during peak hours and holiday rushes.`,
        `${ind.toLowerCase()} locations use the ${machine.name} to produce ice on-site, eliminating delivery logistics and ensuring ice availability during busy periods when supplier delivery may be delayed or insufficient.`,
      ],
      "Cold Chain Logistics": [
        `For ${ind.toLowerCase()}, this ${machineType(machine)} ice machine generates the ice needed for insulated transport containers, ensuring temperature integrity during long-distance shipping.`,
        `In ${ind.toLowerCase()}, the ${machine.name} produces the ${machineType(machine)} ice required for packing perishable shipments, maintaining cold chain integrity from warehouse to final destination over extended transit times.`,
        `This ${machine.capacity}-ton ice machine supports ${ind.toLowerCase()} operations by producing ice for refrigerated containers and transport packaging, critical for temperature-sensitive cargo during summer months and long-haul routes.`,
        `${ind.toLowerCase()} providers use the ${machine.name} to generate consistent ${machineType(machine)} ice supply for their shipping operations, ensuring products arrive at their destination within required temperature ranges and quality specifications.`,
      ],
      "Chemical & Industrial": [
        `${ind.toLowerCase()} facilities use this machine's ${machineType(machine)} ice for process cooling, reaction temperature control, and emergency cooling applications.`,
        `In ${ind.toLowerCase()} settings, the ${machine.name} provides the ${machineType(machine)} ice needed for exothermic reaction control, batch cooling, and temperature-sensitive manufacturing processes that require precise thermal management.`,
        `This ${machineType(machine)} ice machine serves ${ind.toLowerCase()} applications where precise temperature management is critical for product quality, safety compliance, and process efficiency during production cycles.`,
        `${ind.toLowerCase()} operations depend on the ${machine.name} for reliable process cooling, using ${machineType(machine)} ice to maintain optimal reaction temperatures, prevent thermal runaway events, and ensure consistent product quality across batches.`,
      ],
      "Catering": [
        `In ${ind.toLowerCase()} applications, this ice maker delivers food-grade ${machineType(machine)} ice for buffet displays, beverage service, and food storage.`,
        `For ${ind.toLowerCase()} businesses, the ${machine.name} provides high-quality ${machineType(machine)} ice that elevates food presentation while meeting food safety requirements for direct food contact and consumption.`,
        `This ${machineType(machine)} ice machine supports ${ind.toLowerCase()} operations by producing ice for salad bars, seafood buffets, beverage stations, and temporary cold storage during large events and busy service periods.`,
        `In ${ind.toLowerCase()}, the ${machine.name} ensures a continuous supply of hygienic ${machineType(machine)} ice for both front-of-house presentation and back-of-house food storage, maintaining quality across all service areas.`,
      ],
    }
    const variants = map[ind]
    return variants
      ? pickLocale(locale, 'machine-use-scenarios', variants, machine.slug, idx + 40)
      : `In ${ind.toLowerCase()} applications, this ${machine.capacity}-ton ${machineType(machine)} ice machine provides reliable ice production for daily operational needs.`
  })
  return scenarios
}
