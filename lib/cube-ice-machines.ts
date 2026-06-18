import rawCubeIceMachines from "@/data/cube-ice-machines.json"
import { CubeIceMachine } from "./types"

const machines = rawCubeIceMachines as CubeIceMachine[]

export function getAllCubeIceMachines(): CubeIceMachine[] {
  return machines
}

export function getCubeIceMachineBySlug(slug: string): CubeIceMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllCubeIceMachineSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedCubeIceMachines(current: CubeIceMachine, limit = 4): CubeIceMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
