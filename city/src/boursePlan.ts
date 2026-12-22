import {clamp,frame,type P} from './geometry'

// Fit the 126 x 19 m building to Sommerfeldt's 1839 canal survey. The ramp
// flares and two parapets follow the reconstructed 1829 floor plan. These
// heights and the curvature of the steps are estimates from the views.
export const bourse:P=[343.5,210.5]
const rotation=19.2*Math.PI/180
export const exchangeAxis=frame(bourse,Math.cos(rotation),Math.sin(rotation))
const {dx,dz,point}=exchangeAxis
export const westEnd=frame(point(-63,0),dz,-dx)
export const eastEnd=frame(point(63,0),-dz,dx)
export const porticoHeight=4.779
export const rampLength=25.867
export const rampSegments=[0,5.984,6.21,...Array.from({length:25},(_,i)=>6.231+(rampLength-6.231)*i/24)]
export const rampRise=.805

export function parapet(d:number){
  if(d<6.21)return 2.935
  const t=(d-6.21)/(rampLength-6.21)
  return 2.416+8.974*t**1.461
}

export function approachHeight(d:number){
  return (porticoHeight-rampRise)*clamp((rampLength-d)/(rampLength-8.091),0,1)
}

export function stepAt(x:number){
  return 6.228+.384*(1-(x/2.411)**2)
}

export function rampLevel([x,z]:P){
  const u=(x-westEnd.x)*dz-(z-westEnd.z)*dx
  const d=-(x-westEnd.x)*dx-(z-westEnd.z)*dz
  if(d<0||d>rampLength||Math.abs(u)>parapet(d)+.21)return
  return approachHeight(d)+rampRise*clamp((stepAt(u)+1.426-d)/1.426,0,1)
}

export const rampPath=[rampLength+1,7.912,5.271,2.38].map(d=>westEnd.point(0,d))
// Contemporary views place the stems on the sloping bank. Count and
// spacing here are estimates, keeping the route up the middle open.
export const bourseTrees=[-1,1].flatMap(s=>[10.774,14.942,19.324,23.82].map(d=>{
  const u=s*(parapet(d)-1.046)
  return {point:westEnd.point(u,d),u,d}
}))

// The two sets of descriptions in Werner (pp. 63 and 95–97) agree
// with the 39 window axes on the surviving plan. Walls fall on a pier.
export const bay=3.128
export const hallStart=-18.5*bay
export const auctionStart=-11.5*bay, auctionEnd=-4.5*bay
export const stage=-8*bay, auctionSpring=-2.85
export const bureau=12.5*bay
export const passage=2.478
export const insideWall=8.858
export const northDoor=5.682, southDoor=-4.909
export const postLines=[-56.778,-51.819,-46.86,-41.901]
export const hallSpan=2.568
export const stair={start:51.149, tread:.301, steps:14, gap:1.858, base:.067, half:1.334}
export const landingStart=stair.start+stair.tread*stair.steps
export const secondFlight=landingStart+stair.gap
export const landingEnd=secondFlight+stair.tread*stair.steps
export const halfRise=(porticoHeight-stair.base)/2
export const saleSteps={start:4.108,end:8.044,count:5,rise:.822,stairs:1.689,half:1.533}

export function aisleHeight(u:number) {
  const fall=(s:number)=>clamp((u-s)/(stair.tread*stair.steps),0,1)
  return porticoHeight-halfRise*(fall(stair.start)+fall(secondFlight))
}

export function roomCoords([x,z]:P):P {
  return [(x-bourse[0])*dx+(z-bourse[1])*dz,(x-bourse[0])*dz-(z-bourse[1])*dx]
}
export function auctionFloor(u:number,n:number){
  const x=(u-stage)/10.757
  return Math.abs(x)<1 && n<auctionSpring+8.887*Math.sqrt(1-x*x)
}

export function hallLevel(p:P){
  const [u,n]=roomCoords(p)
  if(Math.abs(u)>63||Math.abs(n)>9.5)return
  if (u>stair.start && Math.abs(n)<stair.half+.247)return aisleHeight(u)
  if(n>auctionSpring && auctionFloor(u,n)){
    const d=Math.hypot(u-stage,n-auctionSpring)
    const drop=Math.abs(u-stage)<saleSteps.half?(n-auctionSpring)/saleSteps.stairs:1
    return porticoHeight-saleSteps.rise*clamp((saleSteps.end-d)/(saleSteps.end-saleSteps.start),0,clamp(drop,0,1))
  }
  return porticoHeight
}

export const arcadeWall=Array.from({length:41},(_,i):P=>{
  const a=i/40*Math.PI
  return [stage-10.757*Math.cos(a),auctionSpring+8.887*Math.sin(a)]
})
const northPass:P[]=[[10.799,4.032],[6.845,5.104],[2.886,5.979],[0,6.293]]
export const aisleWall:P[]=[
  ...northPass.map(([x,n]):P=>[stage-x,n]),
  ...northPass.slice(0,-1).reverse().map(([x,n]):P=>[stage+x,n])
]
export const auctionColumns=Array.from({length:19},(_,i):P=>{
  const a=(i+.825)/19.65*Math.PI
  return [stage-8.339*Math.cos(a),auctionSpring+8.339*Math.sin(a)]
})

