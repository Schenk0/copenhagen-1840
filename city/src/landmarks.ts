import {bourseFootprints} from './boursePlan'
import {compound} from './quayPlan'
import * as THREE from 'three'
import sites from '../data/landmarks.json'

type Point = [x: number, y: number, z: number]
type Plan = [x: number, z: number]
type Profile = [y: number, radius: number][]
type Batch = { vertices: number[]; colors: number[]; footprints: Plan[][] }
const { PI, sin, cos, hypot, min, max } = Math
const rad = PI / 180
const sides = [-1, 1]
const limestone = 0xe7d8b8,
  plaster = 0xd2ba90,
  ashlar = 0xab9b82,
  ledge = 0xcaba9c
const brick = 0x9b543c,
  red = 0x864532,
  yellow = 0xc59b62,
  white = 0xf3e7d4
const copper = 0x578477,
  patina = 0x477468,
  lead = 0x505960,
  slate = 0x48535a,
  tile = 0x95432e
const oak = 0x654130,
  panes = 0x40525b,
  dark = 0x302a25,
  gold = 0xf6c24d,
  iron = 0x363434
const paint = new THREE.Color()

// A local drawing frame per wing. Positive angles turn east toward south.
// Building outlines come from the same ground-floor masses as the visible walls.
class Frame {
  private c: number
  private s: number
  constructor(
    readonly data: Batch,
    readonly x: number,
    readonly z: number,
    readonly angle: number
  ) {
    this.c = cos(angle * rad)
    this.s = sin(angle * rad)
  }

  at(x: number, z: number, angle = 0) {
    return new Frame(
      this.data,
      this.x + this.c * x - this.s * z,
      this.z + this.s * x + this.c * z,
      this.angle + angle
    )
  }

  face(color: number, a: Point, b: Point, c: Point, d?: Point) {
    paint.setHex(color)
    for (const [x, y, z] of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.data.vertices.push(this.x + this.c * x - this.s * z, y, this.z + this.s * x + this.c * z)
      this.data.colors.push(paint.r, paint.g, paint.b)
    }
  }

  footprint(corners: Plan[]) {
    this.data.footprints.push(
      corners.map(([x, z]) => {
        const pt = this.at(x, z)
        return [Math.round(pt.x * 100) / 100, Math.round(pt.z * 100) / 100]
      })
    )
  }

  mass(w: number, d: number, height: number, color: number) {
    this.footprint([
      [-w / 2, -d / 2],
      [-w / 2, d / 2],
      [w / 2, d / 2],
      [w / 2, -d / 2],
    ])
    this.box(w, d, -0.1, height + 0.1, color)
  }

  box(w: number, d: number, y: number, h: number, color: number, topW = w, topD = d) {
    const ring = (w: number, d: number, y: number): Point[] => [
      [-w / 2, y, -d / 2],
      [-w / 2, y, d / 2],
      [w / 2, y, d / 2],
      [w / 2, y, -d / 2],
    ]
    const a = ring(w, d, y),
      b = ring(topW, topD, y + h)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (i % 2 ? !topW : !topD) this.face(color, a[i], a[j], b[i])
      else this.face(color, a[i], a[j], b[j], b[i])
    }
    if (topD && topW) this.face(color, b[0], b[1], b[2], b[3])
    if (y > 0) this.face(color, a[3], a[2], a[1], a[0])
  }

  turn(profile: Profile, color: number, n = 12, solid = false) {
    const circles = profile.map(([y, r]) =>
      Array.from({ length: n }, (_, i): Point => {
        const a = (2 * PI * (i + 0.5)) / n
        return [r * sin(a), y, r * cos(a)]
      })
    )
    if (solid) this.footprint(circles[0].map(([x, , z]) => [x, z]))
    for (let j = 1; j < circles.length; j++) {
      const a = circles[j - 1],
        b = circles[j]
      for (let i = 0; i < n; i++) {
        const k = (i + 1) % n
        this.face(color, a[i], a[k], b[k], profile[j][1] ? b[i] : undefined)
      }
    }
    const last = circles[circles.length - 1]
    if (profile[profile.length - 1][1])
      for (let i = 2; i < n; i++) this.face(color, last[0], last[i - 1], last[i])
  }

  // Front is +Z. Thin surface details use one quad instead of solid mullions.
  panel(x: number, y: number, w: number, h: number, color: number, z = 0) {
    this.face(color, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z])
  }

  window(y: number, w: number, h: number, arched = false, frame = limestone, glass = panes) {
    const r = w / 2,
      top = y + h - (arched ? r : 0),
      trim = min(w * 0.11, 0.25)
    this.panel(0, y - trim, w + 2 * trim, top - y + trim + (arched ? 0 : trim), frame, 0.04)
    this.panel(0, y, w, top - y, glass, 0.058)
    if (arched) {
      for (let i = 0; i < 7; i++) {
        const pt = (j: number, r: number, z: number): Point => [
          r * cos((PI * j) / 7),
          top + r * sin((PI * j) / 7),
          z,
        ]
        this.face(frame, [0, top, 0.041], pt(i, r + trim, 0.041), pt(i + 1, r + trim, 0.041))
        this.face(glass, [0, top, 0.059], pt(i, r, 0.059), pt(i + 1, r, 0.059))
      }
    }
    if (glass === panes) {
      this.panel(0, y, w * 0.052, h, frame, 0.075)
      this.panel(0, top - (arched ? 0 : h * 0.32), w, w * 0.063, frame, 0.079)
      if (h > 4) this.panel(0, y + (top - y) * 0.4, w, w * 0.05, frame, 0.081)
    }
  }

  repeat(width: number, n: number, draw: (bay: Frame, i: number) => void) {
    for (let i = 0; i < n; i++) draw(this.at(((i + 0.5) / n - 0.5) * width, 0), i)
  }

  walls(w: number, d: number, draw: (wall: Frame, length: number) => void) {
    for (const side of sides) {
      draw(this.at(0, (side * d) / 2, side > 0 ? 0 : 180), w)
      draw(this.at((side * w) / 2, 0, -side * 90), d)
    }
  }
}

