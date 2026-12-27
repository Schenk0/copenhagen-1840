import { projecting, type Front } from './designs'
import { hasEntry } from './entrances'
import { windowWidth } from './facade'
import { prop } from './world'

export const bayDepth = 0.32, bayInset = 0.17

// Routes can cross streets whose detail meshes have never been loaded.
// Only the primary frontage has steps or projecting shop windows.
export function registerFront(front: Front) {
  if (front.madeByHand || front.w < 0.01) return
  const {face: {point}, entry, bw, bays} = front
  if (front.hasBay) {
    const half = windowWidth(bw)
    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * bw
      if (hasEntry(entry, u) || !projecting(front, i)) continue
      const l = u - half, r = u + half
      prop([point(l, 0), point(l + bayInset, bayDepth), point(r - bayInset, bayDepth), point(r, 0)])
    }
  }
  if (entry?.steps && !entry.walkIn) {
    const {x, width, steps} = entry
    const reach = 0.31 + 0.258 * (steps - 1)
    prop([point(x - width, 0), point(x + width, 0), point(x + width, reach), point(x - width, reach)])
  }
}
