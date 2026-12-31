import type {District} from '../district'
import {foundations,type Plan,type Wing} from '../courts'
import {clamp,frame,type Frame,type P} from '../geometry'
import {deck} from '../defence/topography'
import {look,position} from '../gates/site'
import {turn} from '../faelled/site'
import {back,eastGate,front,gates,walk,westGate,type Gate} from './approaches'

export function plot(f:Frame,x:number,n:number,w:number,d:number):Plan{
  return [f.point(x-w/2,n+d/2),f.point(x+w/2,n+d/2),f.point(x+w/2,n-d/2),f.point(x-w/2,n-d/2)]
}
function lodging(g:Gate,x:number,n:number,w:number,d:number,yaw:number){
  const at=g.f.point(x,n),a=yaw+Math.atan2(g.f.dz,g.f.dx)
  const f=frame(at,Math.cos(a),Math.sin(a))
  return {at,f,w,d,p:plot(f,0,0,w,d)}
}
export type Lodge=ReturnType<typeof lodging>
export const weigh=lodging(westGate,-42.84,-78.3,11.63,8.05,2.966)
export const weighingBay:Wing={p:weigh.p,gate:[weigh.w/2,weigh.w/2,4.14]}
export const westGuard=lodging(westGate,12.58,-84.7,13.61,8.17,-2.974)
export const eastGuard=lodging(eastGate,-12.66,-45.14,14.18,8.34,3.073)
export const eastExcise=lodging(eastGate,12.88,-49.15,15.11,8.12,-3.106)
export const westOut=lodging(westGate,-18.48,129.8,13.97,7.77,1.906)
export const eastOut=lodging(eastGate,-12.45,102.91,12.68,6.97,1.612)

const upperWidth=3.41
const gap=.49
export const walls=(g:Gate)=>[-1,1].map(s=>plot(g.f,s*(g.half+g.opening)/2,
  (g.front+g.back)/2,g.half-g.opening,g.front-g.back))
export const passage=(g:Gate)=>[g.f.point(0,g.back-8),g.f.point(0,0),g.f.point(0,g.f.length+5)]

// Two floors occupy the same position in plan. The people on the walk
// can look down the bridge from the parapet without dropping into a cart.
function gateAt([u,v]:P){
  if(u< -814||u> -746&&u<456||u>504||v>98||v< -1599)return
  for(const g of gates){
    if(Math.abs(g.f.x-u)>57||Math.abs(g.f.z-v)>58)continue
    const [x,n]=position(g.f,[u,v])
    if(Math.abs(x)<g.half+gap&&n>g.back-.21&&n<g.front+.22)return {g,x,n}
  }
}
function limit(p:P,y:number,pad:number){
  if(y<3)return
  const nearby=gateAt(p)
  if(!nearby)return
  const {g,x,n}=nearby
  if(Math.abs(x)>g.half+pad+.01)return
  if(Math.abs(n-g.cross)>upperWidth-pad&&Math.abs(x)>g.half)
    return g.f.point(Math.sign(x)*(g.half+pad),n)
  const width=Math.abs(n-g.cross)>upperWidth-pad?g.half-pad-.16:g.half+pad
  return g.f.point(clamp(x,-width,width),clamp(n,g.back+.67+pad,g.front-.68-pad))
}
function level(p:P,y=0){
  if(y<3)return
  const a=gateAt(p)
  if(a&&Math.abs(a.x)<=a.g.half+.003)return deck
}
function blocked(p:P,y:number){
  const gate=gateAt(p)
  if(!gate)return
  const {g,x,n}=gate
  if(Math.abs(x)>g.half+.063)return
  if(y>=deck)return (n>g.front-.72||n<g.back+.72)&&y<deck+2.6
  const width=Math.abs(x)/(g.opening-.133)
  return width>=1||y>g.spring-.12+g.rise*Math.sqrt(1-width*width)
}

const w=westGate.f,e=eastGate.f
// The long side of the square runs towards Lavendelstræde. Leave
// the house fronts clear and a broad turn at the foot of the ramp.
export const hayMarket=turn(w,0,0,Math.PI)
const load=(x:number,n:number,angle:number,high:number,coat?:number)=>
  ({f:turn(hayMarket,x,n,angle),high,coat})
