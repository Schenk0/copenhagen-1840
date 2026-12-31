import {knipDeck} from './bro75/site'
import {seed as cellar} from './saebe/plan'
import {cellarCamera,cellarWalls} from './saebe/site'
import {innSeed} from './hjorter/plan'
import {fladerneJetty} from './fladerne/site'
import {frontage,ranges} from './backyards/layout'
import {pond,plankSpans} from './garden/site'
import {outerSpans} from './langelinie/site'
import {greenSpan,moat} from './rosenborg/water'
import {sites as districtSites, replaced, levels, limits, ceilings, visits} from './survey'
import type {Site, Visit} from './district'
import returns from '../data/returns.json'
import {arcadeLevel} from './bankPlan'
import {rampLevel,hallLevel,exchangeAxis} from './boursePlan'
import {landing,walkSides} from './landing'
import {custom,precincts} from './courts'
import {numberedHouses,propertyLines} from './properties'
import {openShops} from './shopfront'
import sites from '../data/landmarks.json'
import land from '../data/waters.json'
export {inside} from './geometry'
import { type P, clamp, dist, inside } from './geometry'

export const cornerStreets = new Map(returns.map(([id,...sides]) => [propertyLines[id][1],sides]))
export const houses = numberedHouses
  // The coach inn has two street houses on No. 12. Keep its rear gate.
  .filter(([id,,seed])=>seed!==innSeed&&!custom.has(id)&&!replaced.has(id))

// Carriage gates divide the ground floor in two. Upper storeys still
// use the original footprint and the same numbering as the street.
export const streetSolids=houses.flatMap(([,p,id])=>id===cellar?cellarWalls:openShops.get(id)?.walls??frontage(id,p))
for(const [p] of ranges)streetSolids.push(p)

export const civic = sites as Site[]
export const landmarks=[...civic.filter(s=>!replaced.has(s.omit[0])),...precincts,...districtSites]
// A new district may still share parts of the old footprint. Prefer the updated label.
export const namedSites=[...new Map(landmarks.map(site=>[site.name,site])).values()]
const {water:canals,bridges:crossings,green,ridges}=land as {
  water: P[][]
  bridges: [number, number, number, number, number][]
  green: P[][]
  ridges: P[][]
  ravelin: P[]
  amagerRavelin: P[]
  easternRavelin: P[]
}

export {green,ridges}
export const water=[...canals,moat,pond]
export const bridges=[...crossings,greenSpan,...plankSpans,...outerSpans,fladerneJetty]
const decks=bridges.map(([x,z,u,v,width],index)=>({
  index,x,z,dx:u-x,dz:v-z,length:Math.hypot(u-x,v-z),width,
}))

// Approximate centre line of the walk.geojson sketch in metres, with a
// short approach from the south end of the square to the first stop.
export const route: P[] = [
  [-208.68, -215.6],
  [-202, -231],
  [-189.869, -230.764],
  [-175, -245],
  [-156, -264],
  [-94, -350],
  [-66, -340],
  [-35, -322],
  [-15, -298],
  [5, -265],
  [26, -224],
  [51, -164],
  [9, -145],
  [51, -164],
  [68, -124],
  [83, -67],
  [62, -33],
  [26, -25],
  [-17, -11],
  [-57, 7],
  [-94, 29],
]
export const stops: Visit[] = [
  {
    name: 'Ulfeldts Plads',
    pos: route[0],
    angle: 0.413,
    detail:
      'Look past the traders’ huts to the stone pillar. A daguerreotype attributed to Peter Faber shows this square in 1840. His family kept a locksmith’s workshop here. The square spans about 39 m across the walk. When the market closed in 1842, 29 traders held pitches here. The number of huts, layout and open shutters are estimates.',
  },
  {
    name: 'Løvstræde',
    pos: [-119, -314],
    angle: 0.56,
    detail:
      'Look left for the brewery at Frimands 123. The property lines were roughly 7½ m apart across the street here. The post yard opposite had a narrow exit. Both yards can be explored on foot. Their gates are reconstructions. The February census lists 22 people in three households here.',
  },
  {
    name: 'Amagertorv',
    pos: route[12],
    angle: 1.99,
    detail:
      'This is the western detour on the walk. Turn back towards the wide market square left by the rebuilding after the fire of 1795.',
  },
  {
    name: 'Højbro Plads',
    pos: [77, -89],
    angle: 3.484,
    detail:
      'Wednesday was a market day for growers from Amager. Look for their carts and baskets on the way down to the canal. The two water pumps and the traders around them draw on Sally Henriques’ painting from 1844.',
  },
  {
    name: 'Gammel Strand',
    pos: route[20],
    angle: -0.13,
    detail:
      'An auction at Strand 16 was advertised for nine this morning. Printed muslins, lace and silk gloves were among the goods listed on 5 June.',
  },
  {
    name:'Børsen',
    pos:exchangeAxis.point(-80.874,.137),
    angle:Math.atan2(exchangeAxis.dx,-exchangeAxis.dz),
    detail:'Take the ramp and walk through the exchange. People used this shortcut to Christianshavn often enough for the merchants to complain about it in 1833. Inside, keep left for the passage or turn right for the auction room.'
  },
]
export const viewpoints = [...stops,...visits]
export function measure(path:P[]) {
  const distances=[0]
  for(let i=1;i<path.length;i++) distances.push(distances[i-1]+dist(path[i-1],path[i]))
  const length=distances.at(-1)!
  function at(metres:number):P {
    const d=clamp(metres,0,length)
    const i=Math.max(1,distances.findIndex(x=>x>=d))
    const [x,z]=path[i-1], [u,v]=path[i]
    const t=(d-distances[i-1])/(distances[i]-distances[i-1])
    return [x+(u-x)*t,z+(v-z)*t]
  }
  return {path,distances,length,at}
}
export const {distances,length,at:onWalk}=measure(route)

