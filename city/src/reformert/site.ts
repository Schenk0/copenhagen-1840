import {along,dist,frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import type {Grove} from '../rosenborg/walks'

// Street coordinates run SE along Gothersgade. The 1806 plot widens
// towards Aabenraa. The surviving church is closer to parallel with it.
export const plot:P[]=[
  [-266.3,-713.2],[-228.5,-697.9],[-237.49,-677.56],[-238.01,-677.79],
  [-246.8,-657.4],[-291.5,-677.7],[-292.1,-680.1],[-269.1,-712.5]
]
export const street=along(plot[0],plot[1]),pt=street.point
export const route=(...p:P[])=>p.map(q=>pt(...q))
export function local([x,z]:P):P{
  x-=street.x
  z-=street.z
  return [x*street.dx+z*street.dz,x*street.dz-z*street.dx]
}
const angle=Math.atan2(street.dz,street.dx)+Math.PI/90
export const centre=pt(16,-27.76)
export const axis=frame(centre,Math.cos(angle),Math.sin(angle))
export const half=12.75,depth=8.1,eaves=12.5
export const church=rectangle(axis,-half,half,depth,-depth)
export const front=along(church[0],church[1])
export const east=along(church[1],church[2])
export const back=along(church[2],church[3])
export const west=along(church[3],church[0])
export const engine=rectangle(street,33,40,-.12,-6.8)
export const well=pt(36.76,-41.43)

export const crossing=route([18,3],[18,-10],[3,-15],[1,-27],[0,-37],[18,-38],[18,-46.5])
export const portalView=pt(17.642,-3.994),yardView=pt(23.87,-38.485)
export const mainWay=[crossing[0],pt(18,0),portalView,pt(17.1,-10),axis.point(0,10.05)]
export const eastWay=[mainWay[3],...route([22.3,-11.72],[29.33,-15.86],[31.25,-20.56],[30.69,-27.19],
  [30.61,-35.31],[29.84,-38.24],[26.47,-38.7]),yardView,crossing[5]]
export const sideWay=route([-9.7,-20.74],[-6.621,-20],[-2.2,-19.67],[2.22,-19.66])
export const jordanWay=route([.703,-29.97],[-2.61,-29.65],[-5.97,-29.53])

// The path through the French ground turns through the little timber
// division enclosing the German burying ground behind the pulpit.
function railing(a:P,b:P,w=.11){
  const f=along(a,b),length=dist(a,b)
  return {f,length,w,wall:rectangle(f,0,length,-w,w)}
}
function opening(a:P,b:P,at:P,width:number,wicket=false){
  const direction=along(a,b)
  const f=frame(at,direction.dx,direction.dz)
  const r=width/2,post=wicket?.139:.198
  const sides=[-1,1]
  const spans=[railing(a,f.point(-r-post,0)),railing(f.point(r+post,0),b)]
  const posts=sides.map(s=>rectangle(f,s*r,s*(r+post*2),-post,post))
  const leaves=(wicket?[1]:sides).map(s=>{
    const len=wicket?width-.076:r-.049
    const hinge=s*(r+.048)
    const swing=(wicket?20:34)*Math.PI/180
    return railing(f.point(hinge,-post),f.point(hinge+s*len*Math.sin(swing),-post-len*Math.cos(swing)),.073)
  })
  return {f,r,post,spans,posts,leaves,wicket}
}
export const gates=[
  opening(plot[0],pt(33,0),pt(18,0),2.8),
  opening(plot[6],plot[7],pt(-6.621,-20),2.6),
  opening(pt(39.001,-44.407),plot[5],pt(18,-43.531),1.82,true)
]
export const returns=[railing(plot[5],plot[6]),railing(plot[7],plot[0]),railing(pt(39.987,-.021),pt(40.771,-.021))]
export const divisions=[
  railing(church[3],pt(2.902,-36.148),.072),railing(pt(2.832,-38.536),pt(2.671,-42.898),.072),
  railing(church[2],pt(28.402,-37.628),.072),railing(pt(28.318,-39.944),pt(28.177,-43.956),.072),
]
// Close the precinct against the sides of the two standing yard ranges.
// Leave the doors to both of them and the coach passage at 139 free.
export const gardenWalls=[
  railing(pt(39.81,-6.8),pt(39.81,-15.283),.143),
  railing(pt(39.018,-21.389),pt(39.018,-22.949),.136),
  railing(pt(38.876,-32.191),pt(38.857,-44.406),.138),
]
export const buildings=[
  church,engine,rectangle(axis,-3.22,3.22,depth,depth+.455),
  rectangle(axis,-1.63,1.63,depth+.44,depth+1.106),
  ...[-1,1].map(s=>rectangle(axis,s*half,s*(half+.481),-.913,.913)),
  ...gates.flatMap(g=>[...g.posts,...g.leaves.map(l=>l.wall),...g.spans.map(l=>l.wall)]),
  ...[...returns,...divisions,...gardenWalls].map(v=>v.wall),
  rectangle(street,36.025,37.495,-42.165,-40.695)
]

// Keep the long sightline from the barracks through the middle gate.
// One of the trees southeast of that gate was already a local landmark.
export const reformertTrees:Grove[]=[
  [1.01,-1.94,.85,1.05],[8.02,-1.66,1.36,1.62],[22.87,-1.71,1.024,1.432],[30.46,-1.43,.68,.921],
  [-2.46,-8.2,.92,1.15],[-4.25,-15.09,.98,1.23],[-6.42,-25.15,.84,1.07],
  [-8.71,-34.61,1.034,1.257],[-8.23,-40.88,.881,1.01],[-1.88,-41.34,.759,.92],
  [8.44,-41.985,.791,1.076],[23.97,-42.59,.964,1.209],[33.67,-42.53,.81,.97],
  [33.21,-10.04,.868,1.164],
].map(([x,n,scale,height])=>({at:pt(x,n),scale,height}))
