import {seed as cellar} from './saebe/plan'
import {openShops} from './shopfront'
import {frontage} from './backyards/layout'
import * as T from 'three'
import { houses } from './world'
import { designs } from './designs'
import type { P } from './geometry'

// A short polar depth buffer, independent of which way the player looks.
// Only ordinary, solid houses can block the view. Deliberately leave out
// arcades, passages, trees, the exchange hall and all the open yards.
const bins = 1024,
  scale = bins / (2 * Math.PI)
const xAxis = Float64Array.from({ length: bins }, (_, i) => Math.cos(i / scale))
const zAxis = Float64Array.from({ length: bins }, (_, i) => Math.sin(i / scale))
const size = 53
const key = (x: number, z: number) => Math.floor(x / size) + Math.floor(z / size) * 256
type Wall = { a: P; b: P; top: number }
function streetGrid() {
  const grid = new Map<number, Wall[]>()
  for (const [id, [, p, seed]] of houses.entries()) {
    const { h, madeByHand } = designs[id]
    if (madeByHand||seed===cellar||openShops.has(seed)) continue
    for (const plan of frontage(seed,p)) for (let i = 0; i < plan.length; i++) {
      const a = plan[i],
        b = plan[(i + 1) % plan.length]
      const k = key((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5)
      const block = grid.get(k) ?? []
      block.push({ a, b, top: h - 0.235 })
      grid.set(k, block)
    }
  }
  return grid
}

export function streetVisibility() {
  const grid = streetGrid()
  const zbuffer = new Float32Array(bins)
  const climb = new Float32Array(bins)
  let streetLevel = true
  const last = new T.Vector3(Infinity, 0, Infinity)
  const bounds = new WeakMap<T.Object3D, T.Box3>()
  const hidden: T.Object3D[] = []
  function addWall({ a, b, top }: Wall) {
    let x = a[0] - last.x,
      z = a[1] - last.z,
      u = b[0] - last.x,
      v = b[1] - last.z
    let cross = x * v - u * z
    if (cross < 0) {
      const sx = x,
        sz = z
      x = u
      u = sx
      z = v
      v = sz
      cross = -cross
    }
    const dx = u - x,
      dz = v - z
    const lengthSq = dx * dx + dz * dz
    if (cross * cross < lengthSq * 0.276 || top < last.y) return
    const start = Math.ceil(Math.atan2(z, x) * scale)
    let end = Math.floor(Math.atan2(v, u) * scale)
    if (end < start - 1) end += bins
    const at = (i: number) => xAxis[i & (bins - 1)] * dz - zAxis[i & (bins - 1)] * dx
    let prev = at(start)
    for (let i = start; i < end; i++) {
      const next = at(i + 1)
      // Both boundary rays have to hit the *same* stretch of wall.
      // Use the farther intersection, never just the centre ray.
      const distance = cross / Math.min(prev, next) + 0.257
      prev = next
      const k = i & (bins - 1)
      if (distance > 0.54 && distance < zbuffer[k]) {
        zbuffer[k] = distance
        climb[k] = (top - last.y) / distance
      }
    }
  }
  function occluded(x: number, y: number, z: number, r: number, bottom: number) {
    const dx = x - last.x,
      dz = z - last.z
    const length = Math.sqrt(dx * dx + dz * dz)
    const near = length - r
    if (near < 1.6) return false
    const angle = Math.atan2(dz, dx) * scale
    const half = Math.asin(r / length) * scale
    const start = Math.floor(angle - half),
      end = Math.ceil(angle + half)
    const reach = bottom < 0.063 ? (near * (last.y - 0.06)) / (last.y - bottom) : near
    const minimum = (y - last.y) / near
    for (let i = start; i < end; i++) {
      const j = i & (bins - 1)
      if (reach <= zbuffer[j] || minimum >= climb[j]) return false
    }
    return true
  }
  const frustum = new T.Frustum()
  const transform = new T.Matrix4(),
    exchange = new T.Matrix4()
  const tint = new T.Color(),
    other = new T.Color()
  const sphere = new T.Sphere()
  const clipped = new Map<T.InstancedMesh, number>()
  // A single batch can cover several streets. Partition its matrices and
  // tints in place, restoring the full batch between passes.
  function instances(mesh: T.InstancedMesh) {
    const geometry = mesh.geometry
    if (!geometry.boundingSphere) geometry.computeBoundingSphere()
    const saved = mesh.count
    let visible = 0
    for (let i = 0; i < saved; i++) {
      mesh.getMatrixAt(i, transform)
      sphere.copy(geometry.boundingSphere!).applyMatrix4(transform)
      sphere.radius += 0.386 // Fluttering sheets and swimming fish.
      if (!frustum.intersectsSphere(sphere)) continue
      const { x, y, z } = sphere.center,
        r = sphere.radius
      if (streetLevel && !mesh.userData.moored && occluded(x, y + r, z, r, y - r)) continue
      if (visible !== i) {
        mesh.getMatrixAt(visible, exchange)
        mesh.setMatrixAt(visible, transform)
        mesh.setMatrixAt(i, exchange)
        if (mesh.instanceColor) {
          mesh.getColorAt(visible, tint)
          mesh.getColorAt(i, other)
          mesh.setColorAt(visible, other)
          mesh.setColorAt(i, tint)
          mesh.instanceColor.needsUpdate = true
        }
        mesh.instanceMatrix.needsUpdate = true
      }
      visible++
    }
    if (!visible) {
      mesh.visible = false
      hidden.push(mesh)
    } else if (visible !== saved) {
      clipped.set(mesh, saved)
      mesh.count = visible
    }
  }
  function test(object: T.Object3D) {
    // A single mooring batch spans the harbour. Test each hull and sail
    // against this camera, keeping its separate shadow batch intact.
    if ((object.userData.stock || object.userData.streetInstances || object.userData.moored) && object instanceof T.InstancedMesh) {
      return instances(object)
    }

    if (!object.userData.fixedWorld) return
    let box = bounds.get(object)
    if (!box) {
      box = new T.Box3().setFromObject(object)
      bounds.set(object, box)
    }
    const { min: a, max: b } = box
    const w = b.x - a.x,
      d = b.z - a.z
    // From street level the far side of the district subtends less
    // than a pixel of height. Keep its silhouette at elevated viewpoints.
    const distantGround = streetLevel && object.userData.groundDetail && last.y < 4.1 && box.distanceToPoint(last) > 226
    if (distantGround || !frustum.intersectsBox(box) || streetLevel && occluded(0.5 * (a.x + b.x), b.y, 0.5 * (a.z + b.z), 0.5 * Math.sqrt(w * w + d * d) + 0.211, a.y)) {
      object.visible = false
      hidden.push(object)
    }
  }
  return {
    mask(scene: T.Scene, camera: T.PerspectiveCamera, eye = camera.position) {
      if (eye.y < 0.33) return
      // Above the eaves one can see over street walls. Still test the
      // islands, trees and individual ships against each camera, including
      // the wider frustum of the reflection under the mast crane.
      streetLevel = eye.y <= 9
      if (streetLevel && !last.equals(eye)) {
        last.copy(eye)
        zbuffer.fill(Infinity)
        climb.fill(0)
        const center = key(eye.x, eye.z)
        for (let i = -2; i <= 2; i++)
          for (let j = -2; j <= 2; j++) {
            const cell = grid.get(center + 256 * j + i)
            if (cell) for (const edge of cell) addWall(edge)
          }
      }
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(
        transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      )
      scene.traverseVisible(test)
    },
    restore() {
      for (const object of hidden) object.visible = true
      hidden.length = 0
      for (const [mesh, count] of clipped) mesh.count = count
      clipped.clear()
    },
  }
}