// Sample a short tangent across each bend so the lateral offset turns gradually.
// Use the same collision sweep as the player to steer round stoops and stalls.
export function pedestrian(d: number, side: number): P {
  const centre = onWalk(d)
  const [x, z] = onWalk(d - 1.6),
    [u, v] = onWalk(d + 1.6)
  return move(centre, ((z - v) * side) / 3.2, ((u - x) * side) / 3.2)
}

const cells = new Map<string, Edge[]>()
type Edge = { a: P; b: P; kind: 'shore' | 'wall' | 'rail' | 'building' }
export const blockSize=12
const cell = (x: number) => Math.floor(x / blockSize)
export function blockEdges(x:number,z:number){
  return cells.get(x+','+z)
}
function edge(a: P, b: P, kind: Edge['kind']) {
  const e = { a, b, kind }
  for (let i = cell(Math.min(a[0], b[0]) - 1); i <= cell(Math.max(a[0], b[0]) + 1); i++) {
    for (let j = cell(Math.min(a[1], b[1]) - 1); j <= cell(Math.max(a[1], b[1]) + 1); j++) {
      const k = i + ',' + j
      if (!cells.has(k)) cells.set(k, [])
      cells.get(k)!.push(e)
    }
  }
}
export function barrier(p: P[], kind: Edge['kind'] = 'wall') {
  for (let i = 0; i < p.length; i++) edge(p[i], p[(i + 1) % p.length], kind)
}
export const obstacles: P[][] = []
export function prop(p: P[]) {
  barrier(p)
  obstacles.push(p)
}
for (const p of streetSolids) barrier(p,'building')
for (const l of landmarks) for (const p of l.footprints) barrier(p,'building')
for (const p of water) barrier(p, 'shore')
for(const side of walkSides) barrier(side,'rail')
const nearby = ([x, z]: P) => cells.get(cell(x) + ',' + cell(z)) ?? []
export function projection([x, z]: P, [a, b]: P, [u, v]: P) {
  const dx = u - a,
    dz = v - b
  return clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1), 0, 1)
}
export function nearest(p: P, a: P, b: P): P {
  const t = projection(p, a, b)
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}
export function bridge([x, z]: P) {
  for(const deck of decks){
    const {dx,dz,length,width}=deck
    const a=x-deck.x,b=z-deck.z
    const s=(a*dx+b*dz)/length
    if(s>-.65&&s<length+.65&&Math.abs(a*dz-b*dx)<length*(width/2-.14))return true
  }
  return false
}
export function footing(p:P, previousHeight=0){
  for(const level of levels){
    const y=level(p, previousHeight)
    if(y!==undefined)return y
  }
  const low=landing(p)
  if(low)return low.height
  const ramp=rampLevel(p)??hallLevel(p)??arcadeLevel(p)
  if(ramp!==undefined)return ramp
  const [x,z]=p
  for(const deck of decks){
    const {dx,dz,length,width}=deck
    const a=x-deck.x,b=z-deck.z
    const s=(a*dx+b*dz)/length
    if(s<0||s>length||Math.abs(a*dz-b*dx)>length*width*.5)continue
    if(deck.index===0)return highDeck(s,length)
    return deck.index===6?knipDeck(s,length):.109
  }
  return 0
}

