import {along, clamp, dist, frame, random, type Frame, type P} from '../geometry'

// Fit the surviving corners and cylinder to the later, tighter cadastral
// boundary. The nave runs diagonally across the map, towards Springgade.
export const centre:P=[-207.2,-414.22]
const bearing=-51.17*Math.PI/180
export const axis=frame(centre,Math.cos(bearing),Math.sin(bearing))
export const point=axis.point
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]

export const tau=2*Math.PI
export const radius=7.68, drum=7.535, inside=6.1, core=1.95, deck=34.8
export const gateWidth=2.19, gateHigh=2.29
export const cellar=-.054
export const observatory=frame(centre,Math.cos(.052),Math.sin(.052))
export const pavilion={apothem:2.28,halfWidth:1.55,extent:5.09}

// A turn runs clockwise up from the western doorway. Heights in metres.
export const ring=(t:number,r:number)=>point(-Math.cos(t*tau)*r,Math.sin(t*tau)*r)
export const polar=(t:number,y:number,r:number)=>axis.pos(-Math.cos(t*tau)*r,y,Math.sin(t*tau)*r)
export function tangent(t:number,r:number):Frame{
  const c=Math.cos(t*tau), s=Math.sin(t*tau)
  return frame(ring(t,r),s*axis.dx+c*axis.dz,s*axis.dz-c*axis.dx)
}

export const ascent=3.74, threshold=.067, footing=.046
export const landing=30.76
export const stair={start:8.456,end:8.621,inner:4.386,outer:6.065,steps:23,opening:8.521}
export function floor(t:number){
  const turn=clamp(t-footing,0,7.8)
  const head=clamp((t-footing-7.8)/.325,0,1)
  const steps=clamp((t-stair.start)/(stair.end-stair.start),0,1)
  return threshold+ascent*turn+(landing-threshold-7.8*ascent)*head+(deck-landing)*steps
}

export function sector(a:number,b:number,inner:number,outer:number,steps=Math.ceil((b-a)*84)){
  const arc=(r:number)=>Array.from({length:steps+1},(_,i)=>ring(a+(b-a)*i/steps,r))
  return [...arc(outer),...arc(inner).reverse()]
}
export function rect(f:Frame,x0:number,x1:number,n0:number,n1:number):[P,P,P,P]{
  return [f.point(x0,n0),f.point(x1,n0),f.point(x1,n1),f.point(x0,n1)]
}
export function strip(a:P,b:P,w:number){
  return rect(along(a,b),0,Math.hypot(a[0]-b[0],a[1]-b[1]),-w*.5,w*.5)
}
export const path=(...p:P[])=>p.map(a=>point(...a))

export const west=6.37, east=51.72, half=10.36, choir=58.96, hip=5.52
export const span=(east-west)/7, eave=19.51, ridge=30.73
export const bay=(i:number)=>west+span*(i+.5)
export const sacristy={x:bay(6),w:4.66,depth:3.98}
export const yard=path(
  [5.06,-11.45], [1.01,-29.89], [43.45,-26.14], [43.74,-30],
  [59.95,-28.40], [61.38,-37.04], [102.64,-33.8], [102.73,-53.86],
  [136.14,-56.92], [143.94,-34.91], [134.91,-31.79], [137.13,-20.71],
  [139.28,-4.08], [131.92,-3.9], [100.05,-5.51], [99.46,13.23],
  [62.96,12.23], [53.8,11.38],
)
export const gates=[{i:0,a:5.48,b:8.31},{i:8,a:9.11,b:11.35},{i:15,a:12.08,b:14.13}]
export const boundaries=yard.slice(0,-1).flatMap((a,i)=>{
  const b=yard[i+1], gate=gates.find(g=>g.i===i), f=along(a,b)
  return (gate?[[a,f.point(gate.a,0)],[f.point(gate.b,0),b]]:[[a,b]]).map(([v,w])=>({a:v,b:w,i}))
})

