import { NextResponse } from "next/server"

// Heat transfer coefficients by insulation type (W/m²·°C)
const insulationUValues: Record<string, number> = {
  poor: 1.5,
  standard: 0.8,
  good: 0.5,
  excellent: 0.3,
}

// Heat gain per person (W)
const heatPerPerson = 150

// Lighting load (W/m²)
const lightingWattage = 10

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      length = 5,
      width = 4,
      height = 3,
      ambientTemp = 35,
      targetTemp = 5,
      insulation = "standard",
      people = 0,
      equipmentPower = 0,
      airChanges = 2,
    } = body

    const uValue = insulationUValues[insulation] || insulationUValues.standard
    const deltaT = Math.max(0, ambientTemp - targetTemp)

    // Surface area (m²)
    const floorArea = length * width
    const wallArea = 2 * (length + width) * height
    const totalSurfaceArea = floorArea + wallArea

    // Transmission heat gain (W)
    const transmissionLoad = totalSurfaceArea * uValue * deltaT

    // Air change heat gain (W)
    const roomVolume = length * width * height
    const airDensity = 1.2 // kg/m³
    const specificHeatAir = 1.005 // kJ/kg·°C
    const airChangeLoad = (roomVolume * airDensity * specificHeatAir * deltaT * airChanges) / 3.6 // Convert kJ to Wh

    // Internal heat gains
    const peopleLoad = people * heatPerPerson
    const lightingLoad = floorArea * lightingWattage
    const equipmentLoad = equipmentPower

    // Total load
    const totalLoadW = transmissionLoad + airChangeLoad + peopleLoad + lightingLoad + equipmentLoad
    const totalLoadkW = Math.round(totalLoadW / 1000 * 100) / 100

    // Safety factor 20%
    const totalLoadWithSafety = Math.round(totalLoadkW * 1.2 * 100) / 100

    // Recommended machine type
    let recommendedTypes: string[] = []
    if (totalLoadWithSafety <= 10) {
      recommendedTypes = ["Flake Ice", "Tube Ice"]
    } else if (totalLoadWithSafety <= 30) {
      recommendedTypes = ["Flake Ice", "Plate Ice", "Tube Ice"]
    } else {
      recommendedTypes = ["Block Ice", "Plate Ice", "Flake Ice"]
    }

    return NextResponse.json({
      roomVolume: Math.round(roomVolume * 100) / 100,
      totalSurfaceArea: Math.round(totalSurfaceArea * 100) / 100,
      deltaT,
      transmissionLoad: Math.round(transmissionLoad),
      airChangeLoad: Math.round(airChangeLoad),
      peopleLoad,
      lightingLoad,
      equipmentLoad,
      totalLoadkW,
      totalLoadWithSafety,
      recommendedTypes,
      breakdown: {
        transmission: `${Math.round(transmissionLoad / totalLoadW * 100)}%`,
        airChanges: `${Math.round(airChangeLoad / totalLoadW * 100)}%`,
        internal: `${Math.round((peopleLoad + lightingLoad + equipmentLoad) / totalLoadW * 100)}%`,
      },
    })
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
