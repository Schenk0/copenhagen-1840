import {along,dist,type P} from '../../geometry'
import {eastWall,westWall} from './mintPlan'
import {rectangle} from './plan'

export const gardens:P[][]=[
  [[477.16,13.55],[490.6,1.19],[511.08,.61],[519.52,32.15],[516.91,43.73],
    [509.22,45.21],[498.74,47.27],[484.07,49.34]],
  [[403.07,90.71],[432.8,84.93],[435.44,98.49],[454.23,94.82],[455.47,101.38],[409.39,107.06]]
]
export const fuel:P[]=[[519.97,6.43],[549.14,1.52],[556.91,31.43],[524.18,38.04]]
export const junk:P[]=[[396.45,142.11],[397.41,117.35],[422.23,118.58],[422.17,146.93],[396.13,145.78]]
export const mastWall:P[]=[[783.96,-236.44],[897.17,-188.8],[913.16,-181.84]]
function fence(a:P,b:P,kind:'grey'|'board'|'picket'|'brick'){
  return {f:along(a,b),w:dist(a,b),kind}
}
function line(p:P[],kind:ReturnType<typeof fence>['kind']){
  return p.slice(1).map((b,j)=>fence(p[j],b,kind))
}
const [upper,lower]=gardens
export const fences=[
  ...line(upper.slice(0,6),'board'),
  fence(upper[6],[494.14,47.81],'board'),fence([490.41,48.51],upper[7],'board'),
  ...line(lower.slice(3),'grey'),fence(lower[5],lower[0],'grey'),
  ...line(fuel,'picket'),fence(fuel[3],[522.83,27.42],'picket'),
  fence([522.05,21.88],fuel[0],'picket'),
  ...line([junk[0],junk[1],[406.42,117.78]],'board'),
  ...line([[411.39,118.15],...junk.slice(2),junk[0]],'board'),
  ...line(westWall,'brick'),...line(eastWall,'brick'),
  fence(mastWall[0],mastWall[1],'brick'),fence([902.56,-186.35],mastWall[2],'brick')
]
export const fenceBounds=fences.map(({f,w,kind})=>rectangle(f,0,w,.137,kind==='brick'?-.407:-.092))

export const coal=along(fuel[0],fuel[1])
export const coalBays=[
  [7.28,-6.14,12.41,7.88,2.52],[21.21,-6.19,12.21,7.98,2.91],
  [21.54,-20.47,12.41,11.44,3.54],[8.95,-25.72,10.03,7.31,1.71]
]
export const coalBounds=coalBays.map(([u,n,w,d])=>rectangle(coal,u-w*.5,u+w*.5,n-d*.5,n+d*.5))

// A quay crane opposite the weigh house, facing the lighter.
export const crane=along([392.22,86.49],[388.68,111.73])
export const craneBounds=rectangle(crane,-2.131,2.131,-.777,.988)

// Outside the pitch house, fire and cauldron sit in a masonry surround.
export const kettle=along([768.73,-1.686],[772.41,1.343])
export const kettleBounds=rectangle(kettle,-.836,.836,-.836,.836)
