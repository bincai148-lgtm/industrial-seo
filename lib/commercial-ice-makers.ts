import rawCommercialIceMakers from "@/data/commercial-ice-makers.json"
import { CommercialIceMachine } from "./types"

const machines = rawCommercialIceMakers as CommercialIceMachine[]

export function getAllCommercialIceMakers(): CommercialIceMachine[] {
  return machines
}

export function getCommercialIceMakerBySlug(slug: string): CommercialIceMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllCommercialIceMakerSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedCommercialIceMakers(current: CommercialIceMachine, limit = 4): CommercialIceMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