function hip(g: Frame, w: number, d: number, y: number, rise: number, color: number, hip = 0.6) {
  g.box(w + 0.55, d + 0.55, y - 0.18, 0.35, ledge)
  g.box(
    w + 0.68,
    d + 0.68,
    y + 0.17,
    rise,
    color,
    w >= d ? max(0.1, w - d * hip) : 0,
    d > w ? max(0.1, d - w * hip) : 0
  )
}

function classic(
  g: Frame,
  w: number,
  d: number,
  h: number,
  wall = plaster,
  roof = slate,
  levels = 3,
  rise = 5
) {
  g.mass(w, d, h, wall)
  g.box(w + 0.22, d + 0.22, 0, 1.05, ashlar)
  g.box(w + 0.45, d + 0.45, h / levels, 0.34, ledge)
  g.box(w + 0.5, d + 0.5, h - 0.86, 0.5, limestone)
  g.walls(w, d, (wall, len) => {
    wall.repeat(len, max(1, Math.floor(len / 4.5)), (bay) => {
      for (let i = 0; i < levels; i++) {
        const size = h / levels
        bay.window(i * size + 1.35, min(2, size * 0.34), size * (i === 0 ? 0.52 : 0.6), i === 0 && size > 5)
      }
    })
  })
  hip(g, w, d, h, rise, roof)
}

function column(g: Frame, y: number, h: number, r: number, stone = limestone) {
  if (y === 0)
    g.footprint([
      [-r, -r],
      [r, -r],
      [r, r],
      [-r, r],
    ])
  g.box(2.6 * r, 2.6 * r, y, h * 0.06, ledge)
  g.turn(
    [
      [y + h * 0.06, r * 1.14],
      [y + h * 0.1, r * 1.14],
      [y + h * 0.13, r],
      [y + h * 0.88, 0.82 * r],
      [y + h * 0.91, r],
      [y + h * 0.945, r * 1.25],
    ],
    stone,
    10
  )
  g.box(2.65 * r, 2.65 * r, y + h * 0.945, h * 0.055, stone)
}

function portico(g: Frame, w: number, h: number, n: number, depth: number, peak = true) {
  g.footprint([
    [-w / 2, 0],
    [w / 2, 0],
    [w / 2, depth],
    [-w / 2, depth],
  ])
  for (let i = 0; i < 6; i++)
    g.at(0, depth / 2).box(w + 1.5 - i * 0.25, depth + 2 - i * 0.31, i * 0.18, 0.18, ashlar)
  g.repeat(w * 0.92, n, (bay) => column(bay.at(0, depth - 1), 1.08, h - 2.8, min(h * 0.052, (w / n) * 0.26)))
  const head = g.at(0, depth / 2)
  head.box(w, depth, h - 1.72, 1.49, limestone)
  head.box(w + 0.56, depth + 0.56, h - 0.23, 0.48, white)
  if (peak) {
    head.box(w + 0.7, depth + 0.28, h + 0.24, w * 0.19, limestone, 0, depth + 0.28)
    head.box(w + 0.92, depth + 0.54, h + 0.42, w * 0.19, lead, 0, depth + 0.54)
    const face = g.at(0, depth + 0.29)
    face.face(limestone, [-w * 0.49, h + 0.25, 0], [w * 0.49, h + 0.25, 0], [0, h + 0.25 + w * 0.188, 0])
    face.face(ledge, [-w * 0.39, h + 0.58, 0.01], [w * 0.39, h + 0.58, 0.01], [0, h + 0.26 + w * 0.161, 0.01])
  }
}

function cross(g: Frame, y: number, h: number) {
  g.box(h * 0.075, h * 0.075, y, h, gold)
  g.box(h * 0.51, h * 0.08, y + h * 0.61, h * 0.078, gold)
}

function nave(
  g: Frame,
  w: number,
  d: number,
  h: number,
  color: number,
  roof: number,
  rise: number,
  hipRatio = 0.26
) {
  g.mass(w, d, h, color)
  g.box(w + 0.24, d + 0.24, 0, 0.9, ashlar)
  g.walls(w, d, (wall, len) => {
    const count = Math.max(2, Math.round(len / 6.7))
    wall.repeat(len, count, (bay) => {
      bay.window(3, (len / count) * 0.46, h - 4.9, true, ledge)
      const pier = bay.at(-len / count / 2, 0.25)
      pier.box(0.82, 0.83, 0.3, h - 1, color)
      pier.box(1, 1, h - 1, 0.8, ashlar, 0.68, 0.5)
    })
  })
  g.box(w + 0.26, d + 0.26, h - 1.25, 0.42, limestone)
  hip(g, w, d, h, rise, roof, hipRatio)
}

