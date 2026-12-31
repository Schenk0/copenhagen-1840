import {destination,entries,placeLink,walkLink} from '../src/atlas'
import {silkegade} from '../src/silkegade/plan'
import {hvidesvane} from '../src/hvidesvane/plan'
import {rodhoppe} from '../src/rodhoppe/plan'
import {ostergade} from '../src/ostergade/plan'
import {teglgaard} from '../src/teglgaard/plan'
import {holmensgade} from '../src/holmensgade/plan'
import {hotel} from '../src/hotel/plan'
import {kladebo} from '../src/kladebo/plan'
import {parkvej} from '../src/parkvej/plan'
import {overgade} from '../src/overgade/plan'
import {oesterbroegade} from '../src/oesterbroegade/plan'
import {frimand} from '../src/frimand/plan'
import {optik} from '../src/optik/plan'
import {lys} from '../src/lys/plan'
import {numberedHouses} from '../src/properties'
import {sadel} from '../src/sadel/plan'
import {hjorter} from '../src/hjorter/plan'
import {designs} from '../src/designs'
import {registerFront} from '../src/stoops'
import {pistol} from '../src/pistol/plan'
import {sypose} from '../src/sypose/plan'
import {parasol} from '../src/parasol/plan'
import {kobbertryk} from '../src/kobbertryk/plan'
import {paryk} from '../src/paryk/plan'
import {svane} from '../src/svane/plan'
import {noticeAt,notices,pictureStop} from '../src/notices/plan'
import {sophiegade} from '../src/sophiegade/plan'
import {bookshop} from '../src/wahl/plan'
import {tavern} from '../src/vaertshuus/plan'
import {soapShop} from '../src/saebe/site'
import {cobbler} from '../src/skomager/plan'
import {bakery} from '../src/bager/plan'
import {approaches} from '../src/approaches'
import type {Visit} from '../src/district'
import {footpath} from '../src/footpaths'
import {amagerPost,posts} from '../src/mounted/plan'
import {entry,ridingHorse} from '../src/mounted/bridle'
import {boatMotion,traffic} from '../src/hyre/channel'
import {comeAlongside,pierAt,stages} from '../src/hyre/stages'
import {firstCourse,pilot,voyages} from '../src/hyre/voyage'
import {wharves,ferryLeg,tender} from '../src/trangraven/canal'
import {punt,rope,span,deck as puntDeck} from '../src/krudtloeb/passage'
import {gateways,yardPassage} from '../src/backyards/layout'
import {join,walks, morning} from '../src/walks'
import {traverse as aboveAmagerport} from '../src/christiansvold/plan'
import {amager,cross as atAmager,crown as aboveAmager} from '../src/christiansvold/site'
import {ascent} from '../src/frelsers/climb'
import {overpass} from '../src/gates/plan'
import {north,cross,crown} from '../src/gates/site'
import {pt as atNicolai,roof as battlements} from '../src/nikolaj/site'
import {runs} from '../src/nikolaj/stair'
import {flight} from '../src/steps'
import {districts, visits} from '../src/survey'
import {bankLane,colonnade} from '../src/bankPlan'
import {rampPath,porticoHeight,throughHall,rostrumPath,throughAuction} from '../src/boursePlan'
import {weighPass} from '../src/quayPlan'
import {fishPath,fishWalk} from '../src/landing'
import { passages } from '../src/courts'
import {deck, floor as rampFloor, ring} from '../src/trinity/site'
import { clamp, dist, type P } from '../src/geometry'
import { landmarkPlans } from '../src/landmarks'
import { bridges, footing, civic, landmarks, length, move, onWalk, open, stops } from '../src/world'

if (JSON.stringify(landmarkPlans()) !== JSON.stringify(civic)) {
  throw new Error('Rebuild landmark outlines before testing the route.')
}

function traverse(from: P, to: P, height?:number) {
  if(ferryLeg(from,to))return crossWater(tender,from,to)
  const end = move(from, to[0] - from[0], to[1] - from[1],height)
  if (dist(to, end) > 0.001) throw new Error('Blocked at ' + to.join(', '))
}

designs.forEach(registerFront)

