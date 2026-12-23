import {yard as works,shipyardTrees} from './yard/area'
import {entrance as navalGate, entryTrees} from './yard/gatePlan'
import {along, clamp, dist, frame, type Frame, type P} from '../geometry'
import type {District, Visit} from '../district'

// These three corners of Øster 265 occur on both parcel surveys. At the
// crossing u points towards the south porch, n towards the organ end.
const a:P=[289.03,103.29], b:P=[299.60,112.38], c:P=[351.14,140.95]
const choirEnd=along(a,b)
export const west=-26.741, east=26.09, north=-22.25, south=22.99
export const nave=dist(a,b)/2, arm=7.32
export const crossing=frame(choirEnd.point(nave,-west),choirEnd.dx,choirEnd.dz)
export const {point}=crossing
export function axis(u:number,n:number){
  return frame(point(u,n),crossing.dx,crossing.dz)
}
function relative({x,z,dx,dz}:Frame,p:P):P{
  return [(p[0]-x)*dx+(p[1]-z)*dz,(p[0]-x)*dz-(p[1]-z)*dx]
}
function rect(f:Frame,l:number,r:number,a:number,b:number):P[]{
  return [f.point(l,a),f.point(l,b),f.point(r,b),f.point(r,a)]
}
function visit(name:string, pos:P, at:P, h:number, detail:string):Visit{
  return {name,pos,angle:Math.atan2(at[0]-pos[0],pos[1]-at[1]),pitch:Math.atan2(1.62-h,dist(pos,at)),detail}
}

export const chapel=along(b,c)
export const length=dist(b,c), depth=8.5
export const inset=depth*11.94/57.71
export const rear=55.5
export const door=inset+rear*.5
export const stair={height:2.26, width:2.54, steps:14, run:3.64, top:1.04}
export const chapelEnd=chapel.point(inset+rear,depth)
export const sacristy={x:-nave-3.48,far:west+7.54}
export const porch={x:south+2.01,w:2.85}

export type Gate={x:number,w:number,kind:'pedestrian'|'coach'|'crest'}
export type Screen={f:Frame,width:number,gates:Gate[],edge?:'plain'|'quay'}
function screen(from:P,to:P,gates:Gate[]=[],edge?:'plain'|'quay'):Screen{
  return {f:along(from,to),width:dist(from,to),gates,edge}
}
const yard=point(-22.7,-27.54), archive=point(-12.2,46)
const channel=point(38.3,47.74)
export const little=screen(yard,point(north,-arm),[{x:17.53,w:2.54,kind:'crest'}])
export const great=screen(point(north,arm),archive,[
  {x:2.34,w:2.38,kind:'crest'},
  {x:16.69,w:1.61,kind:'pedestrian'},{x:19.97,w:3.18,kind:'coach'},{x:23.25,w:1.61,kind:'pedestrian'},
  {x:37.66,w:2.32,kind:'crest'}
])
export const screens=[
  screen(point(sacristy.x,west-.178),yard),little,great,
  screen(archive,point(-2.26,43.9),[],'plain'),
  screen(point(-2.26,43.9),point(9.42,43.67),[],'plain'),
  screen(point(9.42,43.67),point(15.43,41.59),[],'plain'),
  screen(point(15.43,41.59),point(28.35,44.84),[],'plain'),
  screen(point(28.35,44.84),channel,[],'plain'),
  screen(channel,point(47.75,26),[],'quay'),
  screen(point(47.75,26),point(62.6,-4.98),[],'quay'),
  screen(point(62.6,-4.98),chapelEnd,[],'quay')
]
export function panels({gates,width}:Screen){
  return [0,...gates.map(g=>g.x+g.w/2)].map((l,i):P=>[l,gates[i]?gates[i].x-gates[i].w/2:width])
}
export const parishLimes=[
  point(-17.7,-19.3),point(-19.1,-13.6),
  point(-15.53,15.2),point(-13.96,20.28),point(-10.23,34.32),point(-7.3,40.5),
  point(1.63,38.94),point(11.62,36.92),point(22.69,39.46),point(32.96,39.27),
  point(39.81,31.42),point(45.33,19.36),point(50.22,8.35),point(55.42,-.45),
  point(14.98,15.16),point(23.79,18.42),point(27.63,-8.92),point(41.55,-4.68)
]
export const holmenLimes=[...parishLimes,...entryTrees,...shipyardTrees]
export const lawns:P[][]=[
  [yard,point(north,-arm),point(-nave,-arm),point(-nave,west)],
  [point(north,arm),...screens.slice(3).map(s=>s.f.point(0,0)),chapelEnd,chapel.point(inset,depth),
    point(nave,east),point(-nave,east),point(-nave,arm)]
]
export const memorials:P[]=[[10.74,18.1],[38.14,16.9],[45.36,5.24],[21.21,34.61]]
export const gardenUV=(p:P)=>relative(crossing,p)