export const hayWagons=[
  load(77.94,77.42,.28,3.24,1),load(79.34,90.88,1.25,2.38),load(73.34,89.48,1.53,3.07),
  load(66.87,92.03,1.937,2.77,3),load(66.92,71.35,.67,2.84),load(72.93,68.12,.74,2.51),
  load(59.19,60.1,1.32,3.16,2),load(64.52,57.53,.81,2.39),load(84.17,65.89,2.44,2.34),
  load(97.32,82.64,2.94,3.08,0),load(97.89,95.74,1.22,2.58),load(91.48,97.86,1.41,3.19,4),
  load(81.11,102.13,3.31,0),load(106.82,94.82,.81,1.94),load(116.21,100.51,.91,3.21,1),
  load(129.71,109.5,3.515,2.76),load(134.82,114.64,.72,0)
]
// From the wagon bed to the horse in farm.ts, then to the nostrils
// in the draught rig. Sound sources follow the staged teams.
export const hayMuzzles:P[]=hayWagons.flatMap(({f,coat})=>coat===undefined?[]:[f.point(3.123+1.328,0)])
export const hayAisle:P=[-686,121]
export const porte:District={
  sites:[
    {name:'Vesterport',x:w.x,z:w.z,omit:[],footprints:[...walls(westGate),westGuard.p,westOut.p]},
    {name:'Vesterports Vejerbod',x:weigh.f.x,z:weigh.f.z,omit:[],footprints:foundations(weighingBay)},
    {name:'Østerport',x:e.x,z:e.z,omit:[],footprints:[...walls(eastGate),eastGuard.p,eastExcise.p,eastOut.p]}
  ],
  visits:[
    look('Vesterport',w.point(-3.48,6.81),front(westGate).point(0,0),4.23,
      'The pillars on either side of the arch are carved like cannon barrels. The royal arms face the country. Walk through to the hay market and turn round to see the plain city face.'),
    look('Halmtorvet',w.point(-19.41,-92.44),back(westGate).point(-2,0),3.62,
      'Horses and carts piled high with straw gather just inside the city. The low house to the right of the gate is for the watch. Follow the bank on the other side towards the weigh house.'),
    look('Halmtorvet · Halmlæssene',hayAisle,weigh.at,2.53,
      'Follow the loads towards the little yellow weigh house. In June 1824 a reader complained to Politivennen about the dirty straw left along the rampart. See if you can find the sweeper.'),
    look('Vesterport · Kirsebærgangen',w.point(-32.8,9.97),w.point(-4.11,-15.27),4.71,
      'Look past the gate to the windmill on Schacks Bastion. Elias Meyer drew this quieter walk beside the ditch, with children below the steep grass and onlookers high above the road.'),
    look('Østerport',e.point(-6.54,-75.87),back(eastGate).point(-.51,0),3.45,
      'Two low houses press against the gate. The watch and men collecting duties shared this threshold with carters and families heading out towards the lakes.'),
    look('Østerport · Ravelinen',e.point(2.84,20.23),front(eastGate).point(0,.1),3.63,
      'The date above the outer arch marks the opening of the new east gate in 1708. Continue out across the wooden bridge to the guard on the island.'),
    look('Østerport · Voldgangen',e.point(-10.25,-21.89),e.point(5.3,-7.2),deck+1.93,
      'Cross above the road on the crown of the rampart. West along the avenue, the millers share the breeze with families walking above the roofs of Nyboder.',deck)
  ],
  passages:[
    ...gates.map(passage),walk(weigh.f,[0,8],[0,-8]),
    walk(w,[-66,-76],[-51,-67],[-23,-62],[1,-63],[2,-74],[2,-94],[43,-97]),
    [hayMarket.point(50.5,79.48),hayAisle,...walk(hayMarket,[97,89],[106.48,100.96],[110,109.64],[114.4,127.6],[111.4,141])],
    walk(e,[-62,-67],[-33,-69],[-9,-70],[22,-59],[39,-70]),
    walk(w,[-2,-7.77],[-8,-7.77],[-21,1],[-36,11],[-49,21]),
    walk(w,[0,97],[2,118],[1,147],[7,175]),
    walk(e,[0,79],[1,102],[0,119],[0,160])
  ],
  limit,level,blocked
}