// The map and field notes both identify a stop by its public name.
const labels=new Set<string>()
for (const { name, pos, height } of [...stops, ...visits]) {
  if(labels.has(name))throw new Error('Ambiguous map destination at '+name)
  labels.add(name)
  if (!height && !open(pos)) throw new Error('Inaccessible stop at ' + name)
}
for(const place of entries){
  if(destination(placeLink(place.name))?.place!==place)throw new Error('Ambiguous place link at '+place.name)
}
if(noticeAt(pictureStop.pos)!=='picture')throw new Error('Picture out of reach at the dealer')
for(const v of [...notices.visits.slice(0,3),sypose.visits[0],sadel.visits[0],
  ostergade.visits[3],silkegade.visits[0],hvidesvane.visits[2],rodhoppe.visits[3]]){
  if(!noticeAt(v.pos))throw new Error('Paper out of reach at '+v.name)
}
for (let d = 0; d < length; d += 0.25) traverse(onWalk(d), onWalk(d + 0.25))
for (const walk of walks) {
  if(destination(walkLink(walk))?.walk!==walk)throw new Error('Ambiguous walk link at '+walk.name)
  for(const [i,stop] of walk.stops.entries()){
    const link=destination(walkLink(walk,i))
    if(link?.walk!==walk||link.index!==i)throw new Error('Wrong stop link at '+stop.name)
  }
  if (walk === morning) continue
  let previous = -1
  for (const stop of walk.stops) {
    if (!(stop.at > previous) || dist(stop.pos, walk.at(stop.at)) > .01) throw new Error('Misplaced stop at ' + stop.name)
    previous = stop.at
  }
  for (let i=1; i<walk.path.length; i++) traverse(walk.path[i-1], walk.path[i],walk.heights?.[i-1])
  if(walk.heights){
    if(walk.heights.length!==walk.path.length)throw new Error('Missing floor in '+walk.name)
    for(const [i,p] of walk.path.entries()){
      const at=walk.distances[i]
      if(at>=walk.length-1)continue
      const joined=join(walk,p,at,walk.heights[i])
      if(joined===null||Math.abs(joined-at)>.015)throw new Error('Wrong floor at '+walk.name+' step '+i)
    }
  }
}
// A custom walk starts at the player, crosses the canal and ends at the
// selected view. Try the shop steps and both sides of Løvstræde.
for(const [start,finish] of [[stops[0],stops[5]],[stops[5],stops[0]],
  [stops[0],bakery.visits[0]],[bakery.visits[1],tavern.visits[0]],
  [soapShop.visits[1],pictureStop],[stops[0],soapShop.visits[2]],
  [tavern.visits[1],cobbler.visits[1]],[cobbler.visits[0],bookshop.visits[0]],
  [tavern.visits[1],bookshop.visits[0]],[bookshop.visits[1],stops[0]],
  [svane.visits[0],svane.visits[1]],[svane.visits[1],svane.visits[0]],
  [paryk.visits[0],paryk.visits[1]],[paryk.visits[1],paryk.visits[0]],
  [kobbertryk.visits[0],kobbertryk.visits[1]],[kobbertryk.visits[1],kobbertryk.visits[0]],
  [pistol.visits[0],pistol.visits[2]],[pistol.visits[2],pistol.visits[0]],
  [parasol.visits[0],parasol.visits[1]],[parasol.visits[1],parasol.visits[0]],
  [sypose.visits[0],sypose.visits[1]],[sypose.visits[1],sypose.visits[0]],
  [sadel.visits[0],sadel.visits[1]],[sadel.visits[1],sadel.visits[0]],
  [lys.visits[0],lys.visits[1]],[lys.visits[1],lys.visits[0]],
  [optik.visits[0],optik.visits[1]],[optik.visits[1],optik.visits[0]],
  [optik.visits[0],optik.visits[2]],[optik.visits[2],optik.visits[0]],
  [frimand.visits[0],frimand.visits[1]],[frimand.visits[1],frimand.visits[0]],
  [frimand.visits[0],frimand.visits[2]],[frimand.visits[2],frimand.visits[0]],
  [oesterbroegade.visits[0],oesterbroegade.visits[1]],[oesterbroegade.visits[1],oesterbroegade.visits[0]],
  [oesterbroegade.visits[1],oesterbroegade.visits[2]],[oesterbroegade.visits[2],oesterbroegade.visits[1]],
  [oesterbroegade.visits[2],oesterbroegade.visits[3]],[oesterbroegade.visits[3],oesterbroegade.visits[2]],
  [overgade.visits[0],overgade.visits[2]],[overgade.visits[2],overgade.visits[0]],
  [overgade.visits[1],overgade.visits[2]],[overgade.visits[2],overgade.visits[1]],
  [parkvej.visits[0],parkvej.visits[1]],[parkvej.visits[2],parkvej.visits[0]],
  [kladebo.visits[0],kladebo.visits[2]],[kladebo.visits[2],kladebo.visits[3]],
  [silkegade.visits[0],silkegade.visits[2]],[silkegade.visits[1],silkegade.visits[0]],
  [hvidesvane.visits[0],hvidesvane.visits[1]],[rodhoppe.visits[0],rodhoppe.visits[2]],
  [ostergade.visits[0],ostergade.visits[3]],[ostergade.visits[3],ostergade.visits[0]],
  [teglgaard.visits[0],teglgaard.visits[4]],[teglgaard.visits[4],teglgaard.visits[2]],
  [holmensgade.visits[0],holmensgade.visits[2]],[holmensgade.visits[2],holmensgade.visits[3]],
  [hotel.visits[0],hotel.visits[2]],[hotel.visits[2],hotel.visits[0]],
  [sophiegade.visits[0],sophiegade.visits[1]],[sophiegade.visits[1],sophiegade.visits[0]]]){
  const trail=await footpath(start.pos,footing(start.pos,start.height),finish,()=>false)
  if(!trail||dist(trail.at(0),start.pos)>.01||dist(trail.at(trail.length),finish.pos)>.01)
    throw new Error('No walking directions to '+finish.name)
  for(let i=1;i<trail.path.length;i++)traverse(trail.path[i-1],trail.path[i],trail.heights?.[i-1])
}
// A lost diagonal gap can send the guide around the block. The third
// check follows the same narrow lane and continues up both galleries.
const byName=(name:string)=>visits.find(v=>v.name===name)!
const rear:Visit={name:'Street',pos:hjorter.passages[0].at(-1)!,angle:0,detail:''}
for(const [a,b,limit] of [
  [hjorter.visits[2],rear,18],
  [svane.visits[0],pistol.visits[0],91],
  [svane.visits[1],pistol.visits[2],204],
  [byName('Vesterport'),byName('Store Kongens Mølle'),155],
  [byName('Slutterigade'),byName('Hovedvestibulen'),104],
  [byName('Tømmerbroen'),byName('Tømmerpladsen'),65]
] as const){
  for(const [from,to] of [[a,b],[b,a]]){
    const trail=await footpath(from.pos,footing(from.pos,from.height),to,()=>false)
    if(!trail||trail.length>limit)throw new Error('Detour from '+from.name+' to '+to.name+': '+trail?.length)
    for(let i=1;i<trail.path.length;i++)traverse(trail.path[i-1],trail.path[i],trail.heights?.[i-1])
  }
}
// Approach each view from its street entrance, and leave by the same
// door. A return must start at the actual floor occupied by the player.
for(const [name,path] of approaches()){
  const place=visits.find(v=>v.name===name)!
  const street:Visit={name:'Street',pos:path[0],angle:0,detail:''}
  for(const [a,b] of [[street,place],[place,street]]){
    const height=footing(a.pos,a.height)
    const trail=await footpath(a.pos,height,b,()=>false)
    if(!trail?.heights||trail.path.length!==trail.heights.length||trail.heights[0]!==height||
      dist(trail.path[0],a.pos)>.001||dist(trail.path.at(-1)!,b.pos)>.001||
      Math.abs(trail.heights.at(-1)!-footing(b.pos,b.height))>.01)
      throw new Error('Broken approach between '+a.name+' and '+b.name)
  }
}
// One full turn above the stop, the player stands at exactly the same
// map position. Neither leaving nor rejoining should skip that turn.
const bend=visits.find(v=>v.name==='Sneglegangen')!
const turnDown=await footpath(bend.pos,rampFloor(5.54),bend,()=>false)
if(!turnDown||turnDown.length<23||turnDown.length>31||join(turnDown,bend.pos,0,rampFloor(5.54))!==0||
  join(turnDown,bend.pos,0,bend.height)!==null)
  throw new Error('Directions confused two levels of Rundetaarn')