function tower(g: Frame, w: number, h: number, color: number) {
  g.mass(w, w, h, color)
  g.box(w + 0.4, w + 0.4, 0, 1, ashlar)
  g.box(w + 0.46, w + 0.46, h * 0.6, 0.38, ashlar)
  g.box(w + 0.65, w + 0.65, h - 1, 0.55, ledge)
  g.box(w + 1, w + 1, h - 0.45, 0.5, ashlar)
  g.walls(w, w, (wall) => {
    wall.repeat(w * 0.65, 2, (b) => b.window(h * 0.695, w * 0.205, h * 0.2, true, ledge, dark))
    wall.window(h * 0.36, w * 0.18, h * 0.16, true)
  })
}

function lantern(g: Frame, y: number, w: number, h: number) {
  const shape: Profile = [
    [0, 0.5],
    [0.055, 0.5],
    [0.14, 0.37],
    [0.17, 0.23],
    [0.25, 0.2],
    [0.285, 0.28],
    [0.31, 0.27],
    [0.33, 0.24],
    [0.48, 0.24],
    [0.49, 0.29],
    [0.53, 0.28],
    [0.59, 0.18],
    [0.7, 0.098],
    [1, 0.018],
  ]
  g.turn(
    shape.map(([t, r]) => [y + t * h, r * w]),
    copper,
    8
  )
  for (let i = 0; i < 8; i++)
    g.at(0, 0, i * 45)
      .at(0, w * 0.223)
      .window(y + h * 0.339, w * 0.115, h * 0.122, true, patina, dark)
  g.turn(
    [
      [y + h - 0.3, 0.2],
      [y + h + 0.1, 0.54],
      [y + h + 0.62, 0.18],
      [y + h + 2.6, 0],
    ],
    gold,
    8
  )
}

function pediment(g: Frame, w: number, y: number, rise: number) {
  g.box(w + 0.4, 1.1, y - 0.42, 0.46, limestone)
  g.box(w, 0.8, y, rise, limestone, 0, 0.8)
  g.face(ashlar, [-w * 0.395, y + 0.34, 0.42], [w * 0.395, y + 0.34, 0.42], [0, y + rise - 0.48, 0.42])
  g.box(w + 0.5, 0.8, y + 0.14, rise, lead, 0, 0.8)
}

