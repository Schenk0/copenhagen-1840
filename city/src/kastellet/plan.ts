import type {District} from '../district'
import type {Grove} from '../rosenborg/walks'
import {along,frame,type Frame,type P,random} from '../geometry'
import {foundations,type Plan,type Wing} from '../courts'
import {drives} from '../glacis/site'
import {look} from '../gates/site'
import {deck} from '../defence/topography'
import type {Mill} from '../defence/avenue'
import {windward} from '../defence/wind'
import {local} from '../rosenborg/walks'
import {axis,court,depth,gates,half,king,norway,opening,level,blocked,limit} from './banks'

export function box(f:Frame,x:number,n:number,w:number,d:number):Plan{
  return [f.point(x-w/2,n+d/2),f.point(x+w/2,n+d/2),f.point(x+w/2,n-d/2),f.point(x-w/2,n-d/2)]
}
function hall(x:number,n:number,w:number,d:number,facing:'east'|'west'|'north'|'south'){
  const pos=court(x,n)
  const {dx,dz}=axis
  const f=facing==='east'?frame(pos,-dz,dx):facing==='west'?frame(pos,dz,-dx):
          facing==='north'?frame(pos,dx,dz):frame(pos,-dx,-dz)
  return {p:box(f,0,0,w,d),f,w,d}
}
export type Hall=ReturnType<typeof hall>

// The numbers are the subdivisions printed on Sterm's six barracks.
const rows:[string,number,number,number][]=[
  ['Elefantstok',-37,-1,9],['Svanestok',-37,1,9],
  ['Artilleristok',0,-1,8],['Generalstok',0,1,8],
  ['Stjernestok',43,-1,6],['Fortunstok',43,1,6]
]
export const ranks=rows.map(([name,x,side,count],i)=>{
  const length=count*8.52
  return {...hall(x,side*(22+length/2),length,8.94,x===0?'west':'east'),name,count,i}
})

// Keep the old passage through the service yard aligned with the lane.
export const stores:Wing={p:box(axis,-19.11,-40.64,15.64,6.11),gate:[7.82,7.82,4.87]}
// The south post watches the bend. The yellow house across the north
// bridge follows Købke's 1837 view, with a porch facing the sentry.
function outpost(f:Frame,w:number,d:number){
  return {f,w,d,p:box(f,0,0,w,d)}
}
export const southPost=outpost(along(king.point(-22.47,85.82),king.point(-15.81,78.353)),12.54,6.52)
export const northPost=outpost(frame(norway.point(-13.341,86.222),-norway.dx,-norway.dz),10.57,6.55)

export const church=hall(-118.4,0,36.8,16.8,'east')
export const jail=hall(-130.94,0,21.5,8.28,'west')
export const command=hall(106,0,31.8,10.8,'west')
export const wings=[-1,1].map(s=>hall(92.1,s*11.7,17,8.4,s<0?'north':'south'))
export const depots=[-1,1].flatMap(s=>[
  hall(-76.5,s*44.5,45,11.4,'east'),
  hall(-93.7,s*27.7,23.0,11.4,s<0?'north':'south')
])
export const powder=[hall(-40,-176,22,10.9,'north'),hall(169,-114,22,10.9,'north')]
export const sheds=[hall(-26.8,61,17.4,6.2,'east'),hall(-26.8,28.5,10,6.2,'east'),
  hall(1,138,20,7,'west'),hall(1,120,15.8,7,'west')]
export const mill:Mill={name:'Kastelsmøllen',at:local([742,-1616]),period:18.9,start:1.04,post:true}
const base=windward(mill.at)
export const rear=(f:Frame)=>frame(f.point(0,-depth),-f.dx,-f.dz)
export const houses=gates.flatMap(g=>{
  const f=rear(g)
  const d=g===king?7.2:5.7,w=g===king?10.2:7
  return [-1,1].map(s=>{
    const f0=frame(f.point(s*(half+w/2),d/2-.022),f.dx,f.dz)
    return {f:f0,w,d,p:box(f0,0,0,w,d),side:s,gate:g}
  })
})

