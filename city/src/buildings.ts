import {roofline,silhouette} from './attics'
import * as T from 'three'
import { Batch, type Frame, type P, along, dist } from './geometry'
import { matte, paint } from './materials'
import { glass, glazing } from './windows'
import {distant,distantWall} from './skyline'
import { elevation, masonry, timber, tiles } from './facade'
import {blind,canvas} from './shop'
import { stone } from './siding'
import { designs } from './designs'
import { nearbyWork } from './frontage'
import { houses, prop } from './world'

// The more labour-intensive joinery, steps, downpipes and roof furniture are
// generated a city block at a time, as their street comes into view.
type House = { key: string; p: P[]; seed: number }
type Block = { center: P; houses: House[]; shell?: T.Group; details?: T.Group; distant?: T.Mesh; shellVertices?: number }
const blocks = new Map<number, Block>()
const registeredFronts = new Set<number>()
for (const [seed, [key, p]] of houses.entries()) {
  if(designs[seed].madeByHand)continue
  const x = Math.floor(p[0][0] / 82),
    z = Math.floor(p[0][1] / 82)
  const id = x + z * 100
  if (!blocks.has(id)) blocks.set(id, { center: [x * 82 + 41, z * 82 + 41], houses: [] })
  blocks.get(id)!.houses.push({ key, p, seed })
}

// The ground edge fades towards the road to ground the building in shadow.
const contact = matte(
  paint(2, 64, (g) => {
    const fade = g.createLinearGradient(0, 0, 0, 64)
    fade.addColorStop(0, '#2d1f1100')
    fade.addColorStop(1, '#2d1f11a1')
    g.fillStyle = fade
    g.fillRect(0, 0, 2, 64)
  })
)
contact.transparent = true
contact.depthWrite = false
const bookshop = 'Wahlske Boghandling'
const ads: Record<string, string> = {
  'Frimands:123': 'BRYGGERIE',
  'Strand:16': 'AUCTION   •   16',
  'Frimands:101': 'KLEINSMED',
  'Frimands:113': bookshop,
  'Frimands:107': 'HANDEL',
}
const signs = new Map<string, T.Material>()
function shop(g: T.Group, text: string, f: Frame, u: number, width: number, h: number) {
  if (!signs.has(text)) {
    const map = paint(
      512,
      80,
      (c) => {
        c.fillStyle = text === bookshop ? '#171a18' : '#26332c'
        c.fillRect(0, 0, 512, 80)
        c.strokeStyle = '#c9a868'
        c.lineWidth = 3
        c.strokeRect(5, 5, 502, 70)
        const gold = c.createLinearGradient(0, 14, 0, 66)
        gold.addColorStop(0, '#e1ac55')
        gold.addColorStop(0.46, '#fff0ab')
        gold.addColorStop(0.7, '#c89141')
        gold.addColorStop(1, '#e1bd76')
        c.fillStyle = gold
        c.font = 'bold 47px Georgia, serif'
        c.textAlign = 'center'
        c.fillText(text, 256, 55, 469)
      },
      12
    )
    signs.set(text, matte(map))
  }
  const face = new Batch(),
    { pos } = f,
    w = Math.min(width * 0.85, text === bookshop ? 5.8 : 3.8) * 0.5
  face.quad(
    0xffffff,
    pos(u + w, h - 0.26, 0.18),
    pos(u + w, h + 0.26, 0.18),
    pos(u - w, h + 0.26, 0.18),
    pos(u - w, h - 0.26, 0.18)
  )
  face.mesh(g, signs.get(text)!, false)
}