// C. F. Hansen's second palace. The drawing K.S.73c has six giant-order
// columns above a high base, two little end pediments and no tower.
function palace(g: Frame) {
  const block = g.at(-22.5, 57, -90)
  block.mass(114, 45, 29, plaster)
  block.box(114.6, 45.55, 0, 1.5, ashlar)
  block.box(114.5, 45.42, 12.1, 0.65, ledge)
  block.box(114.7, 45.52, 28.46, 0.5, limestone)
  hip(block, 114, 45, 29, 8.7, slate, 0.96)
  const front = block.at(0, 22.5)
  for (const s of sides) {
    const wing = front.at(26.5 * s, 0)
    wing.repeat(28, 6, (b) => {
      b.window(1.7, 1.74, 1.5)
      b.window(5.1, 2.1, 4.2)
      b.window(10.47, 1.82, 1.14)
      b.window(14, 2.37, 5.1)
      b.window(21, 2.25, 4.1)
      b.window(26.85, 1.88, 1.24)
      b.at(0, 0.15).box(3.12, 0.42, 19.37, 0.35, limestone)
    })
    const end = front.at(48.75 * s, 0.25)
    end.box(16.5, 0.75, 0, 29, plaster)
    const facade = end.at(0, 0.39)
    for (const [y, h] of [
      [1.8, 1.65],
      [5, 4.15],
      [14.4, 5.1],
      [21.5, 3.8],
    ])
      facade.window(y, 2.45, h)
    facade.box(16.6, 0.6, 12.15, 0.56, ledge)
    pediment(facade, 16.9, 29.3, 3.3)
    const side = block.at(57 * s, 0, -s * 90)
    side.repeat(43, 8, (b) => {
      for (const y of [5, 14, 21]) b.window(y, 2, 4.25)
    })
    for (let i = 0; i < 5; i++) block.at(10 * s + i * 8 * s, 0).box(1.5, 1.6, 36, 2.9, ashlar)
  }
  const main = front.at(0, 1.4)
  main.box(25, 3, 0, 12.6, limestone)
  main.box(25.75, 3.75, 12.4, 0.74, ledge)
  main.at(0, 1.59).window(0.1, 4.4, 9.5, true, ashlar, oak)
  main.repeat(25, 5, (b, i) => {
    if (i !== 2) b.at(0, 1.54).window(4.5, 1.64, 4.9, true, ledge, dark)
    b.at(0, -1.34).window(14.1, 2.2, 5.2)
    b.at(0, -1.34).window(20.8, 2.25, 4.35)
  })
  main.repeat(27.5, 6, (b) => column(b.at(0, 0.38), 13, 14.4, 1.03))
  main.box(25.7, 3.6, 27.25, 1.65, limestone)
  pediment(main.at(0, 1.67), 26.2, 29.1, 5.05)

  const court = block.at(0, -22.5, 180)
  court.repeat(66, 13, (b) => {
    for (const y of [4, 14, 21]) b.window(y, 2.3, 4.2)
  })
  for (const s of sides) {
    classic(g.at(-77, 57 + s * 45.4), 65, 23.2, 28.94, plaster, slate, 4, 8.6)
    classic(g.at(-107, 57 + s * 38), 24, 32, 28.97, plaster, slate, 4, 8.6)
    // The open colonnade faces the riding ground.
    classic(g.at(-111, 57 + s * 19.5), 12, 7, 9, plaster, lead, 1, 1.5)
  }
  const arcade = g.at(-109, 57, 90)
  arcade.repeat(33, 8, (b) => {
    column(b.at(0, 2.3), 0, 8.9, 0.68)
    column(b.at(0, -2.3), 0, 8.9, 0.68)
  })
  arcade.box(33, 7, 8.85, 1.1, limestone)
  hip(arcade, 33, 7, 10, 1.25, lead)

  // Royal stables and old theatre flanking the arena. Leave the bridge axis clear.
  for (const s of sides) {
    classic(g.at(-174, 57 + s * 76), 122, 14, 10.8, plaster, slate, 2, 5.2)
    classic(g.at(-201, 57 + s * 64), 68, 10, 11.3, plaster, slate, 2, 4.9)
    const turn = [
      [-234, 76],
      [-247, 74],
      [-260, 65],
      [-266, 53],
      [-268, 40],
      [-269, 25],
    ]
    for (let i = 1; i < turn.length; i++) {
      const [x, z] = turn[i - 1],
        [u, v] = turn[i]
      const bay = g.at((x + u) / 2, 57 + (s * (z + v)) / 2, Math.atan2(s * (v - z), u - x) / rad)
      const w = hypot(u - x, v - z) + 3
      bay.mass(w, 13, 9 + i * 0.01, plaster)
      hip(bay, w, 13, 9 + i * 0.01, 4.8, slate, 0)
      for (const side of sides)
        bay.at(0, side * 6.5, side < 0 ? 180 : 0).repeat(w, 3, (b) => b.window(1.2, 2.2, 5.8, true))
    }
    const gate = g.at(-271, 57 + s * 17)
    classic(gate, 14, 19, 10.7, plaster, slate, 2, 4.35)
    gate.box(14, 19, 11, 5.3, patina, 7, 10)
    gate.box(7, 10, 16.3, 1.6, copper, 4, 6)
    gate.turn(
      [
        [17.8, 0.26],
        [20.7, 0],
      ],
      gold,
      6
    )
  }

  // The coach house was being adapted for Thorvaldsen's museum. Keep the
  // low carriage court rather than its later coloured walls and quadriga.
  for (const s of sides) {
    classic(g.at(-95, -58 + s * 14.25), 62, 9, 8.9, plaster, tile, 2, 2.8)
    classic(g.at(-95 + 26 * s, -58), 10, 20, 8.85, plaster, tile, 2, 2.8)
  }
  const link = g.at(-7, -20.3)
  link.box(5, 42, 6.6, 5.7, plaster)
  for (const s of sides) {
    link.at(0, s * 16).mass(5, 10, 6.6, ashlar)
    link.at(s * 2.5, 0, -s * 90).repeat(40, 8, (b) => b.window(8, 1.6, 2.8))
  }
  hip(link, 5, 42, 12.3, 2, lead)
  const chapel = g.at(-30.8, -56, -90)
  chapel.mass(29, 48.4, 17.4, plaster)
  chapel.box(29.5, 48.9, 0, 1.15, ashlar)
  chapel.box(29.78, 48.95, 15, 0.53, limestone)
  chapel.box(29.84, 49.05, 17, 0.6, limestone)
  chapel.box(29.4, 48.7, 17.6, 1.25, lead, 21, 40)
  chapel.walls(29, 48.4, (wall, len) => {
    wall.repeat(len, len > 30 ? 7 : 5, (b) => b.window(5.3, 2.3, 6.6))
  })
  const door = chapel.at(0, 24.2)
  door.window(1, 3.7, 7.3, false, limestone, oak)
  portico(door, 16.3, 14.7, 4, 6.7)
  const dome = chapel.at(0, -2)
  dome.turn(
    [
      [17.6, 11.6],
      [20.1, 11.6],
      [20.6, 11.95],
    ],
    limestone,
    32
  )
  dome.turn(
    [
      [20.6, 11.8],
      [22, 11.6],
      [24.6, 10.55],
      [27, 8.9],
      [29.2, 6.12],
      [30.4, 3.5],
      [30.7, 1.27],
    ],
    lead,
    32
  )
  dome.turn(
    [
      [30.7, 1.4],
      [31.4, 1.4],
      [31.7, 0.54],
    ],
    limestone,
    12
  )
  cross(dome, 31.7, 3.25)
}

function holmen(g: Frame) {
  nave(g, 49.5, 17.4, 13.8, brick, tile, 8.4, 0.04)
  nave(g.at(0, 0, 90), 48.8, 17, 13.82, brick, tile, 8.25, 0.04)
  for (const s of sides) {
    for (const a of [0, 90]) {
      const wall = g.at(0, 0, a).at(s * 24.75, 0, -s * 90)
      wall.box(17.25, 0.72, 13.7, 8.56, brick, 0, 0.72)
      wall.box(17.5, 0.85, 13.7, 0.32, ledge)
      wall.at(0, 0.4).window(14.55, 2.1, 3.8, true)
    }
  }
  classic(g.at(27, 21), 39, 8, 7.9, brick, copper, 1, 3.6)
  lantern(g, 21, 5.1, 20.2)
}

