import {clamp,type P} from './geometry'

const {PI,cos,sin,sqrt,hypot}=Math
const tau=2*PI
export const stride=1.548
export type Gait='road'|'walk'|'trot'
export const strideLength={road:stride,walk:1.324,trot:2.156,gallop:4.92}
export type HoofContact=(left:boolean,front:boolean,elapsedFraction:number)=>void
export type PassingBeat=(q:P,trot:boolean,left:boolean,late:number)=>void
export type MountedBeat={left:boolean;front:boolean;trot:number;gallop:number;soft:boolean;late:number}
// The mounted controller scales travelled metres by this same length.
export function cycleLength(trotting:number,gallop=0){
  const collected=strideLength.walk+(strideLength.trot-strideLength.walk)*trotting
  return collected+(strideLength.gallop-collected)*gallop
}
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
  const upper=hypot(high[0]-hip[0],high[1]-hip[1])
  const a=hypot(knee[0]-high[0],knee[1]-high[1])
  const b=hypot(fetlock[0]-knee[0],fetlock[1]-knee[1])
  // The collected trot pairs opposite corners, with a brief suspension
  // between the two diagonal supports. A walk has four separate beats.
  const phaseOrigin=right?.5:0
  // Right-lead transverse gallop. Keep the two pairs close to their
  // trot phases as they separate, with a gathered flight after the right fore.
  const strike=front?(right?.74:.54):(right?.4:.22)
  const support=front?(right?.264:.25):(right?.267:.281)
  const slow=front?.644:.632,fast=front?.431:.414
  const pose:JointMove[]=rest.map(([x,y])=>({x,y,tilt:0}))
  const angles=rest.slice(0,4).map(([x,y],i)=>Math.atan2(rest[i+1][1]-y,rest[i+1][0]-x))
  const [top,arm,shin,pastern,foot]=pose
  const last={phase:0,contact:false,elapsedFraction:0,pose}
  return function solve(phase:number,walk:number,bob:number,still:number,trotting=trot?1:0,gallop=0){
    const start=phaseOrigin+(front?.223+.277*trotting:0)
    const duty=slow+(fast-slow)*trotting
    const length=gait==='road'?stride:cycleLength(trotting,gallop)
    // Interpolate the distance covered on a planted foot. Blending duty
    // directly stretches support past the knee's reach on intermediate strides.
    const blend=gallop*strideLength.gallop/length
    const shift=start+(strike-start)*blend
    const stance=duty+(support-duty)*blend
    const half=stance*length*.5
    const t=(phase-shift+2)%1
    const u=t/stance
    const v=Math.max(0,(t-stance)/(1-stance))
    const arc=sin(PI*v),recoil=sin(tau*v)
    const roll=(front?-.591:-.53)-gallop*.236
    const angle=walk*(t<=stance?.106*(1-ease(u,0,.079))+roll*ease(u,.893-.119*gallop,1):
      roll-(front?.88:.51)*arc**2+(.119-roll)*ease(v,.33,.855)-gallop*.357*recoil)
    const h=.077*cos(angle)+(angle<0?-.099:.078)*sin(angle)
    // Match ground speed at release and touchdown. Fold the front legs
    // early to leave room for the hinds to pass under the belly in flight.
    const sweep=.087*recoil
    const swingBack=gallop>0?length*(1-stance)*v*(1-v)*(1-2*v)*(1-arc)**2-(front?.083:-.083)*arc*arc:0
    const dx=.065*gallop+(u<=1?half*(1-2*u):half*(2*v*v*(3-2*v)-1)-sweep+(sweep-swingBack)*gallop)
    const clearance=front?.139+.068*trotting+.101*gallop:.108+.044*trotting+.119*gallop
    const lift=clearance*arc**1.39*(1+.162*gallop*cos(PI*v))
    const offset=.064*side*(front?1:-1)*still
    foot.x=hoof[0]+walk*dx+offset
    foot.y=Math.max(.077,h)+lift*walk
    foot.tilt=angle
    const tilt=walk*gallop*(.45*dx-.22*arc*arc-.304*recoil)+walk*(front?
       -.12+.22*cos(t*tau+.89)-.45*arc**2:
       -.13+.27*cos(t*tau-.17)-.395*arc**2)
    pastern.x=foot.x+(fetlock[0]-hoof[0])*cos(tilt)-(fetlock[1]-hoof[1])*sin(tilt)
    pastern.y=foot.y+(fetlock[0]-hoof[0])*sin(tilt)+(fetlock[1]-hoof[1])*cos(tilt)
    // Project the upper joint towards the foot as the scapula slides, then
    // solve for the elbow and cannon without stretching either segment.
    const swing=sin(t*tau)*walk
    const fold=arc**2*walk
    arm.x=high[0]+(front?.391:.464)*dx*walk+(front?.092:.074)*fold+offset*.53
    arm.y=high[1]+bob+(front?.048:.086)*fold-.021*swing
    top.x=hip[0]
    top.y=hip[1]+bob
    if(gallop>0){
      // A long stride would pull the elbow out of the shoulder. Slide the
      // scapula, then constrain the upper bone to the reach of the two below.
      const bx=hip[0]+(front?.154:.042)*dx,by=hip[1]+bob
      const ax=pastern.x-bx,ay=pastern.y-by,span=hypot(ax,ay)
      const extent=upper+a+b-.002
      const reach=(span+extent-hypot(span-extent,.042))*.5
      const px=pastern.x-ax*reach/span,py=pastern.y-ay*reach/span
      const direct=Math.atan2(ay,ax)
      const limit=Math.acos(clamp((reach*reach+upper*upper-(a+b-.001)**2)/(2*reach*upper),-1,1))
      const target=Math.atan2(arm.y-py,arm.x-px)-direct
      const aim=direct+limit*Math.tanh(target/limit)
      arm.x+=gallop*(px+upper*cos(aim)-arm.x)
      arm.y+=gallop*(py+upper*sin(aim)-arm.y)
      top.x+=gallop*(px-top.x)
      top.y+=gallop*(py-top.y)
    }
    const x=pastern.x-arm.x,y=pastern.y-arm.y,d=hypot(x,y)
    const reach=clamp(d,Math.abs(a-b)+.004,a+b-.00035)
    const bend=(reach*reach+a*a-b*b)/(2*reach)
    const offsetKnee=(front?1:-1)*sqrt(Math.max(0,a*a-bend*bend))
    arm.x=pastern.x-x/d*reach
    arm.y=pastern.y-y/d*reach
    shin.x=arm.x+(x*bend-y*offsetKnee)/d
    shin.y=arm.y+(y*bend+x*offsetKnee)/d
    top.x+=(1-gallop)*.127*(arm.x-high[0])
    for(let i=0;i<4;i++){
      const seg=pose[i],next=pose[i+1]
      const tilt=Math.atan2(next.y-seg.y,next.x-seg.x)-angles[i]
      seg.tilt=i===0?tilt*.52:tilt
    }
    // A fast stride can pass the whole touchdown window between frames.
    last.contact=walk>.48&&last.phase-t>.5
    last.elapsedFraction=last.contact?t/(1+t-last.phase):0
    last.phase=t
    return last
  }
}