export function bounds(u:number,v:number,a:number,b:number){
  return [point(u,a),point(u,b),point(v,b),point(v,a)]
}
function walls(){
  const shell:P[][]=[]
  for(const s of [-1,1]){
    shell.push(
      bounds(-63,63,insideWall*s,9.5*s),
      bounds(-63,hallStart,2.489*s,insideWall*s),
      bounds(bureau,63,passage*s,insideWall*s),
      bounds(-63,-61.881,.892*s,2.489*s),
      bounds(61.881,63,.892*s,passage*s),
      bounds(stair.start+.181,61.932,stair.half*s,passage*s)
    )
    shell.push(
      bounds(stage+s*saleSteps.half,stage+s*10.79,auctionSpring-.033,auctionSpring+.064),
      bounds(stage+s*(saleSteps.half-.029),stage+s*(saleSteps.half+.033),auctionSpring,auctionSpring+saleSteps.stairs)
    )
    for(const x of postLines)shell.push(bounds(x-.239,x+.239,s*hallSpan-.239,s*hallSpan+.239))
  }
  for(const u of [auctionStart,auctionEnd]){
    shell.push(bounds(u-.175,u+.175,-insideWall,southDoor-1.026),
      bounds(u-.175,u+.175,southDoor+1.026,northDoor-1.026),
      bounds(u-.175,u+.175,northDoor+1.026,insideWall))
  }
  // The straight sides would be too narrow to walk behind the curved
  // colonnade. Seal just this pocket, retaining both public passages.
  const back=aisleWall.slice().reverse().map(([x,n])=>point(x,n+.067))
  shell.push([...arcadeWall.map(([x,n])=>point(x,n-.063)),...back])
  for(const [x,n] of auctionColumns)shell.push(bounds(x-.224,x+.224,n-.224,n+.224))
  return shell
}
// Footprints of the three runs of shops on the 1829 reconstruction.
// The 1855 plan also shows the slant at the west and a rounded east end.
export const counterDepth=3.19
export const southFront=-6.271,northFront=6.548
export const westCase:P[]=[[-13.544,counterDepth],[-6.397,counterDepth],
  [-6.397,-counterDepth],[-10.897,-counterDepth]]
export const centreCase=[-4.537,20.964] as const
export const eastCase=[22.952,33.113] as const
export const roundCase=Array.from({length:19},(_,i):P=>{
  const a=Math.PI*i/18
  return [eastCase[1]+counterDepth*Math.sin(a),counterDepth*Math.cos(a)]
})
export const bourseFootprints=
  [
    westCase.map(([u,n])=>point(u,n)),
    bounds(...centreCase,-counterDepth,counterDepth),
    [[eastCase[0],counterDepth],...roundCase,[eastCase[0],-counterDepth]].map(([u,n])=>point(u,n)),
    bounds(-13.313,10.948,-insideWall,southFront),
    bounds(10.948,37.623,-insideWall,southFront-.178),
    bounds(-13.309,37.509,northFront,insideWall),
  ...walls(),
  ...[-1,1].map(s=>[
    ...rampSegments.map(d=>westEnd.point(s*(parapet(d)-.188),d)),
    ...rampSegments.map(d=>westEnd.point(s*(parapet(d)+.21),d)).reverse()
  ])
]

const entrance=[point(-65,0),point(-62.377,0),point(-59.21,0),point(-55,0),point(-46,0)]
const exit=[point(37.724,0),point(42.093,0),point(stair.start,0),point(landingStart,0),point(secondFlight,0),point(landingEnd,0),point(62.269,0),point(64.511,0),point(67.69,0)]
export const throughHall=[...entrance,
  point(-43.804,1.121),point(-43.756,4.111),point(-39.816,5.459),point(auctionStart,northDoor),point(-32.335,6.52),point(stage,7.238),
  point(-17.415,6.489),point(auctionEnd,northDoor+.083),point(-12.224,5.367),point(-9,4.904),point(2,4.739),point(30.897,4.752),point(35.48,4.129),point(37.423,2.284),...exit]
export const throughAuction=[...entrance,
  point(-43.978,-1.192),point(-43.743,-4.158),point(-39.737,southDoor),point(auctionStart,southDoor),point(-29.5,-4.726),point(-20.861,-4.819),point(auctionEnd,southDoor),point(-4.865,southDoor),point(29.891,-4.58),point(35.371,-4.161),point(37.423,-2.262),...exit]

export const rostrumPath=[point(stage,southDoor),point(stage,auctionSpring),point(stage,0),point(stage,4.617)]
