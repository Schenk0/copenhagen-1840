import * as T from 'three'
import { type P, type Frame, Batch, frame, random } from './geometry'
import { timber } from './facade'
import { solid, paint } from './materials'
import { marketAxis, marketAngle } from './ulfeldt'
import { ulfeldtsMarket } from './stalls'
import { barrow } from './carts'
import { dress } from './models'
import { produce } from './produce'
import { prop } from './world'

const facing = (p: P, a: number) => frame(p, Math.cos(a), Math.sin(a))
export function square() {
  const g = new T.Group(),
    b = new Batch(),
    wood = new Batch()
  g.renderOrder=-1
  const footprint = ({ point }: Frame, w: number, d: number) => {
    prop([point(-w, -d), point(w, -d), point(w, d), point(-w, d)])
  }
  const plinth = facing(marketAxis.point(0,0), marketAngle)
  footprint(plinth, 1.3, 1.3)
  for (const [w, y, h, c] of [
    [2.7, 0.105, 0.21, 0x756e63],
    [2.25, 0.33, 0.24, 0x928979],
    [1.82, 0.66, 0.42, 0xaa9b85],
    [1.55, 1.49, 1.24, 0xb7aa96],
    [1.74, 2.2, 0.18, 0x908676],
    [1.44, 2.37, 0.19, 0xc0ad8e],
    [1.1, 2.56, 0.19, 0x8c8275],
  ]) {
    b.box(c, plinth, 0, y, 0, w, h, w)
  }
  const { pos } = plinth
  for (const i of [-1, 1]) {
    b.quad(
      0xa89b86,
      pos(-0.42, 2.6, 0.42 * i),
      pos(-0.21, 6, 0.21 * i),
      pos(0.21, 6, 0.21 * i),
      pos(0.42, 2.6, 0.42 * i)
    )
    b.quad(
      0xab9e8a,
      pos(0.42 * i, 2.6, -0.42),
      pos(0.21 * i, 6, -0.21),
      pos(0.21 * i, 6, 0.21),
      pos(0.42 * i, 2.6, 0.42)
    )
    b.box(0x736957, plinth, 0, 1.49, 0.79 * i, 1.07, 0.88, 0.04)
  }
  b.box(0xb9a98e, plinth, 0, 6, 0, 0.61, 0.18, 0.61)
  b.post(0x797065, plinth.point(0, 0), 6.09, 6.52, 0.245, 0.11)
  b.post(0x554937, plinth.point(0, 0), 6.5, 6.89, 0.2, 0)

  // Scattered stone flecks, mottling and deeper horizontal joints at
  // the base keep the reused blocks distinct from the carved shaft.
  const stone = paint(
    512,
    512,
    (c) => {
      const seed = random(842)
      c.fillStyle = '#eeeae5'
      c.fillRect(0, 0, 512, 512)
      for (let i = 0; i < 2900; i++) {
        const shade = seed() < 0.4 ? '100,87,68' : '255,255,255'
        const x = seed() * 512,
          y = seed() * 512,
          radius = 1 + seed() ** 4 * 57
        const spot = c.createRadialGradient(x, y, 0, x, y, radius)
        spot.addColorStop(0, 'rgba(' + shade + ',0.18)')
        spot.addColorStop(1, 'rgba(' + shade + ',0)')
        c.fillStyle = spot
        c.fillRect(x - radius, y - radius, radius * 2, radius * 2)
      }
    },
    65
  )
  for (const [w, y] of [
    [1.82, 0.658],
    [1.55, 1.31],
    [1.55, 1.715],
  ]) {
    b.box(0x53493b, plinth, 0, y, 0, w + 0.006, 0.021, w + 0.006)
  }
  b.mesh(
    g,
    new T.MeshStandardMaterial({
      map: stone,
      vertexColors: true,
      bumpMap: stone,
      bumpScale: 0.025,
      roughness: 0.9,
      side: T.DoubleSide,
    })
  )
  // Inscription follows Københavns Biblioteker's transcription of the pillar.
  const text = paint(
    512,
    384,
    (c) => {
      c.fillStyle = '#8c806e'
      c.fillRect(0, 0, 512, 384)
      c.font = '43px Georgia, serif'
      c.textAlign = 'center'
      for (const [i, line] of [
        'Forræderen',
        'Corfitz Ulfeldt',
        'Til Ævig Spott',
        'Skam og Skiendsel',
      ].entries()) {
        c.fillStyle = '#b7ac97'
        c.fillText(line, 257, i * 75 + 100)
        c.fillStyle = '#40392e'
        c.fillText(line, 256, i * 75 + 97)
      }
    },
    33
  )
  const plate = new Batch()
  plate.quad(
    0xffffff,
    pos(-0.518, 1.083, -0.813),
    pos(-0.518, 1.895, -0.813),
    pos(0.518, 1.895, -0.813),
    pos(0.518, 1.083, -0.813)
  )
  plate.mesh(g, new T.MeshLambertMaterial({ map: text, side: T.DoubleSide }), false)

  function barrel(f: Frame, x: number, z: number, h = 0.92) {
    const w=h*.333
    dress(f)('cask',x,-.004,z,(f.x+x)*.84,[w/.377,h/.871,w/.377],0,0,
      h>.97 ? 0xe9ddd2:0xfff9f4)
    prop(
      Array.from({ length: 8 }, (_, i) =>
        f.point(x + w * Math.cos((i * Math.PI) / 4), z + w * Math.sin((i * Math.PI) / 4))
      )
    )
  }
  ulfeldtsMarket(g)
  produce()
  barrow([-207.7,-227.3],-.91,'cloth')
  barrow([-189.596,-227.026],1.71,'empty')
  barrow([70,-74],1.46,'food')
  barrow([602,-363],.38,'cargo')
  barrow([34,-19],-.46,'empty')
  barrow([45,-140],-.4,'food')
  const quay = facing([562, -377], 0.39)
  for (const u of [8, 36, 68, 72, 86, 118, 162, 200, 246, 302]) {
    barrel(quay, u, 1.4)
    barrel(quay, u + 1, 1.5, 1.08)
    barrel(quay, u + 0.3, 2.3, 0.77)
    prop([
      quay.point(u + 1.55, 2),
      quay.point(u + 4.47, 2),
      quay.point(u + 4.47, 3.8),
      quay.point(u + 1.55, 3.8),
    ])
    for (const side of [-0.92, 0.92]) wood.box(0x503b28, quay, u + 3 + side, 0.868, 2.9, 0.09, 0.04, 1.77)
    for (let i = 0; i < 5; i++) {
      const n = 2.2 + i * 0.35
      wood.box(i % 2 ? 0xa57a4c : 0x906036, quay, u + 3, 0.3, n, 2.84, 0.6, 0.32)
      wood.box(0xac7a43, quay, u + 3, 0.73, n, 2.9, 0.25, 0.32)
    }
  }
  wood.mesh(g, timber)
  b.mesh(g, solid)
  return g
}