const entrance=great.gates[2].x
const outer=great.f.point(entrance-2.85,12.42)
const landing=chapel.point(door,depth+stair.top+stair.run+.8)

function steps(p:P){
  if(Math.abs(p[0]-landing[0])>7||Math.abs(p[1]-landing[1])>7)return
  const [u,n]=relative(chapel,p)
  if(Math.abs(u-door)>stair.width*.5||n<depth||n>depth+stair.top+stair.run)return
  return stair.height*clamp(1-(n-depth-stair.top)/stair.run,0,1)
}

export const holmen:District={
  sites:[
    {name:'Holmens Kirke',x:crossing.x,z:crossing.z,omit:['Øster:265'],footprints:[
      rect(crossing,-nave,nave,west-.46,east),
      rect(crossing,north,south,-arm,arm),
      rect(crossing,-9.21,-nave,-11.08,-8.39),
      rect(crossing,sacristy.x,-nave,west-.315,sacristy.far),
      rect(crossing,south,porch.x,-porch.w,porch.w),
      ...memorials.map(([u,n])=>rect(crossing,u-.42,u+.42,n-.53,n+.53)),
      ...parishLimes.map(([x,z]):P[]=>[[x-.193,z],[x,z-.193],[x+.193,z],[x,z+.193]]),
      ...screens.flatMap(s=>s.gates.flatMap(g=>[-1,1].map(side=>{
        const u=g.x+side*g.w/2
        return rect(s.f,u-.059,u+.059,-g.w*.5-.231,0)
      }))),
      ...screens.flatMap(s=>panels(s).map(([l,r])=>rect(s.f,l,r,-.315,.315)))
    ]},
    {name:'Det store Gravkapel',x:landing[0],z:landing[1],omit:[],footprints:[
      [chapel.point(0,-.52),chapel.point(length,-.52),chapelEnd,chapel.point(inset,depth)],
      ...[-1,1].map(s=>rect(chapel,door+s*stair.width*.5-.088,door+s*stair.width*.5+.088,depth,depth+stair.top+stair.run))
    ]},
    ...navalGate.sites,
    ...works.sites
  ],
  visits:[
    visit('Holmens Kirke',point(-31,-65),point(1,-14),11.42,
      'The gable facing the canal survives from the naval anchor forge. In 1840 there was still glass behind the altar. Pearl-grey oil paint covered the church and chapel, with shiny black tiles newly laid on the church roof.'),
    visit('Urtegården',outer,great.f.point(entrance+1.251,-5.43),3.12,
      'A carriage gate flanked by two smaller gates opens into the old churchyard of the naval parish. From here the path leads around the organ end of the church to the burial chapel.'),
    visit('Gravkapellet',point(47.5,4.6),chapel.point(door,depth),4.08,
      'Two rows of burial vaults lie beneath Ernst’s long gallery. The windows towards the burial ground are painted imitations. Frederik IV required a low roof to keep his view across the water.'),
    ...navalGate.visits,
    ...works.visits
  ],
  passages:[
    [point(-32,-13),point(north-1,0),point(-28,12),outer],
    [point(-28,-11),little.f.point(little.gates[0].x,0),point(-15,-12),point(-16,-23)],
    [outer,great.f.point(entrance,-2),point(-11,30),point(0,30),point(0,east+.63)],
    [point(0,30),point(14,29),point(31,13),point(32,0),point(porch.x+.68,0)],
    [point(32,0),landing,chapel.point(door,depth+.72)],
    ...navalGate.passages,
    ...works.passages
  ],
  level:steps
}
