import type {District, Visit} from '../district'
import {along, dist, type P} from '../geometry'
import {blocked,level,limit} from './climb'
import {
  axis, bay, boundaries, boundary, cellar, centre, choir, college, core, deck, east, floor, gateWidth,
  gates, half, hip, inside, local, path, point, radius, rect, ring, sacristy,
  sector, span, strip, tau, tree, west, yard,graves,memorials,limes,northPlan,chapelPlan,southReturn,
} from './site'

function visit(name:string, pos:P, look:P, high:number, detail:string, height?:number):Visit{
  return {name,pos,angle:Math.atan2(look[0]-pos[0],pos[1]-look[1]),
    pitch:Math.atan2(1.62+(height??0)-high,dist(pos,look)),detail,height}
}

const door=gateWidth*.5
const opening=Math.asin(door/radius)/tau
const tower=[
  sector(opening,1-opening,inside,radius,80),
  Array.from({length:36},(_,i)=>ring(i/36,core)),
  sector(cellar-.003,cellar+.003,core,inside,1),
  ...[-1,1].map(s=>rect(axis,-8.19,-7.46,s*door,s*2.35)),
]
const church=[
  path([west,-half],[east,-half],[choir,-hip],[choir,hip],[east,half],[west,half]),
  ...[-1,1].flatMap(s=>[
    ...Array.from({length:8},(_,i)=>rect(axis,west+span*i-.606,west+span*i+.606,s*half,s*(half+1.27))),
    ...[1,5].map(i=>rect(axis,bay(i)-1.96,bay(i)+1.96,half*s,(half+.82)*s)),
    rect(axis,west-1.28,west,s*(half-.61),s*(half+.61)),
    rect(axis,choir-.39,choir+1.14,s*(hip-.49),s*(hip+.86)),
  ]),
  rect(axis,sacristy.x-sacristy.w*.5,sacristy.x+sacristy.w*.5,-half,-half-sacristy.depth),
]
const {south,length,depth,portal,opening:w}=college
const dormitory=[
  [south.point(0,0),south.point(portal-w*.5,0),south.point(portal-w*.5,-depth),southReturn],rect(south,portal+w*.5,length,-depth,0),
  northPlan,chapelPlan,
  ...boundary.slice(1).map((b,i)=>strip(boundary[i],b,.35)),
  rect(south,21.955,25.625,-22.135,-18.465),
]
const graveyard=boundaries.map(({a,b,i})=>strip(a,b,i===0?.178:.388))
graveyard.push(
  ...graves.filter(g=>g.stone).map(({x,n,w,long})=>rect(axis,x-long/2-.117,x-long/2+.189,n-w*.487,n+w*.487)),
  ...memorials.map(({x,n})=>rect(axis,x-.481,x+.481,n-.604,n+.604)),
  ...limes.map(p=>{const [x,n]=local(p);return rect(axis,x-.294,x+.294,n-.294,n+.294)})
)
const ways=gates.map(({i,a,b})=>along(yard[i],yard[i+1]).point((a+b)*.5,0))
const [fence,spring,landemaerket]=ways
const deckView=ring(.559,6.968)
const court=south.point(portal,-17.29)

export const trinity:District={
  sites:[
    {name:'Rundetaarn',x:centre[0],z:centre[1],omit:['Rosenborg:1'],footprints:tower},
    {name:'Trinitatis Kirke',x:point(31,0)[0],z:point(31,0)[1],omit:[],footprints:church},
    {name:'Trinitatis Kirkegaard',x:point(81,-13)[0],z:point(81,-13)[1],omit:[],footprints:graveyard},
    {name:'Regensen',x:tree[0],z:tree[1],omit:['Klædeboe:49'],footprints:dormitory},
  ],
  visits:[
    visit('Rundetaarn',point(-2.95,-42.35),point(.336,.721),20.03,
      'Follow Købmagergade to the crowned gate. Turn left inside to climb. In 1840 the upper tower admitted visitors on Wednesdays and Saturdays from noon until one. Its gate stands open early here.'),
    visit('Trinitatis Kirke',point(-14.08,24.45),point(17.92,11.44),12.94,
      'Shopkeepers once traded against this side of the church. The stalls came down in 1817 and Peder Malling gave the north wall two Gothic entrances for the Reformation jubilee.'),
    visit('Sneglegangen',ring(4.54,3.456),ring(4.666,5.51),floor(4.54)+1.796,
      'The university library occupied the long room above the church. Look for its doors on the curve below. When the collection of antiquities moved to Christiansborg in 1832, the old stones stayed in the window recesses.',floor(4.54)),
    visit('Rundetaarn · Observatoriet',deckView,ring(.542,90),24.38,
      'The university still observed the stars from here. The low wings stood on a north–south line for timing their passage over the meridian. The stair position and headroom are reconstructed.',deck),
    visit('Regensen',[-244.742,-375.437],[-222.094,-404.796],15.69,
      'Students lodged in pairs in the three wings of this royal college. A lime tree shaded the court. The large upper windows opposite the tree belonged to the old chapel.'),
  ],
  passages:[
    path([-13.15,0],[-8.23,0],[-4.08,0],[-3.72,2],[-2.15,3.54]),
    path([-14,12],[-9.8,14],[.04,14.23],[18,13.89],[36,13.51],[52,13.44],[61,12.95]),
    [south.point(portal,3.4),south.point(portal,0),south.point(portal,-depth),court],
    [point(-3,-16.77),fence,point(12,-18.68),point(39,-18.62),point(62,-15),point(80,-10),landemaerket],
    [point(80,-10),point(96,-19.7),point(128,-20.9),point(132.9,-28),point(133,-40),spring],
  ],
  level,limit,blocked,
}