for (const [x, z, u, v] of bridges) traverse([x, z], [u, v])
if(footing(fishPath[1])!==fishWalk.deck)throw new Error('The fish landing is above its steps')
if (Math.abs(footing(rampPath[3])-porticoHeight)>.001) throw new Error('Børsen ramp misses portico')
for (const path of [...passages,...districts.flatMap(d=>d.passages),fishPath,weighPass,rampPath,throughHall,rostrumPath,throughAuction,bankLane,colonnade]) {
  for (let i=1;i<path.length;i++){
    traverse(path[i-1],path[i])
    traverse(path[i],path[i-1])
  }
}
// Keep testing the original crossing after an ordinary frontage is
// replaced by a walk-in building such as the saddler's shop.
for(const seed of gateways.keys()){
  const [,p]=numberedHouses[seed]
  const [outside,inside]=yardPassage(seed,p)!.path
  traverse(outside,inside)
  traverse(inside,outside)
}

// The footpath crosses above the carriageway inside the gatehouse.
function crossGate(name:string,path:P[]){
  let p=path[0],y=footing(p)
  for(const q of path.slice(1)){
    const a=p,steps=Math.ceil(dist(a,q)/.151)
    for(let i=0;i<steps;i++){
      p=move(p,(q[0]-a[0])/steps,(q[1]-a[1])/steps,y)
      y=footing(p,y)
      if(y<5||dist(p,a)>dist(q,a)+.001)throw new Error('Dropped through '+name)
    }
    if(dist(p,q)>.001)throw new Error(name+' passage is blocked')
  }
}
for(const [name,centre,height,path] of [
  ['Nørreport',north.point(0,cross),crown,overpass],
  ['Amagerport',amager.point(0,atAmager),aboveAmager,aboveAmagerport]
] as const){
  if(footing(centre)>.01||footing(centre,height)!==height)throw new Error('Road and rampart share a floor at '+name)
  crossGate(name,path)
  crossGate(name,[...path].reverse())
}

