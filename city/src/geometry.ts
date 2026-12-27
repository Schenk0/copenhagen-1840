import * as T from 'three'
import earcut from 'earcut'

export type P = [x: number, z: number]
export type V = [x: number, y: number, z: number]
export const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1])
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(x, b))

export function inside([x, z]: P, p: P[]) {
  let yes = false
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[i],
      [u, v] = p[j]
    if (b > z !== v > z && x < ((u - a) * (z - b)) / (v - b) + a) yes = !yes
  }
  return yes
}

export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// Local coordinates are along the street, up, and out towards the road.
export function frame([x, z]: P, dx: number, dz: number) {
  const pos = (u: number, h: number, n: number): V => [x + dx * u + dz * n, h, z + dz * u - dx * n]
  const point = (u: number, n: number): P => [x + dx * u + dz * n, z + dz * u - dx * n]
  return { x, z, dx, dz, pos, point }
}
export type Frame = ReturnType<typeof frame>
export function along(a: P, b: P) {
  const d = dist(a, b)
  return frame(a, (b[0] - a[0]) / d, (b[1] - a[1]) / d)
}

// Group two 256-face runs in a page to reuse larger buffers. Keep the
// existing weld boundaries so triangle indices and vertex order are stable.
const runSize = 256
const pageSize = runSize * 2
class Page {
  count = 0
  xyz = new Float64Array(pageSize * 9)
  uv = new Float64Array(pageSize * 6)
  dye = new Uint32Array(pageSize)
}
const spare: Page[] = []

// The large district batches are finished before walking starts.
export function releasePages() {
  spare.length = 0
}
const linear = Float32Array.from({ length: 256 }, (_, value) => new T.Color(value).b)
const pigment = Uint16Array.from(linear, value => Math.round(value * 65535))
const origin: P = [0, 0], top: P = [0, 1], corner: P = [1, 1], base: P = [1, 0]
type Editable = { xyz: number[]; uv: number[]; rgb: number[] }

function paint({rgb}: Editable, c: number) {
  const r = linear[(c >> 16) & 255], g = linear[(c >> 8) & 255], b = linear[c & 255]
  rgb.push(r, g, b, r, g, b, r, g, b)
}

function prefix(data: Int16Array | Uint16Array | Float32Array, size: number) {
  return data.length === size ? data : data.slice(0, size)
}

// The fourth word keeps each triple on an 8-byte stride. Expose RGB as
// three components so Three does not enable per-vertex alpha.
function triple(data: Int16Array | Uint16Array, count: number) {
  const buffer = new T.InterleavedBuffer(prefix(data, count * 4), 4)
  return new T.InterleavedBufferAttribute(buffer, 3, 0, true)
}

// Pack common meshes in 4.5 MiB of reusable buffers. These arrays are
// always longer than the result, so only the used prefix reaches Three.
const capacity = 131072
const frameFloats = new Float32Array(pageSize * 9)
const scratch = {
  positions: new Float32Array(3 * capacity),
  normals: new Int16Array(4 * capacity),
  colors: new Uint16Array(4 * capacity),
  coords: new Float32Array(2 * capacity),
}

