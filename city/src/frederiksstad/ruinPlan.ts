import {type P,along,clamp} from '../geometry'
import {position} from '../gates/site'
import {axis,house,pt,rectangle,signs} from './site'

export const centre=249.912,deck=1.264,reach=30.96,side=13.043
export const steps=8,going=.373
export const here=(x:number,n:number)=>pt(x,centre+n)
export const centrePoint=here(0,0)
const mark=(a:number,r:number)=>here(Math.sin(a)*r,-Math.cos(a)*r)
const ray=(a:number,r:number)=>along(mark(a,r),here(Math.sin(a)*r-Math.cos(a),-Math.cos(a)*r-Math.sin(a)))

// The drawing of 1769 gives a Greek cross with a pair of projective
// portals and only the bases of the two lateral towers executed.
export const inner=14.938,radius=21.588
export const arcades=Array.from({length:12},(_,i)=>{
  const a=i*Math.PI/6,thickness=3.046
  const p=ray(a,inner),q=ray(a,inner+thickness)
  const l=inner*Math.tan(Math.PI/12),r=(inner+thickness)*Math.tan(Math.PI/12)
  const opening=i%3?1.896:2.173
  const ends=signs.map(s=>[p.point(s*l,0),p.point(s*opening,0),q.point(s*opening,0),q.point(s*r,0)])
  const height=[18.91,18.424,17.758,15.355,14.18,13.306,12.953,12.431,13.91,15.806,17.252,18.16][i]
  return {p,q,l,r,opening,thickness,i,height,ends}
})

const sweep=Math.acos(side/radius)
export const outer=signs.flatMap(s=>Array.from({length:9},(_,i)=>{
  const angle=(s*Math.PI/2)+(i-4)*s*sweep*2/9
  const a=mark(angle-sweep/9,radius),b=mark(angle+sweep/9,radius)
  const f=along(b,a),w=radius*Math.sin(sweep/9)
  const face=along(f.point(w,0),f.point(w+1,0))
  const height=[18.472,18.249,16.932,16.731,16.158,14.472,13.732,13.431,12.785][i]+(s-.5)*.216
  const entry=i===4
  const footprints=(entry?signs:[1]).map(dir=>rectangle(face,entry?dir*(w+1.434)/2:0,
    -.745,entry?w-1.434:2*w,1.49))
  return {face,height,w,entry,i,s,footprints}
}))
export const entrances=signs.map(s=>{
  const f=ray(s<0?0:Math.PI,25.837)
  const columns=[-12.516,-8.367,-2.754,2.754,8.367,12.516]
  const walls=signs.flatMap(d=>[
    rectangle(f,d*(side+2.202)/2,-1.682,side-2.202,3.376),
    rectangle(f,d*(side-.946),-4.323,1.892,8.647),
    rectangle(f,d*7.965,-6.109,6.456,4.889)
  ])
  return {f,s,columns,walls}
})

// The plinths at the turns project beyond both the circular platform
// and the flat sides. Share their actual bearing with the collision plan.
export const supports=[
  ...entrances.flatMap(({f})=>signs.flatMap(s=>[
    {f,x:s*(side+.229),n:-6.851,w:2.397,d:2.397},
    {f,x:s*(side+.229),n:-.483,w:2.397,d:3.917},
    {f,x:s*12.516,n:4.101,w:2.397,d:2.397}
  ])),
  ...outer.filter(e=>e.entry).flatMap(({face:f})=>signs.map(s=>
    ({f,x:s*2.965,n:.398,w:2.397,d:2.397})))
]

export const frontWall=[[-57.332,-3.39],[3.39,46.419]]
export const yardWalls=[
  ...frontWall.map(([x,u])=>[pt(x,190.579),pt(u,190.579)]),
  [pt(-57.342,190.579),pt(-58.816,219.988)],
  [pt(-55.469,270.062),pt(-26.832,270.062)],
  [pt(-26.832,270.062),pt(-26.832,275.019)],
  [pt(-26.832,279.19),pt(-26.832,300.859)],
  [pt(-26.832,300.859),pt(1.094,300.859)],
  [pt(45.804,197.67),pt(45.804,223.136)],
  [pt(45.804,223.136),pt(76.226,223.136)],
  [pt(76.211,223.136),pt(76.244,279.371)],
  [pt(46.549,298.732),pt(46.549,276.214)],
  [pt(46.549,276.214),pt(75.594,276.214)],
]
export const sheds=[
  house(74.995,190.336,46.443,190.336,7.326),
  house(-53.299,244.644,-52.122,219.911,6.24),
  house(-54.473,270.15,-53.299,244.644,6.368),
  house(-32.71,289.986,-54.343,289.986,6.334),
  house(7.437,318.367,21.853,318.367,9.362),
  house(21.853,318.367,46.551,318.367,10.463),
  house(46.551,318.367,75.662,318.191,11.632),
  house(72.239,298.69,46.544,298.69,8.879),
]
export const rubble=[
  [-14.443,213.69,4.634,.97],[-11.384,211.388,2.768,1.134],[19.58,225.612,4.232,1.644],
  [38.794,242.563,2.925,1.714],[-40.892,261.423,4.898,1.573],[-9.418,285.684,3.9,.844],
  [9.08,282.837,2.147,1.238],[9.416,244.114,3.069,1.12],[-8.964,256.716,3.817,1.629],
]
export const ruins=[
  ...entrances.flatMap(({f,s,columns,walls})=>[
    ...walls,...columns.map(x=>rectangle(f,x,4.101,2.439,2.439)),
    ...signs.map(d=>rectangle(axis,d*side,centre+s*(reach-3.04),.131,6.235))]),
  ...supports.map(({f,x,n,w,d})=>rectangle(f,x,n,w,d)),
  ...arcades.flatMap(a=>a.ends),...outer.flatMap(a=>a.footprints),...yardWalls,
  ...signs.flatMap(s=>signs.map(d=>rectangle(axis,s*31.324,centre+d*5.726,11.955,1.997))),
  ...rubble.map(([x,n,w,d])=>rectangle(axis,x,n,w,d))
]

export function level(p:P){
  if(Math.abs(p[0]-centrePoint[0])>42||Math.abs(p[1]-centrePoint[1])>42)return
  const [u,v]=position(axis,p),x=Math.abs(u),n=Math.abs(v-centre)
  if(Math.hypot(x,n)<radius)return deck
  const stair=x<side+.03?n-reach:n<2.002?x-radius:Infinity
  if(stair<steps*going)return deck*clamp(1-stair/(steps*going),0,1)
}
