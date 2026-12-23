import type {P} from './geometry'

export type Site = {
  name: string
  x: number
  z: number
  omit: string[]
  footprints: P[][]
}
export type Visit = {
  name: string
  pos: P
  angle: number
  pitch?: number
  height?: number
  detail: string
}

// Keep the walkable plan independent of the renderer. The same geometry
// supplies the map, collisions and the check of paths between entrances.
export type District = {
  sites: Site[]
  visits: Visit[]
  passages: P[][]
  level?: (p: P, previousHeight?: number) => number | undefined
  // A spiral stair can put several floors above one point on the map.
  // Return undefined outside its volume to use the usual street tests.
  limit?: (p: P, previousHeight: number, padding: number) => P | undefined
  blocked?: (p: P, y: number) => boolean | undefined
}