// The timber flights and the copper spiral turn above the same paving.
// Carry the previous tread height through each turn, even on the way down.
for(const path of [ascent,[...ascent].reverse()]){
  let p=path[0].p,y=footing(p,path[0].y)
  for(const stop of path.slice(1)){
    const a=p,q=stop.p,steps=Math.ceil(dist(a,q)/.148)
    for(let i=0;i<steps;i++){
      p=move(p,(q[0]-a[0])/steps,(q[1]-a[1])/steps,y)
      const next=footing(p,y)
      if(Math.abs(next-y)>.534)throw new Error('Dropped between turns at Vor Frelsers Kirke')
      y=next
    }
    if(dist(p,q)>.014||Math.abs(y-stop.y)>.032)throw new Error('Stair blocked at Vor Frelsers Kirke, '+stop.y+' m')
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

// A return stair puts several landings on the same spot on the map.
// Walk from the porch through every flight and check the way down.
function watchtower(){
  const path:P[]=[atNicolai(15.81,0),atNicolai(3.77,0)]
  for(const [i,r] of runs.entries()){
    const n=(r.south+r.north)/2
    path.push(atNicolai(r.x-r.sign*(i?.74:1.122),n))
    for(let j=0;j<r.steps;j++){
      const q=atNicolai(r.x+r.tread*(j+.5),n)
      const y=r.low+r.rise*(j+.5)
      const tread=flight(q,y)
      if(!tread || Math.abs(tread.height(tread.station)-y)>.001)
        throw new Error('No matching tread at St. Nicolai '+y+' m')
      path.push(q)
    }
    path.push(atNicolai(r.k+r.sign*.74,n))
  }
  let p=path[0],y=footing(p)
  for(const target of [battlements,y]){
    for(const q of path){
      const a=p,count=Math.ceil(dist(a,q)/.124)
      for(let j=0;j<count;j++){
        p=move(p,(q[0]-a[0])/count,(q[1]-a[1])/count,y)
        y=footing(p,y)
      }
      if(dist(p,q)>.001)throw new Error('St. Nicolai stair blocked at '+y+' m')
    }
    if(Math.abs(y-target)>.01)throw new Error('St. Nicolai stair misses level '+target)
    path.reverse()
  }
}
watchtower()

// Call a missing boat, board, stay aboard while the crew rows, and walk
// off. Sweeping the straight line in one move would just hit the quay.
function crossWater(boat:typeof punt,from:P,to:P){
  let p=from,h=footing(p),carried=false
  for(let i=0;i<1200;i++){
    p=boat.advance(.04,p)
    if(boat.way){
      if(boat.level(p)!==undefined){
        if(h!==puntDeck)throw new Error('Passenger left deck during crossing')
        carried=true
      }
      continue
    }
    const ratio=Math.min(1,.07/dist(p,to))
    p=move(p,(to[0]-p[0])*ratio,(to[1]-p[1])*ratio,h)
    h=footing(p,h)
    if(dist(p,to)<.001&&carried&&h<.025)return
  }
  throw new Error('Cannot reach quay at '+to.join(', '))
}
const slips=[rope.point(-6,.067),rope.point(span+6,.067)]
crossWater(punt,slips[0],slips[1])
crossWater(punt,slips[1],slips[0])

// Ask for walking directions on both banks. Calling the boat from its
// opposite berth must work just as it does on the authored walk.
for(const [a,b] of [wharves,[...wharves].reverse()]){
  const route=await footpath(a.pos,0,b,()=>false)
  if(!route||!route.path.some((q,i)=>i>0&&ferryLeg(route.path[i-1],q)))
    throw new Error('Directions miss the ferry at '+a.name)
  for(let i=1;i<route.path.length;i++)traverse(route.path[i-1],route.path[i],route.heights?.[i-1])
}

// Run the pilot through every approach using the actual rowing controls.
// Berths for moored ships are registered at scene construction time and
// covered separately by the full harbour run in the rendered scene.
const called=new Set<typeof stages[number]>()
for(const leg of voyages){
  const {from,to}=leg
  if(pierAt(from.pos)!==from||called.has(from)||!traffic.clear(...from.berth))
    throw new Error('Unusable hire boat at '+from.place)
  called.add(from)
  const boat=boatMotion(),rower=pilot()
  let pos=from.berth,angle=firstCourse(from)
  boat.start(pos,angle)
  rower.begin(from)
  for(let i=0;i<6000&&rower.to;i++){
    const order=rower.control(pos,angle)
    if(!order)break
    const state=boat.steer(.08,order.ahead,order.turn,true)
    if(state.blocked)throw new Error('Obstruction on the crossing to '+to.place)
    pos=state.pos
    angle=state.heading
  }
  if(rower.to||comeAlongside(pos)!==to)throw new Error('Missed landing at '+to.place)
}
if(called.size!==stages.length)throw new Error('Missing boat crossing')

let ridden=0
for(const post of posts){
  const horse=ridingHorse(post)
  const clear=()=>false
  if(!open(post.visit.pos)||dist(post.visit.pos,horse.pos)>3.54)throw new Error('Cannot reach a horse at '+post.place)
  horse.toggle()
  for(let i=0;horse.lap&&i<post.distance*5;i++){
    if(horse.advance(.087,0,0,true,clear))throw new Error('Blocked ride at '+horse.pos)
  }
  if(horse.lap||dist(post.origin,horse.pos)>.01||!horse.getDown(clear))throw new Error('Could not dismount at '+post.place)
  ridden+=post.distance
  if(post===amagerPost){
    horse.rideIn()
    if(horse.galloping!==1||horse.speed<=0)throw new Error('The ride should start at a gallop')
    horse.advance(.069,1,0,true,clear)
    if(horse.arriving||horse.lap)throw new Error('The rider could not take control')
    horse.rideIn()
    while(horse.arriving){
      const from=horse.progress
      if(horse.advance(.087,0,0,false,clear)||horse.progress<=from)
        throw new Error('Arrival blocked at '+horse.pos)
    }
    // Speed includes the distance covered in the last partial stride.
    horse.advance(.087,0,0,false,clear)
    if(horse.progress!==entry.end||horse.speed!==0||!horse.getDown(clear))
      throw new Error('Cannot arrive and dismount inside the gate')
  }
}

console.log(
  'Verified',
  landmarks.length,
  'sites,',
  stops.length,
  'stops,',
  visits.length,
  'district views,',
  walks.length, 'walks covering',
  Math.round(walks.reduce((sum,w)=>sum+w.length,0)),
  'metres and',
  bridges.length,
  'bridge crossings,',voyages.length,'boat crossings,',posts.length,'rides covering',Math.round(ridden),'metres.'
)
