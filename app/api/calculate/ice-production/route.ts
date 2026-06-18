import { NextResponse } from "next/server"

const latentHeatOfIce = 334 // kJ/kg
const specificHeatOfWater = 4.186 // kJ/kg·°C

// Specific heat of common food products (kJ/kg·°C)
const productSpecificHeat: Record<string, number> = {
  fish: 3.18,
  seafood: 3.18,
  meat: 2.8,
  poultry: 3.1,
  vegetables: 3.35,
  dairy: 3.45,
  beverage: 4.0,
  concrete: 0.92,
  chemical: 2.0,
  other: 3.3,
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      productType = "other",
      quantity = 1000,
      initialTemp = 25,
      targetTemp = 4,
      coolingTime = 4,
    } = body

    const cp = productSpecificHeat[productType] || productSpecificHeat.other
    const deltaT = Math.max(0, initialTemp - targetTemp)

    // Heat to be removed (kJ)
    const heatToRemove = quantity * cp * deltaT

    // Ice needed (kg)
    const iceNeeded = heatToRemove / latentHeatOfIce

    // Account for melting loss (~15%)
    const iceWithLoss = iceNeeded * 1.15

    // Daily capacity needed (tons/day)
    const dailyCapacityTons = Math.ceil((iceWithLoss / coolingTime) * 24 / 1000 * 10) / 10

    // Ice type recommendations
    let recommendedTypes: string[] = ["Flake Ice"]
    if (dailyCapacityTons > 5) recommendedTypes.push("Tube Ice")
    if (dailyCapacityTons > 15) recommendedTypes.push("Block Ice")
    if (dailyCapacityTons > 3 && productType === "concrete") recommendedTypes.push("Plate Ice")

    return NextResponse.json({
      quantity,
      productType,
      initialTemp,
      targetTemp,
      deltaT,
      coolingTime,
      heatToRemove: Math.round(heatToRemove),
      iceNeeded: Math.round(iceNeeded * 100) / 100,
      iceWithLoss: Math.round(iceWithLoss * 100) / 100,
      dailyCapacityTons,
      recommendedTypes,
    })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