function pack(pages: Page[], count: number, unitUV: boolean, raw?: Editable, cornerNormals?: number[]) {
  const small = count < capacity
  const positions = small ? scratch.positions : new Float32Array(count * 3)
  const normals = small ? scratch.normals : new Int16Array(count * 4)
  const colors = small ? scratch.colors : new Uint16Array(count * 4)
  // Use one array type per attribute while packing. Narrow the indices
  // and unit UVs once we know the final vertex count.
  const coords = small ? scratch.coords : new Float32Array(count * 2)
  const scale = unitUV ? 65535 : 1
  const index = new Uint32Array(count)
  let used = 0, first = 0
  const source = raw
    ? [{xyz: raw.xyz, uv: raw.uv, count: count / 3, dye: undefined}]
    : pages
  for (const {xyz: p, uv, count: size, dye} of source) {
    // Round each source coordinate once, retaining the original doubles
    // for the exact shared-edge test.
    const xyz = p.length <= frameFloats.length ? frameFloats : new Float32Array(p.length)
    xyz.set(p)
    for (let face = 0; face < size; face++, first += 3) {
      const j = face * 9, t = face * 6
      const ax = xyz[j], ay = xyz[j + 1], az = xyz[j + 2]
      const bx = xyz[j + 3], by = xyz[j + 4], bz = xyz[j + 5]
      const x = xyz[j + 6] - bx, y = xyz[j + 7] - by, z = xyz[j + 8] - bz
      const u = ax - bx, v = ay - by, w = az - bz
      const a = Math.fround(y * w - z * v)
      const b = Math.fround(z * u - x * w)
      const c = Math.fround(x * v - y * u)
      const norm = 32767 / (Math.sqrt(a * a + b * b + c * c) || 1)
      const nx = Math.round(a * norm), ny = Math.round(b * norm), nz = Math.round(c * norm)
      const shade = dye ? dye[face] : 0
      const r = pigment[(shade >> 16) & 255], g = pigment[(shade >> 8) & 255], blue = pigment[shade & 255]

      // Consecutive triangles often form a quad. Reuse its diagonal only
      // when the second face really has the same normal, tint and mapping.
      const last = used * 4 - 4
      let start = 0
      if (face % runSize && dye && !cornerNormals && shade === dye[face - 1] &&
          p[j] === p[j - 9] && p[j + 1] === p[j - 8] && p[j + 2] === p[j - 7] &&
          p[j + 3] === p[j - 3] && p[j + 4] === p[j - 2] && p[j + 5] === p[j - 1] &&
          uv[t] === uv[t - 6] && uv[t + 1] === uv[t - 5] && uv[t + 2] === uv[t - 2] && uv[t + 3] === uv[t - 1] &&
          nx === normals[last] && ny === normals[last + 1] && nz === normals[last + 2]) {
        index[first] = index[first - 3]
        index[first + 1] = index[first - 1]
        start = 2
      }
      for (let k = start; k < 3; k++, used++) {
        const src = face * 3 + k
        index[first + k] = used
        positions[used * 3] = xyz[src * 3]
        positions[used * 3 + 1] = xyz[src * 3 + 1]
        positions[used * 3 + 2] = xyz[src * 3 + 2]
        normals[used * 4] = nx
        normals[used * 4 + 1] = ny
        normals[used * 4 + 2] = nz
        colors[used * 4] = r
        colors[used * 4 + 1] = g
        colors[used * 4 + 2] = blue
        coords[used * 2] = uv[src * 2] * scale
        coords[used * 2 + 1] = uv[src * 2 + 1] * scale
      }
    }
  }

  const geom = new T.BufferGeometry()
  const indexed = used !== count
  if (indexed) {
    const compact = used <= 65535 ? new Uint16Array(index) : index
    geom.setIndex(new T.BufferAttribute(compact, 1))
  }
  geom.setAttribute('position', new T.BufferAttribute(prefix(positions, used * 3), 3))
  geom.setAttribute('normal', cornerNormals ? new T.Float32BufferAttribute(cornerNormals, 3) : triple(normals, used))
  geom.setAttribute('color', raw ? new T.Float32BufferAttribute(raw.rgb, 3) : triple(colors, used))
  const uvData = unitUV ? new Uint16Array(coords.subarray(0, used * 2)) : prefix(coords, used * 2)
  geom.setAttribute('uv', new T.BufferAttribute(uvData, 2, unitUV))
  return geom
}

export class Batch {
  private pages: Page[] = []
  private last?: Page
  private raw?: Editable
  private unitUV = true
  private release() {
    // At most 31 MiB remain between builders.
    for (const page of this.pages) if (spare.length < 512) spare.push(page)
    this.pages.length = 0
    this.last = undefined
  }

  // A few builders raise a finished wall or paint individual vertices
  // (including values above one). Keep those edits fully addressable.
  private editable() {
    if (!this.raw) {
      const raw: Editable = { xyz: [], uv: [], rgb: [] }
      for (const {count, xyz, uv, dye} of this.pages) {
        for (let i = 0; i < 9 * count; i++) raw.xyz.push(xyz[i])
        for (let i = 0; i < 6 * count; i++) raw.uv.push(uv[i])
        for (let i = 0; i < count; i++) paint(raw, dye[i])
      }
      this.release()
      this.raw = raw
    }
    return this.raw
  }
  get xyz() { return this.editable().xyz }
  get rgb() { return this.editable().rgb }
  get uv() { return this.editable().uv }