function build(block: Block, details: boolean) {
  const g = new T.Group(),
    trim = new Batch(),
    shades = new Batch(),
    roof = new Batch(),
    walls = new Batch(),
    panes = new Batch(),
    linen = new Batch(),
    joinery = new Batch()
  for (const { key, p, seed:index } of block.houses) {
    const {seed,kind,room,hasBay,shutter,bottom,w,face,floors,color,tile,y,base,h,edge,sash,join,high,rise,bays,bw,door}=designs[index]
    const depth = ([x, z]: P) => (z - face.z) * face.dx - (x - face.x) * face.dz
    const across = ([x, z]: P) => (x - face.x) * face.dx + (z - face.z) * face.dz
    const elev = (a: P) => h + Math.max(0, 1 - Math.abs(depth(a) - high) / high) * rise
    const parts: [P[], P[]] = [[], []]
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length],
        length = dist(a, b)
      if (length < 0.01) continue
      const side = along(a, b)
      const n = i === 0 ? bays : Math.max(1, Math.round(length / 2.5))
      // Tiny alternating offsets keep shared walls from z-fighting.
      const offset = -0.002 * (seed % 9)
      const at = (u: number, v: number) => side.pos(u, v, offset)
      if (details) {
        const deepSide = key === 'Strand:16' || (key.startsWith('Frimands:') && dist(a, [-198, -238]) < 54)
        const opening = i === 0 ? door : deepSide ? -1 : undefined
        elevation(walls, panes, side, length, color, sash, base, h, n, floors, seed + i * 31, offset, opening,i===0?room:-1,i===0?kind:(kind===4||seed%9<3?4:2))
      } else {
        distantWall(walls,color,at,length,n,floors,base,h,i===0?door:undefined)
      }
      // Include the ends under the pitched roof in the same draw as the wall.
      // Zero-width UVs tell the distant shader to skip the rows of windows.
      const from = depth(a),
        to = depth(b)
      const cut = (high - from) / (to - from)
      if (!details) parts[from <= high ? 0 : 1].push(a)
      if (cut > 0 && cut < 1) {
        if (!details) {
          const pt: P = [a[0] + (b[0] - a[0]) * cut, a[1] + (b[1] - a[1]) * cut]
          parts[0].push(pt)
          parts[1].push(pt)
        }
        const apex = at(cut * length, h + rise)
        walls.tri(color, at(0, h), apex, at(length, h), [0, 0], [0, 0], [0, 0])
        if (elev(a) > h + 0.001) walls.tri(color, at(0, h), at(0, elev(a)), apex, [0, 0], [0, 0], [0, 0])
        if (elev(b) > h + 0.001)
          walls.tri(color, apex, at(length, elev(b)), at(length, h), [0, 0], [0, 0], [0, 0])
      } else if (elev(a) > h + 0.001 || elev(b) > h + 0.001) {
        walls.quad(color, at(0, h), at(0, elev(a)), at(length, elev(b)), at(length, h), 0, 0)
      }
    }
    if (!details) {
      for (const part of parts)
        if (part.length >= 3)
          roof.surface(tile, part, elev, (q) => [
            across(q) / 2.18,
            ((high - Math.abs(depth(q) - high)) * Math.hypot(1, rise / high)) / 2.07,
          ])
      continue
    }
    const { pos } = face
    const box = (c: number, u: number, v: number, n: number, x: number, y: number, d: number) =>
      joinery.box(c, face, u, v, n, x, y, d)
    box(0x65594b, w / 2, h + 0.04, 0.08, w + 0.18, 0.15, 0.43)
    box(edge, w / 2, h - 0.13, 0.06, w + 0.06, 0.19, 0.28)
    box(0x95816e, w / 2, base, 0.01, w, 0.12, 0.13)
    if (floors > 2) box(edge, w / 2, base + y, 0.04, w, 0.14, 0.21)
    box(0x453e35, w / 2, h - 0.27, 0.029, w, 0.048, 0.12)
    box(edge, w / 2, h - 0.23, 0.052, w, 0.063, 0.17)
    if (floors > 2) box(0x907c63, w / 2, base + y - 0.091, 0.035, w, 0.051, 0.14)
    // Projected casements catch the early light over the street. Thin putty
    // beads and the finer glazing bars live in the pane material.
    const storey = (h - base) / floors,
      half = Math.min(0.74, bw * 0.269)
    const inset = -0.002 * (seed % 9)
    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * bw
      for (let j = 0; j < floors; j++) {
        if (j === 0 && Math.abs(u - door) < 0.1) continue
        const height = base + (j + 0.245) * storey
        const head = height + storey * 0.608
        const l = u - half,
          r = u + half
        // The narrow oblique sun blinds in the Neubourg plate are
        // individual fittings, even on the more formal houses.
        if(designs[index].survey && (
          (key==='Strand:11'&&i<2&&(j===2||j===3))||
          (key==='Strand:9'&&i===1&&(j===1||j===2))||
          (key==='Strand:4'&&i===4&&j===3)||
          (key==='Strand:7'&&i===4&&j===2)
        ))blind(linen,joinery,face,u,half*2+.286,head+.091,1.37+.124*((seed+i+j)%3),seed+i+j)
        const sill = height - 0.072
        const outset = inset - 0.092
        const projection = hasBay && j === 0 && i > 0 && i < bays - 1
        if (projection) {
          const d = 0.32
          if (!registeredFronts.has(seed)) {
            prop([face.point(l, 0), face.point(l + 0.17, d), face.point(r - 0.17, d), face.point(r, 0)])
          }
          const a = pos(l + 0.17, height, d),
            b = pos(l + 0.17, head, d),
            c = pos(r - 0.17, head, d),
            e = pos(r - 0.17, height, d)
          const display=room===-1?4:room
          glass(panes, join, seed + i * 7, a, b, c, e, display)
          glass(panes, join, seed + i * 7 + 1, pos(l, height, 0), pos(l, head, 0), b, a, display)
          glass(panes, join, seed + i * 7 + 2, e, c, pos(r, head, 0), pos(r, height, 0), display)
          for (const s of [-1, 1])
            box(join, u + s * (half - 0.17), (height + head) / 2, d, 0.072, head - height, 0.061)
          box(join, u, sill, 0.14, half * 2 + 0.14, 0.19, 0.44)
          box(join, u, head + 0.062, 0.14, half * 2 + 0.14, 0.146, 0.45)
          box(0x695139, u, head + 0.163, 0.14, half * 2 + 0.23, 0.07, 0.49)
          box(join, u, (sill + base) / 2, 0.12, half * 2, sill - base, 0.4)
        } else {
          // Three visible sides of the sill and its slightly pitched head.
          const left = l - 0.075,
            right = r + 0.075,
            lip = 0.151
          const A = pos(left, sill, lip),
            B = pos(left, height, lip),
            C = pos(right, height, lip),
            D = pos(right, sill, lip)
          trim.quad(0x92816b, A, B, C, D)
          trim.quad(0xc0ad8e, B, pos(left, height + 0.012, -0.11), pos(right, height + 0.012, -0.11), C)
          trim.quad(0x645648, pos(left, sill, -0.03), A, D, pos(right, sill, -0.03))
          for (const x of [left, right])
            trim.quad(
              0x9c8b73,
              pos(x, sill, -0.03),
              pos(x, height, -0.03),
              pos(x, height, lip),
              pos(x, sill, lip)
            )
          if (j < 2) {
            const jamb = height + 0.636 * (head - height)
            trim.quad(
              sash,
              pos(u - 0.033, height, outset),
              pos(u - 0.033, head, outset),
              pos(u + 0.033, head, outset),
              pos(u + 0.033, height, outset)
            )
            trim.quad(
              sash,
              pos(l, jamb, outset + 0.012),
              pos(l, jamb + 0.078, outset + 0.012),
              pos(r, jamb + 0.078, outset + 0.012),
              pos(r, jamb, outset + 0.012)
            )
          }
          if (seed % 4 === 0) {
            trim.quad(
              edge,
              pos(l - 0.057, head, 0.094),
              pos(l - 0.057, head + 0.084, 0.094),
              pos(r + 0.057, head + 0.084, 0.094),
              pos(r + 0.057, head, 0.094)
            )
          }
        }
      }
    }
    // A channel beside the paving, cellar grilles, and occasional shutters.
    shades.quad(0xffffff, pos(0, 0.026, 0), pos(0, 0.026, 1.08), pos(w, 0.026, 1.08), pos(w, 0.026, 0))

    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * bw
      if (Math.abs(u - door) < 0.1) continue
      if (base > 0.68) {
        box(0x363232, u, base * 0.5, 0.014, bw * 0.385, 0.33, 0.045)
      }
      if (shutter && bw > 2.12 && !hasBay) {
        for (const s of [-1, 1]) {
          const x = u + s * bw * 0.373
          box(join, x, base + y * 0.56, 0.045, bw * 0.209, y * 0.59, 0.078)
          for (const j of [-0.68, 0.68]) box(0x282e29, x, base + y * 0.56 + j, 0.094, bw * 0.18, 0.055, 0.036)
        }
      }
    }
    // Door, glazed fanlight, panels, jambs and sandstone stoop
    if (bw > 1.58) {
      // A street can leave the mesh cache and return. Register each stoop once.
      if (!registeredFronts.has(seed)) {
        const { point } = face
        prop([
          point(door - 0.93, 0),
          point(door + 0.93, 0),
          point(door + 0.93, 0.87),
          point(door - 0.93, 0.87),
        ])
      }
      const top = base + y - 0.33
      box(0x443329, door, (bottom + top) / 2, 0.035, 1.56, top - bottom, 0.07)
      box(join, door, (bottom + top - 0.49) / 2, 0.076, 1.36, top - bottom - 0.49, 0.05)
      for (const s of [-1, 1]) {
        box(edge, door + s * 0.773, (bottom + top) / 2, 0.106, 0.12, top - bottom, 0.14)
        for (let j = 0; j < 2; j++) {
          const leafHeight = top - 0.49 - bottom
          const cy = bottom + leafHeight * (j === 0 ? 0.254 : 0.73)
          const size = leafHeight * (j === 0 ? 0.29 : 0.48)
          box(0x2d2921, door + s * 0.32, cy, 0.106, 0.5, size, 0.035)
          box(join, door + s * 0.32, cy, 0.125, 0.434, size - 0.073, 0.035)
        }
      }
      box(0x354146, door, top - 0.24, 0.08, 1.3, 0.36, 0.07)
      for (const t of [-1, 0, 1]) box(edge, door + t * 0.32, top - 0.24, 0.12, 0.035, 0.36, 0.03)
      box(edge, door, top + 0.035, 0.1, 1.85, 0.16, 0.26)
      for (let j = 0; j < 3; j++) {
        const stepHeight = (bottom * (3 - j)) / 3
        trim.box(0x968878, face, door, stepHeight / 2, 0.2 + j * 0.25, 1.84, stepHeight, 0.32)
        trim.box(0x8c7c69, face, door, stepHeight - 0.027, 0.357 + j * 0.25, 1.86, 0.051, 0.035)
      }
    }
    registeredFronts.add(seed)
    if (ads[key]) {
      shop(g, ads[key], face, w / 2, w, base + y + 0.06)
      box(
        0x312c22,
        w / 2,
        base + y + 0.06,
        0.106,
        Math.min(w * 0.85, key === 'Frimands:113' ? 5.8 : 3.8) + 0.052,
        0.574,
        0.12
      )
    }
    const pitch = rise / high
    const attic = (u: number, s: number, front: boolean) => {
      const b = h + (front ? -0.07 : 0.46),
        t = b + (front ? 2.45 : 1.55)
      const n = front ? 0.11 : -0.5
      const l = u - s,
        r = u + s,
        peak = t + s * 0.72
      const C = front ? color : 0xc2af92
      walls.tri(C, pos(l, t, n), pos(u, peak, n), pos(r, t, n))
      walls.quad(C, pos(l, b, n), pos(l, t, n), pos(r, t, n), pos(r, b, n))
      for (const side of [-1, 1]) {
        const end = u + s * side
        trim.tri(C, pos(end, b, n), pos(end, t, n), pos(end, t, -(t - h) / pitch))
        trim.quad(
          tile,
          pos(u, peak, n + 0.18),
          pos(u, peak, -(peak - h) / pitch),
          pos(end, t, -(t - h) / pitch),
          pos(end, t, n + 0.18)
        )
        box(edge, end, t - 0.04, n, 0.105, 0.15, 0.19)
      }
      if (front) box(edge, u, t + 0.016, n + 0.06, s * 2 + 0.03, 0.115, 0.14)
      const nwin = front && s > 2 ? 2 : 1,
        sw = front ? 0.53 : 0.4
      for (let i = 0; i < nwin; i++) {
        const mid = u + (i - (nwin - 1) / 2) * 1.62
        box(edge, mid, (b + t) / 2, n + 0.02, sw * 2 + 0.13, (t - b) * 0.85, 0.1)
        const ll = b + (t - b) * 0.108,
          hh = t - (t - b) * 0.108
        glass(
          panes,
          sash,
          seed + i,
          pos(mid - sw, ll, n + 0.095),
          pos(mid - sw, hh, n + 0.095),
          pos(mid + sw, hh, n + 0.095),
          pos(mid + sw, ll, n + 0.095)
        )
        box(edge, mid, (b + t) / 2, n + 0.1, 0.055, (t - b) * 0.8, 0.03)
        box(edge, mid, (b + t) / 2 + 0.13, n + 0.1, sw * 2, 0.056, 0.03)
      }
    }
    const cap=roofline(designs[index])
    silhouette(joinery,designs[index],cap,true)
    for(const item of cap.windows)attic(item.x,item.half,item.gable)
  }
  linen.mesh(g,canvas)
  trim.mesh(g, stone)
  roof.mesh(g, tiles)
  shades.mesh(g, contact, false)
  if (details) walls.mesh(g, masonry)
  else {
    // At long range submit the enclosing walls and roofs only. Store the
    // chimney and dormer triangles at the tail of the same buffer.
    block.shellVertices = walls.xyz.length/3
    for(const {seed} of block.houses) {
      const facade=designs[seed]
      silhouette(walls,facade,roofline(facade),false)
    }
    block.distant=walls.mesh(g,distant)
  }
  joinery.mesh(g, timber)
  panes.mesh(g, glazing, false)
  g.userData.fixedWorld=true
  g.matrixAutoUpdate = false
  return g
}

export function updateHouses(scene: T.Scene, pos: P) {
  nearbyWork(scene,pos)
  for (const block of blocks.values()) {
    const d = dist(block.center, pos)
    for (const key of ['shell', 'details'] as const) {
      const near = d < (key === 'shell' ? 688 : 132)
      const old = block[key]
      if (near && !old) {
        const made = build(block, key === 'details')
        block[key] = made
        scene.add(made)
      } else if (old) {
        old.visible = near
        if (d > (key === 'shell' ? 797 : 200)) {
          old.traverse((obj) => {
            if (obj instanceof T.Mesh) obj.geometry.dispose()
          })
          scene.remove(old)
          block[key] = undefined
          if (key === 'shell') block.distant = undefined
        }
      }
    }
    if (block.distant) {
      block.distant.visible = !block.details?.visible
      block.distant.geometry.setDrawRange(0,d>315?block.shellVertices!:Infinity)
    }
  }
}