function holyGhost(g: Frame) {
  const chancel = g.at(13.5, 0)
  chancel.turn(
    [
      [0, 11.6],
      [15, 11.6],
    ],
    plaster,
    14,
    true
  )
  chancel.turn(
    [
      [14.7, 11.85],
      [15.4, 11.85],
    ],
    ledge,
    14
  )
  chancel.turn(
    [
      [15.35, 11.9],
      [25, 0],
    ],
    tile,
    14
  )
  for (let i = 1; i <= 7; i++)
    chancel
      .at(0, 0, (-i * 360) / 14)
      .at(0, 11.32)
      .window(3.2, 2.45, 9.3, true)
  nave(g.at(-3, 0), 37, 22.9, 15.1, plaster, tile, 9.8, 0.56)
  // Krieger's low cap still stood in 1840. The tall spire was restored in 1878-80.
  const bell = g.at(-3.2, 15)
  tower(bell, 10.5, 26.2, plaster)
  bell.box(11.9, 11.9, 26.2, 1.66, slate, 8.6, 8.6)
  bell.box(8.7, 8.7, 27.86, 2.85, slate, 0, 0)
  cross(bell, 30.68, 2.12)
  bell.at(0, 5.26).window(0.1, 2.2, 4.35, true, limestone, oak)
  classic(g.at(-20, -8, 90), 33, 9, 10.25, brick, tile, 2, 5.6)
  classic(g.at(-14, -18), 15, 9, 7.33, plaster, tile, 1, 4.45)
  const porch = g.at(7.5, 12.76)
  porch.mass(5.5, 4.2, 5.4, plaster)
  porch.at(0, 2.1).window(0.08, 2.8, 4.65, true, limestone, oak)
  pediment(porch.at(0, 1.9), 6, 5.61, 1.52)
  // Long low churchyard wall on the west and south approaches.
  for (const [x, z, u, v] of [
    [-172, -176, -142, -124],
    [-142, -124, -120, -124],
    [-111, -124, -81, -125],
    [-172, -176, -158, -186],
  ]) {
    const wall = new Frame(g.data, (x + u) / 2, (z + v) / 2, Math.atan2(v - z, u - x) / rad)
    const w = hypot(u - x, v - z)
    wall.mass(w, 0.52, 1.96, plaster)
    wall.box(w, 0.8, 1.96, 0.28, tile, w, 0.18)
  }
}

function nikolaj(g: Frame) {
  // After the 1795 fire only the tower remained. Its 1822 platform
  // overlooked the stalls around the old church site.
  tower(g, 12.6, 34.8, red)
  const watch = g.at(0, 0)
  watch.box(14.1, 14.1, 34.7, 0.6, lead)
  watch.box(13.65, 13.65, 35.28, 1.13, plaster)
  watch.box(13.95, 13.95, 36.4, 0.23, limestone)
  watch.box(7.65, 7.65, 36, 3.4, ashlar)
  watch.walls(7.65, 7.65, (wall) => wall.repeat(7.4, 3, (b) => b.window(36.8, 1.53, 1.95)))
  hip(watch, 7.65, 7.65, 39.4, 1.93, slate, 1)
  watch.turn(
    [
      [41.3, 0.16],
      [47.5, 0.09],
    ],
    iron,
    6
  )
  const annex = g.at(10.7, 0)
  classic(annex, 8.9, 11, 8.7, brick, tile, 2, 3.5)
  for (const s of sides) {
    const stall = g.at(35, 9 * s, s === 1 ? 0 : 180)
    stall.mass(44, 4.5, 2.85, oak)
    hip(stall, 44, 4.5, 2.85, 1.43, tile, 0.1)
    stall.at(0, 2.25).repeat(43, 11, (b) => {
      b.panel(0, 0.86, 3.42, 1.67, dark, 0.04)
      b.at(0, 0.25).box(3.63, 0.69, 0.78, 0.14, ledge)
    })
  }
}

function roundTower(g: Frame) {
  const apse = g.at(55, 0)
  apse.turn(
    [
      [0, 11.4],
      [19.9, 11.4],
    ],
    brick,
    10,
    true
  )
  apse.turn(
    [
      [19.9, 11.8],
      [34.6, 0],
    ],
    tile,
    10
  )
  for (let j = 1; j <= 5; j++)
    apse
      .at(0, 0, -j * 36)
      .at(0, 10.85)
      .window(3, 3, 13.4, true)
  nave(g.at(31.3, 0), 49, 21.8, 19.92, brick, tile, 14.53, 0.1)
  const r = 7.65
  g.turn(
    [
      [0, r],
      [34.55, r],
    ],
    yellow,
    40,
    true
  )
  for (let i = 0; i < 20; i++) {
    const rib = g.at(0, 0, 18 * i).at(0, r)
    rib.box(0.59, 0.48, 1.2, 30.65, plaster)
    const panel = g.at(0, 0, 18 * i + 9).at(0, r)
    const shift = (((i * 7.5) / 20) % 1) * 4.06
    for (let n = 0; n < 7; n++) panel.window(1.85 + shift + n * 4.06, 1.12, 2.11, true, limestone)
  }
  g.turn(
    [
      [0, 8.05],
      [1.35, 8.05],
      [1.57, 7.65],
    ],
    ashlar,
    40
  )
  g.turn(
    [
      [31.5, 7.82],
      [32.2, 8.17],
      [32.53, 8.17],
      [32.78, 7.73],
      [34.07, 7.73],
      [34.63, 8.18],
    ],
    limestone,
    40
  )
  for (let i = 0; i < 48; i++)
    g.at(0, 0, 7.5 * i)
      .at(0, 7.83)
      .box(0.105, 0.105, 34.58, 1.12, iron)
  for (let i = 0; i < 48; i++)
    g.at(0, 0, 7.5 * i)
      .at(0, 7.83)
      .box(1.05, 0.12, 35.69, 0.13, iron)
  const gate = g.at(0, 0, 90).at(0, r + 0.12)
  gate.box(4.4, 1, 0, 5.5, limestone)
  gate.at(0, 0.51).window(0.02, 2.95, 4.55, true, ledge, oak)
  // Thomas Bugge's octagonal observatory (1780-1861) had two lateral wings.
  g.turn(
    [
      [34.6, 3.6],
      [39.35, 3.6],
    ],
    plaster,
    8
  )
  for (let i = 0; i < 8; i++)
    g.at(0, 0, 45 * i)
      .at(0, 3.34)
      .window(35.81, 1.4, 2.47)
  g.turn(
    [
      [39.35, 3.9],
      [40.72, 2.35],
      [41.29, 0],
    ],
    lead,
    8
  )
  for (const s of sides) {
    const wing = g.at(s * 4.55, 0)
    wing.box(4, 4.7, 34.63, 3.05, limestone)
    hip(wing, 4, 4.7, 37.68, 1.12, lead)
    wing.at(s * 2, 0, -s * 90).window(35.2, 1.4, 1.9)
  }
}

