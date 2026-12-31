import {amager} from '../christiansvold/site'
import {position} from '../gates/site'
import {westGate} from '../porte/approaches'
import type {District} from '../district'
import {frame,type P} from '../geometry'
import {circuit,lanes} from '../lanes'
import {ease} from '../hoof'

const {cos,sin,atan2}=Math
function post(place:string,lane:number,start:number,side:-1|1,colour:number,detail:string){
  const gate=lane===7?amager:lane===8?westGate.f:undefined
  const road=circuit(lanes[lane])
  const distance=road.length
  // Leave the rail tangent to the road. Ease back alongside it on
  // the last straight, with room for a waiting rider to get down.
  function at(metres:number):P{
    const d=Math.min(metres,distance-metres)
    const {x,z,yaw}=road.position(start+metres)
    const lateral=side*3.14*(1-ease(d,1.31,15.2))
    const q:P=[x+.976*cos(yaw)+sin(yaw)*lateral,z-.976*sin(yaw)+cos(yaw)*lateral]
    if(!gate)return q
    // Keep to the side of the arch to pass an oncoming cart. The
    // team needs more of the middle of the road than a single rider.
    const [u,n]=position(gate,q)
    const inner=lane===7?-39:-57
    const weight=ease(n,inner-9,inner)*(1-ease(n,6,24))
    const across=cos(yaw)*gate.dz+sin(yaw)*gate.dx
    return gate.point(u+(1.26*Math.sign(across)-u)*weight,n)
  }
  function heading(metres:number){
    const a=at(Math.max(0,metres-.63)),b=at(Math.min(distance,metres+.63))
    return atan2(b[0]-a[0],a[1]-b[1])
  }
  const origin=at(0),forward=heading(0)
  const f=frame(origin,sin(forward)*side,-cos(forward)*side)
  const name=place+' · Ridehest'
  const pos=f.point(-1.48*side,2.18),angle=atan2(origin[0]-pos[0],pos[1]-origin[1])
  const visit={name,pos,angle,pitch:.073,detail:detail+' Press E to mount. Explore freely or follow the circuit with G. The horse and its route are imagined.'}
  const n=Math.ceil(distance/3.3),course=Array.from({length:n},(_,i)=>at(distance*i/n))
  course.push(course[0])
  return {place,origin,f,forward,visit,colour,at,heading,distance,course}
}

export const amagerPost=post('Amagerport',7,265,1,6,'Ride across two bridges and through the gate in the Christianshavn earthworks.')

// Side is relative to the direction of travel. The horse starts off
// the line of traffic, facing the same way as the wagons.
export const posts=[
  post('Ulfeldts Plads',0,40,-1,6,'The stalls fill the square, leaving a lane around the west side for the carts.'),
  // Measure back from the circuit origin to keep this rail beside Børsen.
  post('Børsen',3,-12.957,1,5,'Ride the long stone quay at the Exchange, past the timber and the boats.'),
  post('Kongens Nytorv',6,112,-1,0,'Ride past the paving works between the theatre and the head of Nyhavn.'),
  post('Vesterport',8,370,-1,1,'Follow traffic through the gate and over the bridge.'),
  amagerPost,
  post('Vesterbro',10,124,-1,0,'The obelisk stands between the two streams of traffic on the western road.'),
  post('Nørrebro',11,338,-1,5,'Follow the wagons across the lakes and out towards the country.'),
  post('Østerbro',12,702,-1,3,'There are long views between the trees on the approach to Østerport.'),
  post('Amager',14,1652,-1,6,'The long drive runs between the vegetable plots and the open common.'),
  post('Rosenborg',15,244,-1,1,'Follow the road inside the northern rampart between the military grounds and the mills.')
]
export type Post=typeof posts[number]
export const riding:District={sites:[],visits:posts.map(p=>p.visit),passages:[]}
