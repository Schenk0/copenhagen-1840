import * as T from 'three'
import { glass,opened } from './windows'
import { Batch, type Frame } from './geometry'
import { texture as scan } from './surfaces'
export { masonry,timber } from './siding'
import pantile from '../assets/fronts/pantile.webp'
import pantileNormal from '../assets/fronts/pantileNormal.webp'
import pantileArm from '../assets/fronts/pantileArm.webp'

const arm = scan(pantileArm)
export const tiles = new T.MeshStandardMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  map: scan(pantile, true),
  normalMap: scan(pantileNormal),
  normalScale: new T.Vector2(0.93, 0.93),
  roughnessMap: arm,
  aoMap: arm,
  aoMapIntensity: 0.74,
})
// Retain the variation in each fired tile but let the roof colour come from its house.
tiles.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <map_fragment>',
    `
    vec3 fired=texture2D(map,vMapUv).rgb;
    float clay=dot(fired,vec3(.30,.58,.12));
    diffuseColor.rgb*=mix(vec3(clay),fired,.3)*3.95;
  `
  )
}

// Narrow fire houses put four bays in the width occupied by three on
// many later fronts. Keep a substantial opening above the narrower piers.
export function windowWidth(bay:number){
  return Math.min(.756,.203+.227*bay,bay*.345)
}

export function lights(base:number,pitch:number,j:number,floors:number){
  const upper=j===floors-1
  const sill=j===0?.207:upper?.211:.224
  const span=upper?.552:j===1?.651:.609
  const y=base+(j+sill)*pitch
  return {y,head:y+span*pitch}
}

// Build a cut-out wall on street fronts. The windows are recessed behind the
// masonry. Side and rear elevations use the same panes on a simplified surface.
export function elevation(
  stucco: Batch,
  panes: Batch,
  f: Frame,
  width: number,
  colour: number,
  paint: number,
  base: number,
  height: number,
  count: number,
  floors: number,
  seed: number,
  inset: number,
  door?: number,
  room = -1,
  kind=2
) {
  const { pos } = f
  const bay = width / count,
    storey = (height - base) / floors
  const half = windowWidth(bay)
  const deep = door !== undefined
  const glassAt = inset + (deep ? -0.143 : 0.018)
  function panel(x: number, y: number, u: number, v: number) {
    const wall=[pos(x,y,inset),pos(x,v,inset),pos(u,v,inset),pos(u,y,inset)]
    const t0=(y-base)/storey+kind*10+.0001,t1=(v-base)/storey+kind*10+.0001
    stucco.tri(colour,wall[0],wall[1],wall[2],[x/bay,t0],[x/bay,t1],[u/bay,t1])
    stucco.tri(colour,wall[0],wall[2],wall[3],[x/bay,t0],[u/bay,t1],[u/bay,t0])
  }
  const plinth=kind===3?0xb6ad9e:kind===4?0x847564:0x968675
  const p=pos(0,-.08,inset),q=pos(0,base,inset),r=pos(width,base,inset),s=pos(width,-.08,inset)
  stucco.tri(plinth,p,q,r,[0,10],[0,11],[width,11])
  stucco.tri(plinth,p,r,s,[0,10],[width,11],[width,10])
  if (!deep || width < 1.8) panel(0, base, width, height)
  if (width < 1.8) return
  let bottom = base
  for (let j = 0; j < floors; j++) {
    const {y,head:h} = lights(base,storey,j,floors)
    if (deep) panel(0, bottom, width, y)
    let left = 0
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) * bay
      if (j === 0 && door !== undefined && Math.abs(u - door) < 0.1) continue
      const a = u - half,
        b = u + half
      const ll = pos(a, y, glassAt),
        ul = pos(a, h, glassAt),
        ur = pos(b, h, glassAt),
        lr = pos(b, y, glassAt)
      if (deep) {
        panel(left, y, a, h)
        const da = pos(a, y, inset),
          db = pos(a, h, inset),
          dc = pos(b, h, inset),
          dd = pos(b, y, inset)
        stucco.quad(0xa8987e, da, db, ul, ll)
        stucco.quad(0xa8987e, lr, ur, dc, dd)
        stucco.quad(0x786855, db, dc, ur, ul)
        stucco.quad(0x978c77, da, ll, lr, dd)
        left = b
      }
      glass(panes, paint, seed * 43 + i * 7 + j, ll, ul, ur, lr,j===0?room:-1,seed%5===3,door!==undefined && door>=0?opened(seed,i,j):0)
    }
    if (deep) panel(left, y, width, h)
    bottom = h
  }
  if (deep) panel(0, bottom, width, height)
}