function cathedral(g: Frame) {
  classic(g, 67.5, 32.4, 18.3, plaster, slate, 2, 7)
  const apse = g.at(33, 0)
  apse.turn(
    [
      [0, 13],
      [15.4, 13],
      [16.4, 13.65],
    ],
    plaster,
    20,
    true
  )
  apse.turn(
    [
      [16.4, 13.65],
      [22, 0],
    ],
    lead,
    20
  )
  const bell = g.at(-21.7, 0)
  tower(bell, 15.3, 51.25, plaster)
  bell.box(16.45, 16.45, 51.1, 1.34, lead, 12, 12)
  cross(bell, 52.4, 5.62)
  bell.walls(15.3, 15.3, (wall) => {
    const clock = wall.at(0, 0.18)
    for (let i = 0; i < 24; i++) {
      const dial = (j: number, r: number, z: number): Point => [
        cos((j * PI) / 12) * r,
        28.17 + sin((j * PI) / 12) * r,
        z,
      ]
      clock.face(ledge, [0, 28.17, 0], dial(i, 2.4, 0), dial(i + 1, 2.4, 0))
      clock.face(dark, [0, 28.17, 0.02], dial(i, 2, 0.02), dial(i + 1, 2, 0.02))
      if (i % 2 === 0)
        clock.face(gold, dial(i - 0.18, 1.85, 0.04), dial(i + 0.18, 1.85, 0.04), dial(i, 1.36, 0.04))
    }
    clock.panel(0, 28.1, 0.16, 1.51, gold, 0.06)
    clock.panel(-0.54, 28.1, 1.15, 0.15, gold, 0.06)
  })
  const front = g.at(-33.7, 0, 90)
  front.window(0.9, 4.5, 8.5, false, limestone, oak)
  portico(front, 30.91, 18.8, 6, 6.1)
}

function petri(g: Frame) {
  nave(g, 51, 13.2, 13.61, brick, tile, 8.7, 0.05)
  nave(g.at(6, -2, 90), 34, 11.2, 13.64, brick, tile, 8.4, 0.12)
  const bell = g.at(-23, 0)
  tower(bell, 11.4, 26.3, brick)
  lantern(bell, 26.3, 12.5, 33.4)
  classic(g.at(-10, -19), 33, 7.1, 6.2, brick, tile, 1, 3.92)
}

function saviour(g: Frame) {
  nave(g, 52, 19.8, 17, red, patina, 11.1, 0.14)
  nave(g.at(2, 0, 90), 46.8, 19.7, 17.02, red, patina, 11.13, 0.14)
  const bell = g.at(-28, 0)
  tower(bell, 12.7, 38.3, red)
  for (const s of sides)
    for (const t of sides) {
      bell.at(5.74 * s, 5.74 * t).box(1.7, 1.7, 0, 37.3, ledge)
    }
  bell.box(13.8, 13.8, 38.3, 2.36, slate, 10.6, 10.6)
  bell.turn(
    [
      [40.66, 5.64],
      [48.52, 5.64],
      [49.14, 6.4],
      [50.12, 6.4],
    ],
    slate,
    8
  )
  for (let i = 0; i < 8; i++)
    bell
      .at(0, 0, i * 45)
      .at(0, 5.25)
      .window(41.46, 2.56, 5.72, true, ashlar, dark)
  bell.turn(
    [
      [50, 6.32],
      [50.53, 6.32],
      [51, 5.93],
    ],
    gold,
    16
  )
  bell.turn(
    [
      [51, 6.12],
      [55.2, 4.84],
      [56.82, 4.48],
      [84.3, 0.44],
    ],
    0x31383b,
    32
  )
  // Four turns of the exterior stair and its gilded balustrade.
  const rail = (i: number, dy: number, dr: number): Point => {
    const t = i / 180,
      a = 8 * PI * t,
      r = 4.66 - 4.1 * t + dr
    return [sin(a) * r, 55.7 + 27 * t + dy, cos(a) * r]
  }
  for (let i = 0; i < 180; i++) {
    bell.face(iron, rail(i, 0, 0.66), rail(i + 1, 0, 0.66), rail(i + 1, 0.97, 0.66), rail(i, 0.97, 0.66))
    bell.face(gold, rail(i, 0.8, 0.69), rail(i + 1, 0.8, 0.69), rail(i + 1, 1.15, 0.69), rail(i, 1.15, 0.69))
    bell.face(gold, rail(i, 0, 0.7), rail(i + 1, 0, 0.7), rail(i + 1, 0.2, 0.7), rail(i, 0.2, 0.7))
  }
  bell.turn(
    [
      [83.6, 0.6],
      [84.28, 1.17],
      [85.1, 1.27],
      [85.92, 0.98],
      [86.31, 0.3],
      [86.32, 0.68],
      [88.65, 0.43],
      [89.05, 0.24],
      [89.46, 0.34],
      [89.85, 0.12],
    ],
    gold,
    12
  )
  bell.box(1.67, 0.33, 88.18, 0.24, gold)
  bell.at(0.76, 0).box(0.086, 0.086, 86.88, 3.45, gold)
}

