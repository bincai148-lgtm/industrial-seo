import rawTubeIceMachines from "@/data/tube-ice-machines.json"
import { TubeIceMachine } from "./types"

const machines = rawTubeIceMachines as TubeIceMachine[]

export function getAllTubeIceMachines(): TubeIceMachine[] {
  return machines
}

export function getTubeIceMachineBySlug(slug: string): TubeIceMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllTubeIceMachineSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedTubeIceMachines(current: TubeIceMachine, limit = 4): TubeIceMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
