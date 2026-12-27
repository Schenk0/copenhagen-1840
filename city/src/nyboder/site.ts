import {along,dist,frame,type Frame,type P,random} from '../geometry'

// Coordinates on Sterm's St. Annæ Vester sheet, cropped at (1200,800).
// The axes run along and across the long rows. Use the same registration
// to the numbered parcels as the surrounding rows from estates.py.
const angle=.396
const axis=frame([97.836,-1035.493],Math.cos(angle),Math.sin(angle))
export const pt=(x:number,y:number)=>axis.point(.475*y,.4686*x)
export const path=(...p:P[])=>p.map(a=>pt(...a))
export const box=(f:Frame,l:number,r:number,a:number,b:number):[P,P,P,P]=>[
  f.point(l,a),f.point(r,a),f.point(r,b),f.point(l,b)
]
export type Row={
  f:Frame
  width:number
  count:number
  seed:number
  deep:number
  tall:boolean
  eaves:number
  rise:number
  first:number
  direction:number
}
function row(a:P,b:P,seed:number,tall:boolean,first:number,end:number):Row{
  const width=dist(a,b)
  const count=Math.abs(first-end)+1
  return {f:along(a,b),width,count,seed,deep:tall?8.18:7.67,tall,
    eaves:tall?5.27:2.495,rise:tall?3.645:3.895,first,direction:first>end?-1:1}
}

// Outside edges and numbers at each end. Sterm numbers continue back
// along the other side of a street. Leave the two legs of Adelgade open.
type Plot=[x:number,top:number,bottom:number,first:number,last:number]
export type Block={l:Row;r:Row}
const blocks:Block[]=[]
function pair(l:Plot,r:Plot,tall=false){
  const k=blocks.length*2
  const block={
    l:row(pt(l[0],l[2]),pt(l[0],l[1]),k,tall,l[3],l[4]),
    r:row(pt(r[0],r[1]),pt(r[0],r[2]),k+1,tall,r[3],r[4])
  }
  blocks.push(block)
  return block
}

pair([166,357,552,1,11],[219,348,534,13,23])
pair([247,323,519,26,15],[299,312,498,12,1])
pair([405,272,406,1,8],[456,259,405,9,17])
pair([482,245,404,17,9],[534,227,417,15,26])
pair([558,196,404,26,14],[611,177,386,14,26])
pair([637,163,370,26,14],[690,143,349,14,26])
pair([715,142,339,12,1],[768,142,321,11,1])
pair([793,164,322,1,9],[846,164,322,9,1],true)

pair([164,590,760,11,1],[215,573,760,32,21])
pair([242,558,760,13,1],[294,542,760,1,13])
pair([320,534,760,14,1],[374,514,760,34,19])
const guards=pair([399,522,760,17,2],[451,508,760,26,10])
export const home=pair([479,470,760,19,1],[532,450,760,19,1])
pair([557,442,760,21,1],[610,422,760,21,1])
pair([636,411,760,23,1],[690,390,760,23,1])
pair([716,382,760,24,1],[768,360,760,24,1],true)
// On Sterm's return side of Elephantgade the numbers run from 49 to 25.
export const elephant=pair([793,352,760,49,25],[846,352,760,25,1],true)
pair([871,165,774,36,1],[925,206,727,36,7],true)
pair([952,235,704,31,3],[1006,274,659,26,3],true)

pair([248,795,960,9,1],[294,795,960,1,10])
pair([408,795,992,13,1],[452,795,992,24,13])
pair([478,795,992,12,1],[531,795,992,24,13])
pair([557,795,992,12,1],[610,795,992,24,13])
pair([637,795,976,11,1],[689,795,931,9,1])
pair([715,795,908,7,1],[767,795,864,4,1])

// The school and the short rows on the triangular site face towards
// the ropewalk. Their axes turn with the edge of the fortifications.
blocks.push({
  l:row(pt(1035,529),pt(1170,393),50,true,1,9),
  r:row(pt(1201,420),pt(1035,587),51,true,16,5)
})
export const endRow=row(pt(1247,458),pt(1044,650),52,true,1,14)

export const rows=blocks.flatMap(b=>[b.l,b.r]).concat(endRow)

// Each door opens off a small through hall between the living rooms.
// Here the two end-to-end houses let the walker cross the entire yard.
export const bay=(r:Row,i:number)=>r.width/r.count*(i+.5)
export const door=(r:Row,i:number)=>bay(r,i)+(i%2?1:-1)*r.width/r.count*.308
export const passage=[{row:home.l,i:10},{row:home.r,i:8},{row:elephant.l,i:20},{row:elephant.r,i:4}]
export const isOpen=(r:Row,i:number)=>passage.some(o=>o.row===r&&i===o.i)
export const inside=(r:Row)=>frame(r.f.point(door(r,passage.find(o=>o.row===r)!.i),0),r.f.dx,r.f.dz)
export const hearth=(r:Row,i:number)=>r.f.pos(bay(r,i),r.eaves+r.rise+1.01,-r.deep*.5)
export const nyboderFires=rows.map((r,j)=>({
  start:hearth(r,Math.floor(r.count*(.319+(j*1.713)%.55))),size:.146,
  power:.573+.244*Math.sin(j),phase:j*.486%1,length:10.34,height:5.27,heading:-.326+.13*Math.cos(j),distance:0
}))

function ends({l,r}:Block){
  const near=l.f.point(l.width,-l.deep)
  const far=l.f.point(0,-l.deep)
  const a=r.f.point(0,-r.deep)
  const b=r.f.point(r.width,-r.deep)
  const project=([x,z]:P)=>(x-near[0])*r.f.dx+(z-near[1])*r.f.dz
  const lo=Math.max(0,project(a)),hi=Math.min(project(far),project(b))
  const depth=(a[0]-near[0])*r.f.dz-(a[1]-near[1])*r.f.dx
  const f=frame(near,r.f.dx,r.f.dz)
  return {lo,hi,depth,f}
}
export const yards=blocks.map(b=>({...ends(b),open:b===home,guard:b===guards}))
const rnd=random(3118)
export const nyboderTrees=yards.flatMap(({lo,hi,f,depth,open,guard})=>{
  const trees=[]
  for(let u=lo+6;u<hi-3;u+=16+27*rnd()){
    if(open&&Math.abs(u-64)<19||guard&&u<17)continue
    const scale=.397+rnd()*.187
    trees.push({at:f.point(u,depth*(.33+.34*rnd())),scale,height:scale*(1.16+rnd()*.435)})
  }
  return trees
})

export function building(a:P,b:P,depth:number){
  const f=along(a,b),width=dist(a,b)
  return {f,width,depth,p:box(f,0,width,0,-depth)}
}
export const watch=building(pt(404,493),pt(429,483),7.415)
export const watchShed=building(pt(429,483),pt(438.2,479.32),5.41)
export const hospital=[
  building(pt(324,494),pt(324,294),8.167),
  building(pt(373.5,281),pt(373.5,473),8.167)
]
export const school=[
  building(pt(1103,348),pt(1035,408),8.214),
  building(pt(1035,466),pt(1139,370),8.214)
]
export const stores=[
  building(pt(1110,286),pt(1025,221),9.662),
  building(pt(1199,357),pt(1122,297),9.662)
]
export const post=building(pt(861,77),pt(839,59),10.624)
