import rawIceCrusherMachines from "@/data/ice-crusher-machines.json"
import { IceCrusherMachine } from "./types"

const machines = rawIceCrusherMachines as IceCrusherMachine[]

export function getAllIceCrusherMachines(): IceCrusherMachine[] {
  return machines
}

export function getIceCrusherMachineBySlug(slug: string): IceCrusherMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllIceCrusherMachineSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedIceCrusherMachines(current: IceCrusherMachine, limit = 4): IceCrusherMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