export function highDeck(s:number,l:number){
  return .048+1.624*clamp((Math.min(s,l-s)-.41)/(l*.5-1.6),0,1)
}
export const bounds = { west: -1510, east: 2110, north: -2250, south: 1010 }
// Extend only the road and neighbouring yards on Vesterbro and the
// Østerbro road at the northern end of Sortedams Sø. Both the
// walking guide and the player's collision sweep use these boundaries.
for(const [a,b] of [[bounds.west-2,-265],[12,bounds.east+2]]){
  prop([[a,bounds.north-2],[b,bounds.north-2],[b,-2150],[a,-2150]])
}
for(const [a,b] of [[bounds.north-2,273],[586,bounds.south+2]]){
  prop([[bounds.west-2,a],[-1308,a],[-1308,b],[bounds.west-2,b]])
}
export function open(p: P) {
  return (
    p[0] > bounds.west &&
    p[0] < bounds.east &&
    p[1] > bounds.north &&
    p[1] < bounds.south &&
    (bridge(p) || !!landing(p) || !water.some((poly) => inside(p, poly))) &&
    !streetSolids.some((poly) => inside(p, poly)) &&
    !landmarks.some((l) => l.footprints.some((poly) => inside(p, poly))) &&
    !obstacles.some((poly) => inside(p, poly)) &&
    nearby(p).every((e) => dist(p, nearest(p, e.a, e.b)) > 0.45 || (e.kind === 'shore' && (bridge(p)||!!landing(p))))
  )
}
// Sweep in short steps so sprinting still respects thin quays and oblique walls.
export function move(p: P, dx: number, dz: number, height?: number): P {
  const radius = 0.38
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.18))
  sweep: for (let j = 0; j < n; j++) {
    const q: P = [
      clamp(p[0] + dx / n, bounds.west, bounds.east),
      clamp(p[1] + dz / n, bounds.north, bounds.south),
    ]
    if (height!==undefined) for(const limit of limits){
      const adjusted=limit(q,height,radius)
      if(adjusted){
        p=adjusted
        height=footing(p,height)
        continue sweep
      }
    }
    // A busy cell has many stall edges. Project only within reach of
    // the shoulder, and sweep again only if contact moved the point.
    for (let i = 0; i < 2; i++) {
      let contact = false
      for (const e of nearby(q)) {
        const { a, b } = e
        if (q[0] < Math.min(a[0], b[0]) - radius || q[0] > Math.max(a[0], b[0]) + radius ||
            q[1] < Math.min(a[1], b[1]) - radius || q[1] > Math.max(a[1], b[1]) + radius) continue
        if (e.kind === 'shore' && (bridge(q)||landing(q))) continue
        const hit = nearest(q, a, b),
          d = dist(q, hit)
        if (d < radius && d > 0) {
          q[0] = hit[0] + ((q[0] - hit[0]) * radius) / d
          q[1] = hit[1] + ((q[1] - hit[1]) * radius) / d
          contact = true
        }
      }
      if (!contact) break
    }
    p = q
  }
  return p
}
// Doorways let a walker through but can still intercept a high camera.
const lintels:{area:P[];height:number}[]=[]
export function overheadGate(area:P[],height:number){
  lintels.push({area,height})
}
// A mounted rider needs headroom even if the point at ground level is
// clear. Riding under the high carriage arches is still possible.
export function headroom(p:P,height:number){
  // About 2.56 m to the top of the hat, plus the same 18 cm margin as the camera.
  const y=height+2.74
  return !lintels.some(({height,area})=>height<y&&inside(p,area))&&!ceilings.some(hit=>hit(p,y))
}

export function boom(p: P, dx: number, dz: number, len: number, slope=0, ground=footing(p),eye=1.28) {
  len=Math.min(len,cellarCamera(p,dx,dz))
  for(const shop of openShops.values())len=Math.min(len,shop.shoulder(p,dx,dz))
  ray: for (let i = 0.18; i < len; i += 0.17) {
    const q: P = [p[0] + dx * i, p[1] + dz * i]
    const y=ground+eye+slope*i
    for(const blocked of ceilings){
      const hit=blocked(q,y)
      if(hit)return Math.max(.18,i-.21)
      if(hit===false)continue ray
    }
    if(y<footing(q,ground)+.17)return Math.max(.18,i-.21)
    if(y>2.3&&lintels.some(({height,area})=>y+.18>=height&&inside(q,area)))return Math.max(.18,i-.21)
    if (nearby(q).some((e) => (e.kind === 'wall'||e.kind==='building') && dist(q, nearest(q, e.a, e.b)) < 0.24))
      return Math.max(0.18, i - 0.16)
  }
  return len
}

// Distance along a unit ray to the first masonry wall. Ignore low
// street furniture, quay edges and the openings under carriage arches.
export function wallDistance([x,z]:P,dx:number,dz:number,limit:number){
  const u=x+limit*dx,v=z+limit*dz
  for(let i=cell(Math.min(x,u));i<=cell(Math.max(x,u));i++){
    for(let j=cell(Math.min(z,v));j<=cell(Math.max(z,v));j++){
      const list=cells.get(i+','+j)
      if(!list)continue
      for(const {a,b,kind} of list){
        if(kind!=='building')continue
        const ex=b[0]-a[0],ez=b[1]-a[1],den=dx*ez-dz*ex
        if(Math.abs(den)<.00001)continue
        const ax=a[0]-x,az=a[1]-z
        const fraction=(ax*dz-az*dx)/den
        if(fraction<0||fraction>1)continue
        const t=(ax*ez-az*ex)/den
        if(t>0&&t<limit)limit=t
      }
    }
  }
  return limit
}
