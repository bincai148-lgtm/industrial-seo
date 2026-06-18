import rawIceBlockMachines from "@/data/ice-block-machines.json"
import { IceBlockMachine } from "./types"

const machines = rawIceBlockMachines as IceBlockMachine[]

export function getAllIceBlockMachines(): IceBlockMachine[] {
  return machines
}

export function getIceBlockMachineBySlug(slug: string): IceBlockMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllIceBlockMachineSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedIceBlockMachines(current: IceBlockMachine, limit = 4): IceBlockMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