  tri(c: number, a: V, b: V, d: V, uv1: P = origin, uv2: P = top, uv3: P = corner) {
    if (this.raw) {
      this.raw.xyz.push(a[0], a[1], a[2], b[0], b[1], b[2], d[0], d[1], d[2])
      this.raw.uv.push(uv1[0], uv1[1], uv2[0], uv2[1], uv3[0], uv3[1])
      paint(this.raw, c)
      return
    }
    if (!this.last || this.last.count === pageSize) {
      this.last = spare.pop() ?? new Page()
      this.last.count = 0
      this.pages.push(this.last)
    }
    const {xyz, uv, dye} = this.last
    const face = this.last.count++, p = face * 9, t = face * 6
    xyz[p] = a[0]
    xyz[p + 1] = a[1]
    xyz[p + 2] = a[2]
    xyz[p + 3] = b[0]
    xyz[p + 4] = b[1]
    xyz[p + 5] = b[2]
    xyz[p + 6] = d[0]
    xyz[p + 7] = d[1]
    xyz[p + 8] = d[2]
    uv[t] = uv1[0]
    uv[t + 1] = uv1[1]
    uv[t + 2] = uv2[0]
    uv[t + 3] = uv2[1]
    uv[t + 4] = uv3[0]
    uv[t + 5] = uv3[1]
    dye[face] = c
    if (uv1 !== origin || (uv2 !== top && uv2 !== corner) || (uv3 !== corner && uv3 !== base)) this.unitUV = false
  }
  quad(c: number, a: V, b: V, d: V, e: V, u = 1, v = 1) {
    // Emit both faces together for the common unit quad. At a page
    // boundary, tri still decides exactly where to split the pair.
    if (u === 1 && v === 1 && !this.raw && this.last && this.last.count + 2 <= pageSize) {
      const {xyz, uv, dye, count} = this.last
      const p = count * 9, t = count * 6
      this.last.count += 2
      xyz[p] = xyz[p + 9] = a[0]
      xyz[p + 1] = xyz[p + 10] = a[1]
      xyz[p + 2] = xyz[p + 11] = a[2]
      xyz[p + 3] = b[0]
      xyz[p + 4] = b[1]
      xyz[p + 5] = b[2]
      xyz[p + 6] = xyz[p + 12] = d[0]
      xyz[p + 7] = xyz[p + 13] = d[1]
      xyz[p + 8] = xyz[p + 14] = d[2]
      xyz[p + 15] = e[0]
      xyz[p + 16] = e[1]
      xyz[p + 17] = e[2]
      uv[t] = uv[t + 1] = uv[t + 2] = uv[t + 6] = uv[t + 7] = uv[t + 11] = 0
      uv[t + 3] = uv[t + 4] = uv[t + 5] = uv[t + 8] = uv[t + 9] = uv[t + 10] = 1
      dye[count] = dye[count + 1] = c
      return
    }
    if (u === 1 && v === 1) {
      this.tri(c, a, b, d)
      this.tri(c, a, d, e, origin, corner, base)
    } else {
      this.tri(c, a, b, d, origin, [0, v], [u, v])
      this.tri(c, a, d, e, origin, [u, v], [u, 0])
    }
  }
  surface(c: number, p: P[], height: (p: P) => number, uv: (p: P) => P = ([x, z]) => [x / 5, z / 5]) {
    const idx = earcut(p.flat())
    const verts = p.map(([x, z]): V => [x, height([x, z]), z])
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i],
        b = idx[i + 1],
        d = idx[i + 2]
      this.tri(c, verts[a], verts[b], verts[d], uv(p[a]), uv(p[b]), uv(p[d]))
    }
  }
  box(c: number, { pos }: Frame, u: number, h: number, n: number, w: number, y: number, d: number) {
    const l = u - w / 2,
      r = u + w / 2,
      t = h + y / 2,
      b = h - y / 2,
      k = n - d / 2,
      f = n + d / 2
    const a = pos(l, b, k),
      e = pos(l, t, k),
      i = pos(r, t, k),
      j = pos(r, b, k)
    const m = pos(l, b, f),
      o = pos(l, t, f),
      q = pos(r, t, f),
      s = pos(r, b, f)
    this.quad(c, m, o, q, s)
    this.quad(c, j, i, e, a)
    this.quad(c, a, e, o, m)
    this.quad(c, s, q, i, j)
    this.quad(c, o, e, i, q)
    this.quad(c, a, m, s, j)
  }
  post(c: number, [x, z]: P, h: number, top: number, r: number, end = r, sides = 8) {
    const ring = (i: number, y: number, r: number): V => [
      x + Math.cos((i * Math.PI * 2) / sides) * r,
      y,
      z + Math.sin((i * Math.PI * 2) / sides) * r,
    ]
    for (let i = 0; i < sides; i++) {
      const a = ring(i, top, end),
        b = ring(i + 1, top, end)
      this.quad(c, ring(i, h, r), a, b, ring(i + 1, h, r))
      if (end > 0) this.tri(c, a, [x, top, z], b)
    }
  }
  // Sculpted surfaces supply their own normals, one per original corner.
  mesh(parent: T.Object3D, material: T.Material, cast = true, cornerNormals?: number[]) {
    const count = this.raw ? this.raw.xyz.length / 3 :
      this.last ? 3 * ((this.pages.length - 1) * pageSize + this.last.count) : 0
    if (!count) return
    const g = pack(this.pages, count, this.unitUV && !this.raw, this.raw, cornerNormals)
    const m = new T.Mesh(g, material)
    m.castShadow = cast
    m.receiveShadow = true
    parent.add(m)
    this.release()
    this.raw = undefined
    this.unitUV = true
    return m
  }
}
