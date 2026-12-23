import type {District,Flight,Site} from '../district'
import {along,clamp,dist,type P} from '../geometry'
import {arches,axis,bars,box,columns,corner,doorway,enclosure,face,hall,local,magistrate,prisonFront,pt,route,
  shaftZ,sideDoor,span,stage,step,top,visit,yard} from './site'
import {caritas,wellX,wellN} from './well'
import {northernSites,northernWays} from './northPlan'
import {innSites,innWalks,innName} from './innPlan'

function stairs(p:P){
  const [x,n]=local(p),d=Math.abs(x)
  if(d>stage.width+stage.run+1||n<doorway-.14||n>stage.edge+stage.run+1)return
  const down={dx:axis.dz,dz:-axis.dx}
  if(n<step.edge+step.run+.931&&d<step.width){
    return {...down,station:n-step.edge,top,run:step.run,drop:step.rise,count:step.count,first:0}
  }
  const b=n-stage.edge,v=d-stage.width
  const dir=v>b?{dx:axis.dx*Math.sign(x),dz:axis.dz*Math.sign(x)}:down
  return {...dir,station:Math.max(v,b),top:stage.rise,run:stage.run,drop:stage.rise,count:stage.count,first:0}
}
function flight(p:P):Flight|undefined{
  const a=stairs(p)
  if(a&&a.station>-.864&&a.station<a.run+.856)return a
}
function level(p:P){
  const a=stairs(p)
  if(a)return a.top-a.drop*clamp(a.station/a.run,0,1)
  const [x,n]=local(p)
  if(n>=hall.end-.113&&n<=doorway&&Math.abs(x)<=hall.half)return top
}
function blocked(p:P,y:number){
  if(y<2.204)return
  const [x,n]=local(p)
  // Pull the shoulder camera in before an open leaf covers the picture.
  if(n<=doorway+.139&&n>hall.front-.644&&Math.abs(x)<hall.entry+.283){
    if(y>5.071||Math.abs(x)>hall.entry-.475)return true
  }
  if(y<3)return
  if(n<hall.front&&n>hall.end&&Math.abs(x)<hall.half){
    if(y>(n<hall.far||n>hall.near?hall.arch:hall.ceiling)-.174)return true
  }
  for(const a of arches){
    const u=Math.abs(x-a.x)
    if(u<=a.r&&Math.abs(n-a.n)<a.depth*.5+.132&&y+.148>a.spring+Math.sqrt(a.r*a.r-u*u))return true
  }
}
function wall(points:P[]){
  return points.slice(1).map((b,i)=>{
    const a=points[i],f=along(pt(...a),pt(...b)),l=dist(a,b)
    return [f.point(-.064,-.208),f.point(l+.064,-.208),f.point(l+.064,.208),f.point(-.064,.208)]
  })
}
const walls=[
  box(-span,-step.width,face,-25.531),box(step.width,span,face,-25.531),
  box(-step.width,step.width,hall.end,-25.531),
  ...[-1,1].flatMap(s=>[
    box(s*hall.entry,s*hall.half,doorway,hall.front),
    box(s*hall.entry,s*1.086,hall.front,hall.front-.416),
    ...[hall.near,hall.far].map(z=>box(s*hall.post-.374,s*hall.post+.374,z-.374,z+.374)),
    ...hall.bay.map(z=>box(s*(hall.half-.542),s*hall.half,z-1.383,z+1.383)),
    box(s*1.152,s*3.194,hall.end,hall.end+.493),
  ]),
  route([-span,-25.33],[span,-25.33],...corner,magistrate[1],[-23.19,-56.41],[-28.401,-46.955]),
  box(-span,-35.189,-36.265,-51.064),
  ...wall(yard),
  ...columns.map(x=>box(x-.977,x+.977,shaftZ-.977,shaftZ+.977)),
  ...bars.map(x=>box(x-.068,x+.068,step.edge,step.edge+step.run)),
  ...[-1,1].flatMap(s=>[
    ...[14.373,25.516].map(x=>box(s*x-.203,s*x+.203,1.916,2.344)),
    box(s*(sideDoor-2.369),s*(sideDoor+2.369),face-.048,face+.571),
    box(s*step.width,s*11.064,face-.038,face+.407),
  ]),
  ...arches.flatMap(({x,n,half,depth,r})=>[-1,1].map(s=>box(x+s*half,x+s*r,n-depth*.5,n+depth*.5))),
]
const prison=[
  route([prisonFront,1.478],[53.647,1.478],[53.647,-39.435],[42.702,-44.486],[prisonFront,-44.509]),box(38.456,56.137,-4.673,1.478),
  box(38.703,42.71,-44.511,-38.298),box(39.813,40.547,-23.697,-19.077),
  box(39.091,40.518,-22.865,-20.202),box(53.24,64.664,-27.823,-16.198),
  ...wall(enclosure),
]
const centre=pt(0,-12.518),cell=pt(46.549,-20.88)
const name='Raad- og Domhuset'
const sites:Site[]=[
  caritas,
  ...northernSites,
  ...innSites,
  {name,x:centre[0],z:centre[1],omit:['Vester:1'],footprints:walls},
  {name:'Civilt Arresthuus',x:cell[0],z:cell[1],omit:['Vester:114'],footprints:prison},
]
export const nytorv:District={
  sites,
  visits:[
    visit(name,[-21.588,35.142],[.639,1.374],-.217,
      'The city council and the courts share C. F. Hansen’s building. Walk up the stairs between the Ionic columns into the public vestibule. The empty niches were meant for statues of Solon and Lycurgus.'),
    visit('Hovedvestibulen',[-.471,-14.873],[-1.082,-22.81],-.15,
      'Daylight enters this hall through six windows on the inner courts. Behind the doors lay the municipal offices, the police chambers and the courts of justice.'),
    visit('Slutterigade',[29.921,-48.613],[40.451,-31.234],-.089,
      'The bridges take prisoners between the jail and the courts above the street. Martinus Rørbye painted the view from this arch in 1831.'),
    visit('Caritasbrønden',[-86.792,12.549],[wellX,wellN],-.075,
      'Water from Emdrup feeds ten dragon mouths. Iron railings and a second ring of stone posts with hanging chains keep the bustle of the market away from the pool.'),
    visit('Fjerkræmarkedet',[-102.165,27.875],[-100.523,25.395],.148,
      'Wednesday is market day. The women beside the fountain sell poultry and eggs. The wooden pumps around the square serve people arriving with their buckets.'),
    visit('Assessor Bachmanns Gaard',[-112.181,-20.873],[-137.327,-28.892],-.228,
      'The jurist Anders Sandøe Ørsted lives one floor above the street. Follow the left arch to a service court where another storey has just been added to the rear house.'),
    visit('Schoulunds Isenkramhandel',[-134.011,18.145],[-139.558,10.513],-.153,
      'A gilded key marks the ironmonger’s shop. The 1840 directory lists the widow Schoulund here. Follow the row of merchants towards the tea dealer and the tailor.'),
    visit(innName,[-151.311,-50.157],[-166.119,-48.818],-.119,
      'Adolphsen’s inn occupies the courtyard behind the merchant’s house. The passage through the rear wing leads to the stables. The second yard disappeared in the 1930s.'),
    visit('Gammel Torv',[-125.233,20.672],[-24.3,25.709],-.089,
      'Carl Balsgaard pictured this view towards the courthouse in 1839. Before the fire of 1795 the old town hall stood across the gap between the markets.'),
  ],
  passages:[
    ...northernWays,
    ...innWalks,
    route([-125.233,20.672],[-113.737,25.736],[-106.385,28.655],[-102.165,27.875],[-96.377,28.578],
      [-89.543,26.198],[-86.792,12.549]),
    route([-91.7,13.43],[-93,20.56],[-100.85,23],[-107.95,21.21],[-109.97,13.93],
      [-107.86,6.53],[-100.85,4.91],[-93.712,6.158],[-91.7,13.43]),
    route([0,24],[0,2.51],[0,-4.229],[0,-9.173],[0,-15.217],[0,-23.178]),
    route([-3.818,-8.367],[-3.896,-14.399],[-3.987,-18.111],[-3.663,-22.944],[.043,-23.364],
      [3.927,-23.048],[3.926,-14.527],[3.808,-8.431]),
    route([-34.123,19.617],[-33.487,1.312],[-33.562,-20.667],[-30.337,-32.475]),
    route([34.122,-51.391],[33.645,-40.145],[34.227,-27.349],[33.478,-1.153],[32.232,9.332]),
    route([33.661,-51.419],[31.818,-53.367],[25.476,-57.818],[-2.778,-70.302],[-20.37,-77.845]),
    route([-20.36,8.937],[-9.874,9.216],[9.463,9.013],[22.347,8.21],[33.172,4.25]),
  ],
  level,flight,blocked,
}