function courthouse(g: Frame) {
  classic(g.at(2, -13), 65, 20, 19, plaster, slate, 3, 6.6)
  const front = g.at(2, -23, 180)
  portico(front, 30, 17.4, 6, 5.25)
  front.window(0.6, 4.2, 6, false, limestone, oak)
  for (const s of sides) classic(g.at(2 + 26 * s, 8), 13, 24, 17, plaster, slate, 3, 5.8)
  classic(g.at(-3, 24, -15), 49, 12, 16.9, plaster, slate, 3, 5.8)
}

function rosenborg(g: Frame) {
  classic(g, 46.6, 11.8, 16.4, brick, patina, 3, 7.36)
  for (const s of sides) {
    const end = g.at(s * 23.35, 0, -s * 90)
    end.box(12, 0.6, 16.35, 8.85, brick, 1, 0.6)
    for (let i = 0; i < 4; i++) end.box(12.4 - i * 2.7, 0.85, 16.3 + i * 2.04, 0.36, limestone)
    const turret = g.at(13.45 * s, -5.7)
    turret.turn(
      [
        [0, 3.8],
        [20.6, 3.8],
        [20.96, 4.15],
      ],
      brick,
      8,
      true
    )
    for (let i = 0; i < 8; i++) {
      const wall = turret.at(0, 0, i * 45).at(0, 3.55)
      for (const y of [2, 8, 14]) wall.window(y, 1.3, 2.7)
    }
    lantern(turret, 20.9, 8.85, 10.05)
  }
  const main = g.at(0, 7.2)
  tower(main, 8.4, 27.23, brick)
  lantern(main, 27.2, 10.6, 15)
  const stair = g.at(0, -7.2)
  stair.turn(
    [
      [0, 3.7],
      [19.9, 3.7],
      [20.35, 4],
    ],
    brick,
    8,
    true
  )
  lantern(stair, 20.3, 8.5, 11.6)
}

function amalienborg(g: Frame) {
  for (let i = 0; i < 4; i++) {
    const house = g.at(0, 0, i * 90)
    const front = house.at(64.4, 0, 90)
    classic(house.at(74.4, 0, 90), 46, 20, 17.5, limestone, slate, 3, 5.6)
    front.box(17.2, 1.52, 0, 18.3, plaster)
    front.box(18.9, 2, 5.43, 0.57, limestone)
    front.box(18, 2, 17.86, 0.75, limestone)
    front.at(0, 0.78).repeat(16.2, 3, (b, i) => {
      b.window(0.7, 2.64, 4.2, true, limestone, i === 1 ? oak : panes)
      b.window(6.6, 2.48, 4.56)
      b.window(12.6, 2.25, 3.51)
    })
    for (const s of sides) {
      for (const x of [2.67, 7.9]) column(front.at(s * x, 1.04), 5.97, 11.94, 0.5)
      const wing = house.at(65, s * 31, 45 * s)
      classic(wing, 12, 20, 9.96, limestone, slate, 2, 3.65)
      classic(house.at(63, s * 37, 45 * s), 13.5, 13.5, 13.8, limestone, slate, 2, 4.23)
    }
    pediment(front.at(0, 0.83), 18, 18.6, 3.07)
  }
  // Saly's bronze horse on its stone pedestal in the centre of the octagon.
  g.mass(6.34, 4.78, 0.5, ashlar)
  g.box(5.33, 3.58, 0.5, 1.14, ledge, 4.4, 2.93)
  g.box(4.39, 2.9, 1.64, 2.92, limestone)
  g.box(5.16, 3.35, 4.56, 0.54, ledge)
  const bronze = 0x40655c
  for (const s of sides) for (const t of sides) g.at(1.13 * s, 0.36 * t).box(0.26, 0.26, 5.1, 1.8, bronze)
  g.box(3.35, 1.19, 6.47, 1.28, bronze, 3.22, 0.93)
  g.at(-1.37, 0).box(0.9, 0.89, 7.46, 1.25, bronze, 0.54, 0.52)
  g.at(-1.79, 0).box(1.16, 0.71, 8.16, 0.59, bronze)
  g.turn(
    [
      [7.53, 0.61],
      [8.93, 0.44],
      [9.12, 0.24],
      [9.4, 0.31],
      [9.78, 0.08],
    ],
    bronze,
    8
  )
}

