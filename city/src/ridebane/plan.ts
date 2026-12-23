import type {District,Site} from '../district'
import type {P} from '../geometry'
import {arcadeSites,rooms,throughRooms,roomLevel} from './roomsPlan'
import {arcadePaths,walkLevel,rideVisits} from './rankPlan'
import {lowWings,turns,covered} from './bendPlan'
import {ridingSurface} from './arena'
import {gateFootprints,coveredWalks} from './arcadePlan'
import {bridge,deck,fan,lane,portal,position,pt,route,visit} from './site'

const {mid,edge,half}=bridge
const crossing=pt(0,mid)
const gate=pt(0,portal.front)
export function stoneLevel(p:P){
  if(Math.abs(p[0]-crossing[0])>52||Math.abs(p[1]-crossing[1])>52)return
  const [x,t]=position(p)
  if(t>264.71&&t<269.118&&Math.abs(x)>14.127&&Math.abs(x)<36.502)return .043
  if(Math.abs(t-mid)<=half&&Math.abs(x)<edge+fan(t))return deck(x,t)
  if(t>portal.rear&&t<portal.front&&Math.abs(Math.abs(x)-portal.centre)<portal.gate)return .071
}

function lowLevel(p:P){
  const [x,t]=position(p)
  if(covered(Math.abs(x),t))return .066
}

const walls=[-1,1].flatMap(s=>{
  const x=s*portal.centre
  return [-1,1].map(side=>route([x+side*portal.half,portal.rear],
    [x+side*portal.half,portal.front],[x+side*portal.gate,portal.front],
    [x+side*portal.gate,portal.rear]))
})
const ends=[-1,1].map(s=>route([s*5.917,mid],[s*5.96,285.21],[s*6.993,282.608],[s*portal.centre,280.5],[s*portal.centre,270]))
const gates:Site={name:'Pavillonerne',x:gate[0],z:gate[1],omit:[],footprints:[...walls,...gateFootprints,...lowWings]}
export const horseback:District={
  sites:[
    {name:'Marmorbroen',x:crossing[0],z:crossing[1],omit:[],footprints:[]},
    gates,...arcadeSites
  ],
  visits:[
    visit('Marmorbroen',[1.983,319.41],[-.387,275],6.188,
      'The marble was under your feet. Norwegian marble paved the raised walks, while the three low arches were faced in sandstone. The four portraits over the water came from the workshop of Louis-Augustin Le Clerc.'),
    visit('Pavillonerne',[-4.53,293.492],[-8.754,277.083],5.618,
      'Eigtved’s two covered entrances sheltered people on foot. Above you are the initials of Christian VI and Sophie Magdalene. Carriages kept to the middle.'),
    ...rideVisits,...rooms
  ],
  level:p=>stoneLevel(p)??ridingSurface(p)??walkLevel(p)??lowLevel(p)??roomLevel(p),
  passages:[[lane.point(mid+half+4,0),lane.point(mid-half-23,0)],...ends,...coveredWalks,...arcadePaths,...turns,...throughRooms]
}
