import {isUpstairs} from './upperBays'
import {hasEntry,type Entry} from './entrances'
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
  kind=2,
  entry?:Entry,
  ground=colour
) {
  const { pos } = f
  const bay = width / count,
    storey = (height - base) / floors
  const half = windowWidth(bay)
  const deep = door !== undefined
  const glassAt = inset + (deep ? -0.143 : 0.018)
  // Pack the extent into the same UV as the bay and floor. This lets
  // rain gather where the roof or a party wall actually meets the face.
  const extent = count*256+.004
  const course = floors*100+kind*10+.001
  const belt=base+(height-base-.2)/floors
  function section(x: number, y: number, u: number, v: number) {
    if(ground!==colour&&y<belt&&v>belt){
      section(x,y,u,belt)
      section(x,belt,u,v)
      return
    }
    const tone=y<belt?ground:colour
    const wall=[pos(x,y,inset),pos(x,v,inset),pos(u,v,inset),pos(u,y,inset)]
    const t0=(y-base)/storey+course,t1=(v-base)/storey+course
    const s0=x/bay+extent,s1=u/bay+extent
    stucco.tri(tone,wall[0],wall[1],wall[2],[s0,t0],[s0,t1],[s1,t1])
    stucco.tri(tone,wall[0],wall[2],wall[3],[s0,t0],[s1,t1],[s1,t0])
  }
  function panel(x:number,y:number,u:number,v:number){
    if(!entry||y>=entry.top||x>=entry.x+entry.half||u<=entry.x-entry.half){
      section(x,y,u,v)
      return
    }
    const l=entry.x-entry.half,r=entry.x+entry.half
    if(x<l)section(x,y,l,v)
    if(u>r)section(r,y,u,v)
    if(v>entry.top)section(Math.max(l,x),entry.top,Math.min(r,u),v)
  }
  const plinth=kind===3?0xb6ad9e:kind===4?0x847564:0x968675
  const start=entry?.cellar?width-bay:0
  const ends=entry?[[start,entry.x-entry.half],[entry.x+entry.half,width]]:[[0,width]]
  for(const [l,r] of ends){
    const p=pos(l,-.08,inset),q=pos(l,base,inset),a=pos(r,base,inset),b=pos(r,-.08,inset)
    stucco.tri(plinth,p,q,a,[l,10],[l,11],[r,11])
    stucco.tri(plinth,p,a,b,[l,10],[r,11],[r,10])
  }
  if (!deep || width < 1.8) panel(0, base, width, height)
  if (width < 1.8) return
  let bottom = base
  for (let j = 0; j < floors; j++) {
    const {y:regular,head:h} = lights(base,storey,j,floors)
    const work=j===0?entry?.workLight:undefined
    if(deep&&work){
      const centre=(work.bay+.5)*bay
      panel(0,bottom,centre-half,regular)
      panel(centre-half,bottom,centre+half,work.sill)
      panel(centre+half,bottom,width,regular)
    }else if (deep) panel(0, bottom, width, regular)
    let left = 0
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) * bay
      if (j === 0 && hasEntry(entry,u)) continue
      const a = u - half,
        b = u + half
      const y=work?.bay===i?work.sill:regular
      const ll = pos(a, y, glassAt),
        ul = pos(a, h, glassAt),
        ur = pos(b, h, glassAt),
        lr = pos(b, y, glassAt)
      if (deep) {
        panel(left, regular, a, h)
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
      const primary=door!==undefined&&door>=0
      if((j!==0||!entry?.walkIn)&&!(primary&&isUpstairs(seed,i,j))){
        glass(panes,paint,seed*43+i*7+j,ll,ul,ur,lr,j===0?room:-1,seed%5===3,primary?opened(seed,i,j):0)
      }
    }
    if (deep) panel(left, regular, width, h)
    bottom = h
  }
  if (deep) panel(0, bottom, width, height)
}
