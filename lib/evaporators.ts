import rawEvaporators from "@/data/evaporators.json"
import { Evaporator } from "./types"

const evaporators = rawEvaporators as Evaporator[]

export function getAllEvaporators(): Evaporator[] {
  return evaporators
}

export function getFreshWaterEvaporators(): Evaporator[] {
  return evaporators.filter(e => !e.isSeawater)
}

export function getSeawaterEvaporators(): Evaporator[] {
  return evaporators.filter(e => e.isSeawater)
}

export function getEvaporatorBySlug(slug: string): Evaporator | undefined {
  return evaporators.find(e => e.slug === slug)
}

export function getAllEvaporatorSlugs(): string[] {
  return evaporators.map(e => e.slug)
}

export function getFreshWaterEvaporatorSlugs(): string[] {
  return getFreshWaterEvaporators().map(e => e.slug)
}

export function getSeawaterEvaporatorSlugs(): string[] {
  return getSeawaterEvaporators().map(e => e.slug)
}

export function getRelatedEvaporators(current: Evaporator, limit = 4): Evaporator[] {
  const pool = evaporators.filter(e => e.slug !== current.slug && e.isSeawater === current.isSeawater)
  const sorted = [...pool]
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
