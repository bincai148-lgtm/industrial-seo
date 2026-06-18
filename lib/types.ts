export interface Machine {
  slug: string
  name: string
  type: string
  capacity: number
  unit: string
  power: number
  cooling: string
  refrigerant: string
  brand: string
  warranty: string
  popularRegions: string[]
  dimensions: string
  weight: number
  evaporator: string
  compressor: string
  compressorBrand?: string
  voltage: string
  price: string
  image?: string
  description: string
  features: string[]
  industry: string[]
  relatedTools: string[]
}

export interface Industry {
  slug: string
  name: string
  description: string
  icon: string
}

export interface Brand {
  slug: string
  name: string
  description: string
  origin: string
}

export interface Region {
  slug: string
  name: string
  description: string
}

export interface Evaporator {
  slug: string
  name: string
  capacity: number
  unit: string
  refrigerationCapacity: number
  reducerPower: number
  waterPumpPower: number
  iceFallingHoleDiameter: string
  dimensions: string
  weight: number
  description: string
  features: string[]
  isSeawater?: boolean
}

export interface CubeIceMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  refrigerationCapacity: number
  totalPower: number
  compressorBrand: string
  compressorPower: number
  waterPumpPower: number
  refrigerant: string
  coolingMode: string
  dimensions: string
  weight: number
  description: string
  features: string[]
}

export interface CommercialIceMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  iceBinCapacity: number
  powerSupply: string
  power: number
  type: string
  coolingMode: string
  dimensions: string
  description: string
  features: string[]
}

export interface TubeIceMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  refrigerationCapacity: number
  totalPower: number
  compressorBrand: string
  compressorPower: number
  iceCutterPower: number
  waterPumpPower: number
  refrigerant: string
  coolingMode: string
  dimensions: string
  weight: number
  description: string
  features: string[]
}

export interface BlockIceMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  refrigerationCapacity: number
  totalPower: number
  compressorPower: number
  compressorBrand: string
  powerOfLiftingDeviceMotor: number
  coolingWay: string
  iceWeight: string
  dimensions: string
  iceHarvestWay: string
  description: string
  features: string[]
}

export interface IceBlockMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  compressorPower: number
  compressorBrand: string
  coolingWay: string
  iceWeight: string
  description: string
  features: string[]
}

export interface IceCrusherMachine {
  slug: string
  name: string
  capacity: number
  unit: string
  capacityRange: string
  feederSize: string
  motorPower: number
  dimensions: string
  description: string
  features: string[]
}