function marbleChurch(g: Frame) {
  // Construction stopped in 1770. The roofless rotunda stood for a century.
  for (let i = 0; i < 16; i++) {
    const wall = g.at(0, 0, 22.5 * i).at(0, 21)
    const h = 5.1 + (i % 3) * 1.17
    wall.mass(8.43, 3.1, h, ashlar)
    wall.box(8.45, 3.33, h, 0.4, ledge)
    column(wall.at(0, 2.3), 0, h + 1.54, 1.13)
    if (i % 4 === 0) {
      const arm = wall.at(0, 7)
      arm.mass(17, 12, 4.5, ledge)
      arm.at(0, 4.6).repeat(16, 4, (b) => column(b, 4.5, 4.44, 1.09))
    }
  }
}

// Danmarks Kirker, København IV, figs. 9 and 17-19. The broad transverse
// hall presents its tower to Strandgade and has two flanking stair blocks.
function germanChurch(g: Frame) {
  const cream = 0xd4c19b
  g.mass(37.4, 22.8, 17.92, cream)
  g.box(37.67, 23.09, 0, 3.21, ashlar)
  g.box(37.84, 23.28, 3.21, 0.48, limestone)
  g.walls(37.4, 22.8, (wall, w) => {
    wall.repeat(w, w < 25 ? 3 : 7, (b) => {
      b.at(0, 0.15).window(0.38, 2.1, 1.53, true, ledge, oak)
      b.window(5.11, 2.39, 10.43, true, limestone)
      b.panel(0, 7.36, 2.39, 0.09, ledge, 0.085)
      b.panel(0, 10.71, 2.39, 0.09, ledge, 0.085)
    })
    if (w < 25) pediment(wall, 9.4, 18, 3)
  })
  hip(g, 37.4, 22.8, 17.92, 13.3, slate, 0.94)
  const rear = g.at(0, -14.05, 180)
  rear.mass(10.21, 6.6, 17.91, cream)
  hip(rear, 10.21, 6.6, 17.91, 5.3, slate, 0.98)
  rear.at(0, 3.3).window(5, 2.22, 10.54, true)
  const stairs = g.at(0, 14.4)
  stairs.mass(22.17, 7.21, 18.1, ledge)
  stairs.box(22.77, 7.8, 18.1, 1.17, limestone)
  for (const s of sides) {
    const bay = stairs.at(s * 8.3, 3.61)
    bay.window(4.4, 2.26, 10.6, true)
    bay.window(0.3, 1.97, 2.74, true, limestone, oak)
    column(bay.at(s * 2.15, 0), 3.36, 14.68, 0.64)
  }
  const bell = g.at(0, 15.46)
  tower(bell, 10.38, 34, limestone)
  bell.at(0, 5.21).window(0.1, 2.96, 5.95, true, ashlar, oak)
  bell.turn(
    [
      [34, 6.19],
      [35.21, 6.2],
      [36.32, 4.76],
      [42.15, 4.76],
      [42.6, 5.2],
    ],
    ledge,
    8
  )
  for (let i = 0; i < 8; i++)
    bell
      .at(0, 0, i * 45)
      .at(0, 4.46)
      .window(36.65, 2.03, 4.85, true, limestone, dark)
  bell.turn(
    [
      [42.6, 5.4],
      [44.35, 5.1],
      [47.4, 3.35],
      [49.1, 3.43],
      [49.84, 2.72],
      [51.1, 2.39],
      [65.4, 0.51],
      [67.33, 0.16],
    ],
    patina,
    8
  )
  bell.turn(
    [
      [67.3, 0.22],
      [67.84, 0.48],
      [68.2, 0.22],
      [70, 0],
    ],
    gold,
    8
  )
}

const drawings: Record<string, [angle: number, draw: (g: Frame) => void]> = {
  'Strand:89': [-35.9, palace],
  'Øster:265': [33.5, holmen],
  'Frimands:11': [-35, holyGhost],
  'Øster:97': [-13.3, nikolaj],
  'Rosenborg:1': [-28.3, roundTower],
  'Klædeboe:248': [-22.4, cathedral],
  'Nørre:34': [-25, petri],
  'Christianshavns Kvarter:275': [-49.35, saviour],
  'Christianshavns Kvarter:57': [-141.5, germanChurch],
  'Vester:1': [60, courthouse],
  'Sankt Annæ Vester:491': [35, rosenborg],
  'Sankt Annæ Øster:124': [67.1, amalienborg],
  'Sankt Annæ Øster:189': [22.1, marbleChurch],
}

function drawSite(site: (typeof sites)[number]) {
  const bespoke=site.omit[0]==='Strand:61'?bourseFootprints:
    site.omit[0]==='Strand:55'?Object.values(compound):null
  if(bespoke)return {
    vertices:[],colors:[],footprints:bespoke.map(p=>p.map(([x,z])=>
      [Math.round(x*100)/100,Math.round(z*100)/100] as Plan))
  }
  const [angle, draw] = drawings[site.omit[0]]
  const data: Batch = { vertices: [], colors: [], footprints: [] }
  draw(new Frame(data, site.x, site.z, angle))
  return data
}

// Recompute the walkable map after changing dimensions with the same plan as the mesh.
export function landmarkPlans() {
  return sites.map((site) => ({ ...site, footprints: drawSite(site).footprints }))
}

export function createLandmarks() {
  const group = new THREE.Group()
  const material = new THREE.MeshLambertMaterial({ vertexColors: true })
  for (const site of sites) {
    const { vertices, colors } = drawSite(site)
    if(!vertices.length)continue
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geometry.computeVertexNormals()
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.userData.fixedWorld = true
    mesh.name = site.name
    group.add(mesh)
  }
  return group
}
