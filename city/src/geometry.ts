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

// All generated faces use unshared vertices. Avoid re-reading the same
// normal three times and repeating the sRGB conversion for every corner.
const linear = Float32Array.from({ length: 256 }, (_, value) => new T.Color(value).b)
function faceNormals(p: Float32Array) {
  const values = new Float32Array(p.length)
  for (let i = 0; i < p.length; i += 9) {
    const x = p[i + 6] - p[i + 3], y = p[i + 7] - p[i + 4], z = p[i + 8] - p[i + 5]
    const u = p[i] - p[i + 3], v = p[i + 1] - p[i + 4], w = p[i + 2] - p[i + 5]
    const a = Math.fround(y * w - z * v)
    const b = Math.fround(z * u - x * w)
    const c = Math.fround(x * v - y * u)
    const scale = 1 / (Math.sqrt(a * a + b * b + c * c) || 1)
    for (let j = i; j < i + 9; j += 3) {
      values[j] = a * scale
      values[j + 1] = b * scale
      values[j + 2] = c * scale
    }
  }
  return new T.BufferAttribute(values, 3)
}
export class Batch {
  xyz: number[] = []
  rgb: number[] = []
  uv: number[] = []
  tri(c: number, a: V, b: V, d: V, uv1: P = [0, 0], uv2: P = [0, 1], uv3: P = [1, 1]) {
    this.xyz.push(a[0], a[1], a[2], b[0], b[1], b[2], d[0], d[1], d[2])
    const r = linear[(c >> 16) & 255], g = linear[(c >> 8) & 255], blue = linear[c & 255]
    this.rgb.push(r, g, blue, r, g, blue, r, g, blue)
    this.uv.push(uv1[0], uv1[1], uv2[0], uv2[1], uv3[0], uv3[1])
  }
  quad(c: number, a: V, b: V, d: V, e: V, u = 1, v = 1) {
    this.tri(c, a, b, d, [0, 0], [0, v], [u, v])
    this.tri(c, a, d, e, [0, 0], [u, v], [u, 0])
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
  mesh(parent: T.Object3D, material: T.Material, cast = true) {
    if (!this.xyz.length) return
    const g = new T.BufferGeometry()
    const positions = new Float32Array(this.xyz)
    g.setAttribute('position', new T.BufferAttribute(positions, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    g.setAttribute('normal', faceNormals(positions))
    const m = new T.Mesh(g, material)
    m.castShadow = cast
    m.receiveShadow = true
    parent.add(m)
    this.xyz = []
    this.rgb = []
    this.uv = []
    return m
  }
}
