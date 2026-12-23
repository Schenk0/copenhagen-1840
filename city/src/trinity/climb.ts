import {clamp, type P} from '../geometry'
import {
  ascent, axis, cellar, centre, core, deck, floor, footing, gateHigh, gateWidth,
  inside, landing, local, observatory, pavilion, radius, ring, stair, tau, threshold, partition, clockTurn,
} from './site'

function near([x,z]:P){
  return Math.abs(x-axis.x)<9.2 && Math.abs(z-axis.z)<9.2
}
function location(p:P){
  const [x,n]=local(p)
  return {x,n,r:Math.hypot(x,n),a:Math.atan2(n,-x)/tau}
}

const {start,end,inner,outer,opening}=stair
const doorsill=deck-.151
function turn(a:number,height:number){
  // Select the revolution the walker was on at the last step. The final
  // flight breaks the regular pitch and shares its sector with the deck.
  if(height>landing-.18)return 8+a+(a<-.258?1:0)
  return a+Math.round((height-threshold)/ascent+footing-a)
}

function deckRadius(a:number){
  // Intersect this ray with the octagon and both meridian rooms.
  const [x,z]=ring(a,1)
  const u=Math.abs((x-centre[0])*observatory.dx+(z-centre[1])*observatory.dz)
  const v=Math.abs((x-centre[0])*observatory.dz-(z-centre[1])*observatory.dx)
  const octagon=pavilion.apothem/Math.max(u,v,(u+v)*Math.SQRT1_2)
  return Math.max(octagon,Math.min(pavilion.extent/v,pavilion.halfWidth/u))
}

export function level(p:P,height=0){
  if(!near(p))return
  const {a,r,n,x}=location(p)
  if(height>=doorsill){
    const t=turn(a,height)
    if(t>end||t<end-.019||r<inner||r>outer)return deck
  }
  if(height<.4 && (r>inside || r<core)){
    if(x<-5.88 && x>-8.15 && Math.abs(n)<gateWidth*.5)return threshold
    return
  }
  const t=turn(a,height)
  return t<cellar?undefined:floor(t)
}

function terrace(a:number,r:number,pad:number){
  const t=turn(a,deck)
  let d=clamp(r,deckRadius(a)+pad,radius-.038-pad)
  if(t>opening-.02 && t<end+.02){
    // Project on the three sides of the well in the unrolled stair.
    // The tips are rounded so a player walking out can turn either way.
    const delta=pad/(d*tau)
    const endDistance=Math.max(0,t-end,opening-t)*tau*d
    if(t<opening && t>opening-delta && d>=inner && d<=outer)return ring(opening-delta,d)
    if(endDistance<pad){
      const offset=Math.sqrt(pad*pad-endDistance*endDistance)
      const left=d<inner?inner-offset:inner+offset
      const right=d>outer?outer+offset:outer-offset
      if(d<inner && d>left || d>=inner && d<left)d=left
      if(d>outer && d<right || d<=outer && d>right)d=right
    }
  }
  return ring(a,d)
}

export function limit(p:P,height:number,pad:number){
  if(height<.39||!near(p))return
  const {a,r}=location(p)
  if(height>=doorsill)return terrace(a,r,pad)
  const t=turn(a,height)
  for(const [gate,half,reach] of [[partition.turn,partition.width*.5,1.55],[clockTurn,1.846,.479]]){
    const offset=(gate-t)*tau*r
    if(offset<-.70 || offset>reach+.51)continue
    const width=Math.min((inside-core)*.5,half+Math.max(0,-offset-.238,offset-reach)*2.1)
    const mid=(core+inside)*.5
    return ring(a,clamp(r,mid-width+pad,mid+width-pad))
  }
  const approach=clamp((t-start+.094)/.094,0,1)
  return ring(a,clamp(r,core+pad+(inner-core)*approach,inside-pad+(outer-inside)*approach))
}

export function blocked(p:P,y:number){
  if(!near(p))return
  const {a,r,x,n}=location(p)
  if(r>radius+.48)return
  const t=turn(a,deck)
  const inFlight=r>inner+.1 && r<outer-.1 && t>start && t<end+.006
  if(y>deck+.14){
    if(r<deckRadius(a)+.11 && y<deck+3.68)return true
    if(r>radius-.2 && r<radius+.12 && y<deck+1.12)return true
    return false
  }
  const entry=x<0 && Math.abs(n)<gateWidth*.5-.13
  if(entry && y<gateHigh-.16 && r>inside-.23){
    return r<inside+.187||Math.abs(n)>.548
  }
  if(r>radius-.04)return
  if(r<core+.14 || r>inside-.166)return true
  if(y>landing+.11 && t>=start && t<=end){
    if(inFlight)return y<floor(t)+.14 || y>deck-.27 && t<opening
    if(y>landing+.35 && y>floor(t)-.219)return true
  }
  if(y>deck-.32)return true
  if(a<cellar+.004 && a>cellar-.004 && y<3.2)return true
  const base=turn(a,y-1.42)
  if(base<cellar)return true
  if(Math.abs(base-partition.turn)<.064 && Math.abs(r-(core+inside)*.5)>partition.width*.5-.17){
    if((partition.turn-base)*r*tau>-.332)return true
  }
  if(Math.abs(base-clockTurn)<.016 && y>floor(clockTurn)+2.19)return true
  const above=y-floor(base)
  const edge=(r-core)*(inside-r)
  const arch=Math.sqrt(Math.max(0,edge))*.443
  return above<.12||above>(base>7.63?3.13:Math.min(2.153+arch,floor(base+1)-floor(base)-.29))
}
