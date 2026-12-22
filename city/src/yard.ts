import * as T from 'three'
import { Batch, type Frame, along, frame, random, type P, type V } from './geometry'
import { paint, solid } from './materials'
import { timber } from './facade'
import { dress } from './models'
import { prop } from './world'

// Contemporary accounts describe woodcutting on the footway. Work sites,
// scraps, and the marks left by carts and stallholders are staged.
export function streetWork() {
  const g = new T.Group(),
    bark = new Batch(),
    scraps = new Batch(),
    ground = new Batch()
  const rnd = random(11840)
  const palette = [0x69432b, 0x513624, 0x77523d, 0x62452e, 0x524335]
  function stain(f: Frame, x: number, z: number, w: number, d: number) {
    const { pos } = f
    ground.quad(
      0xffffff,
      pos(x - w, 0.014, z - d),
      pos(x - w, 0.014, z + d),
      pos(x + w, 0.014, z + d),
      pos(x + w, 0.014, z - d)
    )
  }
  function chips(f: Frame, x: number, z: number, count: number) {
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2,
        r = rnd() ** 1.8
      const u = x + Math.sin(a) * r * 1.52,
        n = z + Math.cos(a) * r * 0.62
      const c = rnd() > 0.3 ? 0xd4ac70 : 0x5c4832
      const p = frame(f.point(u, n), Math.cos(i * 2.39), Math.sin(i * 2.39))
      const size = 0.03 + rnd() ** 2 * 0.22
      scraps.tri(c, p.pos(0, 0.018, 0), p.pos(size, 0.021, 0), p.pos(0.012, 0.026, 0.004 + rnd() * 0.021))
    }
  }
  function stack(a: P, b: P, x: number) {
    const f = along(a, b),
      { pos, point } = f
    prop([point(x - 1.23, 0.04), point(x + 1.23, 0.04), point(x + 1.23, 0.97), point(x - 1.23, 0.97)])
    stain(f, x, 0.6, 2.4, 1.52)
    for (const s of [-1, 1]) bark.box(0x563724, f, x + s * 1.18, 0.52, 0.57, 0.083, 1.04, 0.1)
    for (let j = 0; j < 7; j++) {
      const count = j < 5 ? 14 - (j % 2) : 11 - (j - 5) * 4
      for (let i = 0; i < count; i++) {
        const u = x + (i - (count - 1) * 0.5) * 0.16,
          h = 0.086 + j * 0.137 + rnd() * 0.017
        const reach = 0.68 + rnd() * 0.23,
          radius = 0.063 + rnd() * 0.023
        const col = palette[Math.floor(rnd() * palette.length)]
        const cut = rnd() < 0.6 ? 0xbb9462 : 0xb08553
        const vertex = (k: number, n: number, scale = 1): V => {
          const theta = (k * Math.PI) / 4 + i
          return pos(u + radius * scale * Math.sin(theta), h + radius * scale * Math.cos(theta), n)
        }
        for (let k = 0; k < 8; k++) {
          const a = vertex(k, reach),
            b = vertex(k + 1, reach)
          bark.quad(col, a, vertex(k, 0.09), vertex(k + 1, 0.09), b)
          const c = vertex(k, reach, 0.82),
            d = vertex(k + 1, reach, 0.82)
          scraps.quad(col, a, b, d, c)
          scraps.tri(cut, c, d, pos(u, h, reach + 0.001))
        }
      }
    }
    chips(f, x, 0.94, 90)
    const set=dress(f)
    set('axe',x+.27,.974,.54,-.22,1,0,.082)
    set('saw',x-1.42,.004,.58,.13,1,0,1.21)
    set('pail',x+1.53,0,.66,.42)
    set('sorrel',x+1.34,.011,.16,.34)
    set('sorrel',x-1.42,.011,.15,.13,.69)
  }
  stack([-111.8, -317.1], [-92.8, -344], 6.1)
  stack([-126.2, -310.5], [-137, -295.3], 10.4)

  const front=along([-118.5,-320.2],[-126.2,-310.5])
  const deliver=dress(front)
  deliver('cask',3.3,-.004,.59,.63,1.08)
  deliver('cask',4.14,-.004,.57,-.35,.93)
  deliver('tub',4.87,-.005,.56,.47,.86)
  deliver('broom',5.31,.003,.43,-.06,1,.20,-.26)
  deliver('sorrel',2.93,0,.21,.08)
  deliver('sorrel',3.71,.003,.33,-.74,1.12)
  {
    const a=2.93, b=5.15
    const {point}=front
    prop([point(a,.065),point(b,.065),point(b,1.06),point(a,1.06)])
  }
  // Slightly dark, ground-in patches near the handcarts and market stalls.
  for (const [x, z, a] of [
    [-207.7, -227.3, -0.91],
    [-189.596, -227.026, 1.71],
    [70, -74, 1.46],
    [602, -363, 0.38],
    [34, -19, -0.46],
    [45, -140, -0.4],
  ]) {
    const f = frame([x, z], Math.cos(a), Math.sin(a))
    stain(f, 0, 0, 2.23, 1.7)
    for (const s of [-1, 1]) {
      stain(f, 0, s * 0.83, 0.52, 0.32)
      chips(f, 0.23, s * 0.9, 21)
    }
  }
  const sq = frame([-201, -242], Math.cos(0.49), Math.sin(0.49))
  for (let i = 0; i < 70; i++) {
    const u = rnd() * 26 - 13,
      z = rnd() * 38 - 18
    stain(sq, u, z, 1.2 + rnd() * 2.2, 0.7 + rnd())
    if (i % 3 === 0) chips(sq, u, z, 18)
  }
  bark.mesh(g, timber)
  scraps.mesh(g, solid, false)
  const map = paint(
    128,
    128,
    (c) => {
      const radial = c.createRadialGradient(64, 64, 0, 64, 64, 63)
      radial.addColorStop(0, '#2f2112a6')
      radial.addColorStop(0.68, '#38261640')
      radial.addColorStop(1, '#40270600')
      c.fillStyle = radial
      c.fillRect(0, 0, 128, 128)
    },
    37
  )
  ground.mesh(
    g,
    new T.MeshBasicMaterial({ map, transparent: true, opacity: 0.73, depthWrite: false, side: T.DoubleSide }),
    false
  )
  return g
}
