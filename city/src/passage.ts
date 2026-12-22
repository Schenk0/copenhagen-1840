import * as T from 'three'
import { along, Batch, dist, type P } from './geometry'
import { masonry, timber } from './facade'
import plans from '../data/passages.json'
import { Work } from './mason'
import { hang } from './archway'
import { prop, overheadGate } from './world'

// Narrow back entrances where the parcels reach Løvstræde. The old post
// yard's exit moved after the acquisition of nos. 125 and 126 in 1843.
// Set the leaves back from the building line to preserve the passage.
const passages = plans as [P, P, number][]
export function backGates() {
  const b = new Batch(),
    walls = new Batch()
  const g = new T.Group()
  for (const [a, c, recess] of passages) {
    const w = dist(a, c),
      f = along(a, c)
    const span = Math.min(3.55, w - 0.36)
    const post = (w - span) / 2
    const box = (color: number, x: number, h: number, n: number, l: number, H: number, d: number) =>
      b.box(color, f, x, h, n - recess, l, H, d)
    const gate = w > 3
    if(gate){
      overheadGate([f.point(0,-recess+.35),f.point(w,-recess+.35),f.point(w,-recess-.74),f.point(0,-recess-.74)],3.071)
      const open=new Work()
      hang(open,f,w/2,span,3.11,recess+.28,1.24,0x434a3c)
      open.finish(g,'Løvstræde',f.point(w/2,-recess),92)
    }else{
      prop([f.point(0, -recess), f.point(w, -recess), f.point(w, -recess - 0.4), f.point(0, -recess - 0.4)])
      b.box(0x1d1b19, f, w / 2, 1.66, -recess - 0.26, span, 3.32, 0.08)
    }
    for (const s of [-1, 1]) {
      const x = w / 2 + (s * (span + post)) / 2
      const end = s < 0 ? 0 : w
      walls.box(0xb9a382, f, end, 1.79, -recess * 0.5, 0.23, 3.58, recess + 0.34)
      walls.box(0xb9a382, f, x, 1.8, -recess - 0.25, post, 3.6, 0.5)
      prop([
        f.point(end - 0.11, 0),
        f.point(end + 0.11, 0),
        f.point(end + 0.11, -recess),
        f.point(end - 0.11, -recess),
      ])
      box(0x756654, x, 0.31, -0.23, post, 0.62, 0.56)
      box(0x655a4d, x, 3.54, -0.22, post + 0.05, 0.14, 0.63)
      box(0x504139, w / 2 + (s * span) / 2, 1.68, -0.06, 0.14, 3.36, 0.27)
      box(0x665342, w / 2 + s * (span / 2 + 0.1), 0.38, 0.14, 0.22, 0.76, 0.29)
      if(gate){
        const l=x-post*.5,r=x+post*.5
        prop([f.point(l,-recess),f.point(r,-recess),f.point(r,-recess-.49),f.point(l,-recess-.49)])
        continue
      }
      for (let j = 0; j < 10; j++) {
        const u = w / 2 + (s * (j + 0.5) * span) / 20
        box([0x3c453e, 0x353e39, 0x38413c][(j + 1) % 3], u, 1.59, -0.13, span / 20 - 0.008, 3.12, 0.126)
      }
      for (const y of [0.35, 1.55, 2.85]) {
        box(0x242521, w / 2 + s * span * 0.365, y, -0.041, span * 0.245, 0.059, 0.044)
        for (let j = 0; j < 3; j++)
          box(0x675e48, w / 2 + s * span * (0.27 + j * 0.087), y, -0.012, 0.025, 0.025, 0.021)
      }
      box(0x44483e, w / 2 + s * 0.042, 1.59, -0.042, 0.065, 3.13, 0.061)
      box(0xb28a4b, w / 2 + s * 0.15, 1.22, -0.018, 0.04, 0.176, 0.088)
    }
    box(0x3e3228, w / 2, 3.23, -0.07, span, 0.22, 0.3)
    box(0x685044, w / 2, 3.49, -0.105, span, 0.33, 0.15)
    box(gate ? 0x5d4938 : 0x493935, w / 2, 3.76, -0.22, w + 0.04, 0.14, 0.9)
    for (let i = 0; i < Math.floor(w / 0.21); i++)
      box(0x774936, i * 0.21 + 0.1, 3.858, -0.23, 0.191, 0.088, 0.85)
  }
  b.mesh(g, timber)
  walls.mesh(g, masonry)
  return g
}
