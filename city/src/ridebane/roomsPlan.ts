import {supports} from './arcadePlan'
import type {Site} from '../district'
import type {P} from '../geometry'
import {court,line,position,pt,route,visit} from './site'
import {midway,laneX,outer,span,step,rank,inner,reach,pier} from './rankPlan'

export const posts=[-11.431,11.431]
export const roomMid=(laneX+outer)/2
export const clear=(outer-laneX)/2
export const school=line(-roomMid,midway,-roomMid,midway+1)
export const stalls=line(roomMid,midway,roomMid,midway-1)
export const gateway=1.647
export const grid=step*5.5
export const floor=.086
export const ride={run:30,half:10,panel:1.946,ledge:6.14,high:12.496}
// A straight run along the walls and two half circles on a loose rein.
// Keep clear of the pillars and the central lesson.
export const trot={straight:19.8,radius:6.55}
export const schoolCircuit=[1,-1].flatMap(side=>{
  const {straight,radius}=trot
  const turn=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8
    return school.point(side*(straight+radius*Math.sin(a)),-side*radius*Math.cos(a))
  })
  return [school.point(0,-side*radius),...turn]
})
export const boxes={axis:-3.644,line:2.901,width:6.969,high:3.629,rise:1.918,spacing:4.7}
const {axis,line:edge,width,spacing}=boxes
export const stallRows=[axis-edge,axis+edge]
export const stallEnd=spacing*6.5

// The central bay is open to the arcade. A full-width gallery above it
// leaves the riding surface free of piers. The opposite wing has two
// long rows of stalls, reached through a second gate in the partition.
function roomWalls(s:number){
  const half=span*.5
  const w=s<0?school:stalls
  const inner=s<0?ride.half:edge+axis
  const back=s<0?-ride.half:axis-edge
  const end=s<0?ride.run:stallEnd
  const blocks=s<0?[court(w,-end,end,-clear,back)]:[
    court(w,-end,-spacing*.5,-clear,back),court(w,spacing*.5,end,-clear,back),
    court(w,-spacing*.5,spacing*.5,-clear,axis-width)
  ]
  for(const z of [-1,1]){
    const a=half*z,b=end*z
    blocks.push(court(w,Math.min(a,b),Math.max(a,b),-clear,z>0?5.32:4.39))
    blocks.push(court(w,Math.min(b,z*gateway),Math.max(b,z*gateway),inner,clear))
  }
  if(s<0)for(const d of posts)blocks.push(court(w,d-.146,d+.146,-.146,.146))
  return blocks
}

export const arcadeSites:Site[]=[-1,1].map(s=>{
  const a=rank(s)
  const p=pt(s*inner,midway)
  return {
    name:s<0?'Ridehuset':'Hofteatret',
    x:p[0],z:p[1],omit:[],
    footprints:[
      ...supports(a),...roomWalls(s),
      court(a.f,-pier*.5,span+pier*.5,-reach,-reach+.31)
    ]
  }
})

export function roomLevel(p:P){
  const [x,t]=position(p)
  if(Math.abs(x)<laneX||Math.abs(x)>outer||Math.abs(t-midway)>grid)return
  return floor
}

export function sandUnderfoot(p:P){
  const [x,t]=position(p)
  return Math.abs(x+roomMid)<=ride.half&&Math.abs(t-midway)<=ride.run
}
export const rooms=[
  visit('Marmorstalden',[roomMid-axis,midway+19.631],[roomMid-axis,midway-16.842],3.64,
    'The white vaults rest on rows of dark marble. A plan published in 1746 shows paired stalls along a central aisle. Even the mangers were cut from marble. The horses, people and open doors are staged.'),
  visit('Det Kongelige Ridehus',[-roomMid-3.547,midway+21.319],[-roomMid-.084,midway-29.97],5.013,
    'The hanging roof trusses left a clear riding floor of 20 by 60 metres. The king could watch from the projecting box. The two posts on the floor are for training horses and carry no part of the gallery.')
]
export const throughRooms=[
  route([-52,midway],[-59,midway],[-roomMid+5.183,midway],[-roomMid,midway],[-roomMid-7.821,midway]),
  route([52,midway],[59,midway],[roomMid-axis,midway],[roomMid+width-axis-.63,midway]),
  [stalls.point(-stallEnd+1,axis),stalls.point(stallEnd-1,axis)],
  [school.point(-28.5,-4.119),school.point(28.5,-4.119)]
]

// Test in the same frame as the arcade light grid. The upper gallery
// extends over the arcade. A horse box gets its light from the aisle and
// the high windows at the back of each stall.
export function insideRidingRoom(u:number,n:number,h:number){
  const v=roomMid-Math.abs(u),a=Math.abs(n)
  if(v< -clear||a>grid)return false
  if(u<0){
    if(h>ride.high||a>ride.run||v>clear+(h>6.065?4.835:0))return false
    return true
  }
  return v<clear&&h<(v>axis+width?5.815:5.539)
}