// Regensen still had three wings. Its long south range stands on Store
// Kannikestræde. The court is entered through the taller western half.
const sw:P=[-241.6,-355], nw:P=[-271.5,-392.9], ne:P=[-242.5,-413.2], se:P=[-206.4,-396.8]
export const college={
  south:along(se,sw), north:along(nw,ne), east:along(ne,se),
  length:Math.hypot(sw[0]-se[0],sw[1]-se[1]), depth:9.78,
  back:Math.hypot(nw[0]-ne[0],nw[1]-ne[1]), breadth:Math.hypot(ne[0]-se[0],ne[1]-se[1]),
  chapelDepth:8.24, portal:30.46, opening:3.64,
}
export const tree=college.south.point(23.79,-20.3)
export const boundary=[college.north.point(0,-college.depth),[-249.4,-362.7] as P,sw]

// Oblique intersections of the two residential ranges with Købmagergade.
const {east:front,breadth,depth,chapelDepth,north}=college
export const northReturn=front.point(11.36,0), southReturn=front.point(breadth-10.16,0)
export const chapelPlan:[P,P,P,P]=[northReturn,southReturn,front.point(breadth-12.47,-chapelDepth),front.point(6.49,-chapelDepth)]
export const northPlan:[P,P,P,P]=[nw,ne,northReturn,north.point(0,-depth)]

export const churchLimes=path([68.8,5.9],[83.38,-26.91],[109.46,-18.53],[124.79,-42.41])
export const courtLimes=path([24.849,-57.615],[70.37,-60.971],[40.841,-99.369],[49.966,-98.227],[55.2,-109.164],[77.538,-97.741],[74.161,-107.742])
export const limes=[...churchLimes,...courtLimes]
export const memorials=[
  {x:62.68,n:-.31,t:0},{x:68.9,n:2.68,t:1},{x:63.6,n:6.7,t:2},
  {x:30.98,n:-24.04,t:2},{x:14.19,n:-23.64,t:1},{x:38.62,n:-15.69,t:3},
]
// Sterm's 1841 plan shows the fenced walk bending towards Springgade.
// Keep access from it to the church porches and the burial plots.
const entrance=(j:number)=>{
  const {i,a,b}=gates[j]
  return along(yard[i],yard[i+1]).point((a+b)*.5,0)
}
export const northGate=entrance(2)
export const walk=[entrance(0),...path([16.11,-18.427],[41.89,-18.72],[71.443,-18.782],[86.798,-19.281],[93.4,-20.3],[99.72,-22.568],[106.181,-26.854],[114.859,-32.978],[129.337,-41.706]),entrance(1)]
export const rails=walk.slice(1).flatMap((b,i)=>{
  const a=walk[i]
  const f=along(a,b),length=dist(a,b)
  const open=(j:number)=>[1,2,3,7,9].includes(j)
  const x=i===0?1.19:open(i)?1.688:0
  const u=i===walk.length-2?length-1.621:open(i+1)?length-1.688:length
  return [-1,1].map(s=>[f.point(x,1.457*s),f.point(u,1.457*s)] as [P,P])
})
function nearWalk(p:P){
  return walk.some((a,i)=>{
    const d=walk[i+1]
    if(!d)return false
    const f=along(a,d)
    const v=clamp((p[0]-f.x)*f.dx+(p[1]-f.z)*f.dz,0,dist(a,d))
    return dist(p,f.point(v,0))<3.32
  })
}

const rand=random(1829)
export const graves=([
  [8.36,40.31,-24.25,-21.689],[19.71,39.12,-15.71,-13.7],
  [48.06,60.43,-26.482,-21.643],[63.42,97.72,-33.16,-21.014],
  [65.3,96.683,-3.591,10.628],[103.52,133.63,-39.128,-29.381],
  [106.434,131.21,-49.496,-43.27],[102.518,124.91,-14.351,-8.818],
]).flatMap(([x0,x1,n0,n1])=>{
  const beds:{x:number;n:number;w:number;long:number;stone:boolean;tone:number}[]=[]
  for(let n=n0;n<n1;n+=2.38+rand()*.741){
    for(let x=x0;x<x1;x+=3.058+rand()*.933){
      if(rand()<.38||Math.abs(x-85.2)<3.7&&n>-19||Math.abs(x-124.6)<4.87&&n<-30)continue
      const close=memorials.some(t=>Math.hypot(x-t.x,n-t.n)<3.56)
      if(!close&&!nearWalk(point(x,n)))beds.push({x,n,w:.749+rand()*.537,long:1.829+rand()*.554,stone:rand()<.13,tone:rand()})
    }
  }
  return beds
})

export const partition={turn:6.576,width:2.387}
export const clockTurn=7.807