const piers=gates.flatMap(f=>[-1,1].map(s=>box(f,s*(half+opening)/2,-depth/2,half-opening,depth)))
const pews=[-1,1].flatMap(s=>[-1,1].map(k=>box(church.f,s*7.9,k*3.86,11.9,5.08)))
const nave=[
  box(church.f,0,-8.13,36.8,.54),
  ...[-1,1].flatMap(s=>[box(church.f,s*18.13,0,.54,16.8),box(church.f,s*9.78,8.13,17.24,.54)]),
  ...pews,box(church.f,17,0,2.1,5),box(church.f,-16,0,4.1,2.4)
]

const rnd=random(27183)
export const citadelLimes:Grove[]=[]
function tree(x:number,n:number,size:number){
  const scale=size*(.87+.28*rnd())
  citadelLimes.push({at:court(x,n),scale,height:scale*(.86+.25*rnd())})
}
for(const s of [-1,1]){
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)
    tree(78+10*j+.7*rnd(),s*(28+i*8.7+rnd()),.76)
  for(const x of [-62,-14,12,56])tree(x,s*18,1.08)
}
for(const [x,n] of [[-66,-78],[-86,-70],[-46,-109],[-18,-116],[-68,81],[-55,96],
  [-133,-44],[-131,27],[-93,40],[122,-38],[117,-90],[21,-109],[-33,116]])tree(x,n,1.26)

const chapelFloor=.118
export const kastellet:District={
  sites:[
    {name:'Kastellet',x:927,z:-1606,omit:['Kastellet'],footprints:[
      ...piers,northPost.p,...foundations(stores),...[...ranks,...powder,...depots,...sheds,...houses].map(b=>b.p)
    ]},
    {name:'Sjællands Ravelin',x:southPost.f.x,z:southPost.f.z,omit:[],footprints:[southPost.p]},
    {name:'Kastelskirken',x:church.f.x,z:church.f.z,omit:[],footprints:[...nave,jail.p]},
    {name:'Kommandantgården',x:command.f.x,z:command.f.z,omit:[],footprints:[command.p,...wings.map(b=>b.p)]},
    {name:mill.name,x:base.x,z:base.z,omit:[],footprints:[
      box(base,0,0,.75,6.2),box(base,0,0,6.2,.75),box(base,-.52,-6.85,1.25,7.74),
      box(base,0,-2.73,4.22,.58)
    ]}
  ],
  visits:[
    look('Kastellet · Kongeporten',king.point(-1.06,22.7),king.point(0,0),4.97,
      'Two bridges and a turn past a guardhouse separate the citadel from the city. Inside the gate, turn left to reach the barrack rows named for a star, the artillery and an elephant.'),
    look('Kastelskirken',court(-58,-10.36),court(-113,1),6.64,
      'The yellow church faces the residence of the commandant across the parade. The door is open. At the far wall the garrison worships back to back with the prisoners in the adjoining gaol.'),
    look('Kastellet · Elefantstok',court(-10.31,-88.24),court(-28,-53),3.88,
      'Nine numbers run along Elefantstok on the 1841 plan. The barracks all have the same narrow width. Behind this row stand the storehouses and the garrison bakery.'),
    look(mill.name,[714,-1627],[742,-1616],deck+8.45,
      'In 1840 the mill on Kongens Bastion still turns on one immense post. Its successor, the Dutch mill familiar today, will be built after a fire in 1846.',deck),
    look('Kastellet · Norgesporten',norway.point(.64,18.55),norway.point(0,-2),3.34,
      'This quieter entrance looks north across the water. Christen Købke grew up here, the son of the garrison baker. He painted the bridge and the grassy ramparts from several angles.')
  ],
  passages:[
    drives[5].slice(0,4),
    [king.point(0,6),king.point(0,-43),court(23,-91),court(23,0),court(64,17),
      court(68,78),norway.point(0,-41),norway.point(0,6)],
    [court(89,0),court(-95,0),court(-118.4,0),court(-118.4,12)],
    [court(-55,-5),court(-54,-75),court(-55,-108),court(-53,-147)],
    [court(-53,7),court(-54,78),court(-52,104),court(-32,109),court(-28,149)]
  ],
  level(p,y){
    if(Math.abs(p[0]-church.f.x)<10&&Math.abs(p[1]-church.f.z)<20){
      const u=p[0]-church.f.x,n=p[1]-church.f.z
      if(Math.abs(u*axis.dx+n*axis.dz)<8.4&&Math.abs(n*axis.dx-u*axis.dz)<18.4)return chapelFloor
    }
    return level(p,y)
  },
  limit,blocked
}
