import rawBlockIceMachines from "@/data/block-ice-machines.json"
import { BlockIceMachine } from "./types"

const machines = rawBlockIceMachines as BlockIceMachine[]

export function getAllBlockIceMachines(): BlockIceMachine[] {
  return machines
}

export function getBlockIceMachineBySlug(slug: string): BlockIceMachine | undefined {
  return machines.find(m => m.slug === slug)
}

export function getAllBlockIceMachineSlugs(): string[] {
  return machines.map(m => m.slug)
}

export function getRelatedBlockIceMachines(current: BlockIceMachine, limit = 4): BlockIceMachine[] {
  const sorted = [...machines].filter(m => m.slug !== current.slug)
  sorted.sort((a, b) => Math.abs(a.capacity - current.capacity) - Math.abs(b.capacity - current.capacity))
  return sorted.slice(0, limit)
}
