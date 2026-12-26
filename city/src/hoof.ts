import {clamp} from './geometry'

const {PI,cos,sin,sqrt,hypot}=Math
const tau=2*PI
export const stride=1.548
export type Gait='road'|'walk'|'trot'
export const strideLength={road:stride,walk:1.324,trot:2.156}
export function ease(x:number,a:number,b:number){
  const u=clamp((x-a)/(b-a),0,1)
  return u*u*(3-2*u)
}

// Coordinates of the upper arm or thigh, elbow or stifle, knee or hock,
// fetlock, and hoof. X runs towards the muzzle and Y is height.
export const limbs = {
  fore:[[.568,1.161],[.417,.899],[.474,.534],[.451,.209],[.501,.077]],
  hind:[[-.642,1.229],[-.424,.873],[-.776,.546],[-.779,.208],[-.72,.077]]
} as const

export type JointMove = {x:number;y:number;tilt:number}

/** At a steady pace the foot stays fixed on the ground through the
 * stance phase. The toe stays down a little longer than the heel. */
export function legPose(front:boolean,right:boolean,gait:Gait='road'){
  const trot=gait==='trot'
  const rest=front?limbs.fore:limbs.hind
  const side=right?1:-1
  const [hip,high,knee,fetlock,hoof]=rest
  const a=hypot(knee[0]-high[0],knee[1]-high[1])
  const b=hypot(fetlock[0]-knee[0],fetlock[1]-knee[1])
  // The collected trot pairs opposite corners, with a brief suspension
  // between the two diagonal supports. A walk has four separate beats.
  const phaseOrigin=right?.5:0
  const slow=front?.644:.632,fast=front?.431:.414
  const pose:JointMove[]=rest.map(([x,y])=>({x,y,tilt:0}))
  const angles=rest.slice(0,4).map(([x,y],i)=>Math.atan2(rest[i+1][1]-y,rest[i+1][0]-x))
  const [top,arm,shin,pastern,foot]=pose
  const last={phase:0,contact:false,pose}
  return function solve(phase:number,walk:number,bob:number,still:number,trotting=trot?1:0){
    const shift=phaseOrigin+(front?.223+.277*trotting:0)
    const stance=slow+(fast-slow)*trotting
    const length=gait==='road'?stride:strideLength.walk+(strideLength.trot-strideLength.walk)*trotting
    const half=stance*length*.5
    const t=(phase-shift+2)%1
    const u=t/stance
    const v=Math.max(0,(t-stance)/(1-stance))
    const roll=front?-.591:-.53
    const angle=walk*(t<=stance?.106*(1-ease(u,0,.079))+roll*ease(u,.893,1):
      roll-(front?.88:.51)*sin(PI*v)**2+(.119-roll)*ease(v,.33,.855))
    const h=.077*cos(angle)+(angle<0?-.099:.078)*sin(angle)
    const dx=u<=1?half*(1-2*u):half*(2*v*v*(3-2*v)-1)-.087*sin(tau*v)
    const lift=(front?.139+.068*trotting:.108+.044*trotting)*sin(PI*v)**1.39
    const offset=.064*side*(front?1:-1)*still
    foot.x=hoof[0]+walk*dx+offset
    foot.y=Math.max(.077,h)+lift*walk
    foot.tilt=angle
    const tilt=walk*(front?
       -.12+.22*cos(t*tau+.89)-.45*sin(PI*v)**2:
       -.13+.27*cos(t*tau-.17)-.395*sin(PI*v)**2)
    pastern.x=foot.x+(fetlock[0]-hoof[0])*cos(tilt)-(fetlock[1]-hoof[1])*sin(tilt)
    pastern.y=foot.y+(fetlock[0]-hoof[0])*sin(tilt)+(fetlock[1]-hoof[1])*cos(tilt)
    // Project the upper joint towards the foot as the scapula slides, then
    // solve for the elbow and cannon without stretching either segment.
    const swing=sin(t*tau)*walk
    const fold=sin(PI*v)**2*walk
    arm.x=high[0]+(front?.391:.464)*dx*walk+(front?.092:.074)*fold+offset*.53
    arm.y=high[1]+bob+(front?.048:.086)*fold-.021*swing
    const x=pastern.x-arm.x,y=pastern.y-arm.y,d=hypot(x,y)
    const reach=clamp(d,Math.abs(a-b)+.004,a+b-.00035)
    const bend=(reach*reach+a*a-b*b)/(2*reach)
    const offsetKnee=(front?1:-1)*sqrt(Math.max(0,a*a-bend*bend))
    arm.x=pastern.x-x/d*reach
    arm.y=pastern.y-y/d*reach
    shin.x=arm.x+(x*bend-y*offsetKnee)/d
    shin.y=arm.y+(y*bend+x*offsetKnee)/d
    top.x=hip[0]+.127*(arm.x-high[0])
    top.y=hip[1]+bob
    for(let i=0;i<4;i++){
      const seg=pose[i],next=pose[i+1]
      const tilt=Math.atan2(next.y-seg.y,next.x-seg.x)-angles[i]
      seg.tilt=i===0?tilt*.52:tilt
    }
    last.contact=walk>.48&&last.phase>.78&&t<.12
    last.phase=t
    return last
  }
}
