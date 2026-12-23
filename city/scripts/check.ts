import {districts, visits} from '../src/survey'
import {bankLane,colonnade} from '../src/bankPlan'
import {rampPath,porticoHeight,throughHall,rostrumPath,throughAuction} from '../src/boursePlan'
import {weighPass} from '../src/quayPlan'
import {fishPath,fishWalk} from '../src/landing'
import { passages } from '../src/courts'
import {deck, ring} from '../src/trinity/site'
import { clamp, dist, type P } from '../src/geometry'
import { landmarkPlans } from '../src/landmarks'
import { bridges, footing, civic, landmarks, length, move, onWalk, open, stops } from '../src/world'

if (JSON.stringify(landmarkPlans()) !== JSON.stringify(civic)) {
  throw new Error('Rebuild landmark outlines before testing the route.')
}

function traverse(from: P, to: P) {
  const end = move(from, to[0] - from[0], to[1] - from[1])
  if (dist(to, end) > 0.001) throw new Error('Blocked at ' + to.join(', '))
}

for (const { name, pos, height } of [...stops, ...visits]) {
  if (!height && !open(pos)) throw new Error('Inaccessible stop at ' + name)
}
for (let d = 0; d < length; d += 0.25) traverse(onWalk(d), onWalk(d + 0.25))
for (const [x, z, u, v] of bridges) traverse([x, z], [u, v])
if(footing(fishPath[1])!==fishWalk.deck)throw new Error('The fish landing is above its steps')
if (Math.abs(footing(rampPath[3])-porticoHeight)>.001) throw new Error('Børsen ramp misses portico')
for (const path of [...passages,...districts.flatMap(d=>d.passages),fishPath,weighPass,rampPath,throughHall,rostrumPath,throughAuction,bankLane,colonnade]) {
  for (let i=1;i<path.length;i++){
    traverse(path[i-1],path[i])
    traverse(path[i],path[i-1])
  }
}
// A plain 2D route check would cut through other turns of the ramp.
// Keep the height at each footstep on the ascent and the way down.
function tower(){
  const path=Array.from({length:1735},(_,i)=>{
    const t=i*.005
    return ring(t,4.1+1.45*clamp((t-8.29)/.151,0,1))
  })
  let p=ring(0,11),y=0
  const street=p
  function go(q:P){
    p=move(p,q[0]-p[0],q[1]-p[1],y)
    y=footing(p,y)
    if(dist(p,q)>.001)throw new Error('Rundetaarn is blocked at '+y+' m')
  }
  path.forEach(go)
  if(Math.abs(y-deck)>.01)throw new Error('Rundetaarn missed the viewing platform')
  path.reverse().forEach(go)
  go(street)
  if(Math.abs(y)>.01)throw new Error('Rundetaarn missed the street')
}
tower()

console.log(
  'Verified',
  landmarks.length,
  'sites,',
  stops.length,
  'stops,',
  visits.length,
  'district views,',
  Math.round(length),
  'metres of walking and',
  bridges.length,
  'bridge crossings.'
)
