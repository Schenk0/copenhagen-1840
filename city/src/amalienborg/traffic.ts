import {along,dist,type P,random} from '../geometry'
import {berlin,gate,palaces,route} from './site'

// The heavy carts in Politivennen (27 March 1841) go through the
// colonnade. Use separate openings for the two directions and keep the
// narrow walks beside the palaces clear. Turnarounds are reconstructed.
export const brewers=route(
  [-72.8,0],[-66,0],[-60.5,0],[-54.9,-1.02],[-46,-3.51],[-31,-8.92],[-15,-13.737],
  [1,-14.549],[14,-13.322],[34,-8.02],[54,-3.281],[69,-1.435],
  [92,-1.731],[112,-2.631],[127,-2.72],[132.23,-1.311],[133.961,1.71],
  [132.575,5.487],[127.073,6.802],[114,5.84],[97,4.762],[74,3.985],
  [59,4.239],[35,8.314],[13,13.398],[1,14.479],[-14,13.462],[-33,8.365],
  [-48,5.748],[-58,5.261],[-67,5.241],[-76,5.452],[-85,5.381],[-99,5.222],
  [-106,5.227],[-110.221,3.419],[-111.176,-.203],[-109.463,-3.773],
  [-104.717,-5.057],[-97,-4.473],[-85,-1.618],[-79,-.281])

// Three passages through the colonnade fan out on the square.
// The wider turns run around the chains and into the carriage gates.
export const squareTracks=[
  route([-115,.18],[-73,.1],[-61,0],[-52,-1.7],[-31,-9.6],[-12,-14.5],
    [6,-15.1],[24,-11.6],[45,-4.7],[68,-.87],[112,-1.7]),
  route([-103,-4.6],[-74,-5.22],[-60,-5.3],[-44,-9.7],[-21,-17.1],
    [-1,-18.4],[32,-9.7],[57,-4.23],[83,-3.6]),
  route([-99,4.7],[-73,5.391],[-59,5.16],[-40,9.3],[-10,14.4],
    [14,13.97],[49,4.1],[76,2.1],[115,1.284]),
  route([1,-121],[.48,-55],[9,-22],[13,-7],[12.68,11],[4.3,44],[-1.3,73],[-.424,113]),
  route([-3.8,96],[-3.4,61],[-13.3,21],[-15,5],[-13.46,-18],[-3,-54],[-2,-97]),
  ...palaces.flatMap(h=>[
    [h.at(52,3),h.at(46,12.37),h.at(44.6,18.3),h.at(47.59,22),h.at(56,gate),
      h.at(70,gate),h.at(79,24.3),h.at(85.26,32),h.at(86.7,42)],
    [h.at(4,45),h.at(14,39),h.at(20,41.2),h.at(gate,51),h.at(gate,62),
      h.at(gate,75.2),h.at(31,h.back-16)]
  ]),
  [berlin.point(-9,-2.83),berlin.point(-6,-.284),berlin.point(0,0),berlin.point(5.31,0)]
]

// Patchy grit at the turns and over the sheltered ground beside the
// palace walls. Use the same road mask as the other cart tracks.
export function sweptSand(stamp:(p:P,angle:number,a:number,b:number,layer:number)=>void){
  const r=random(18294)
  for(const path of squareTracks)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],f=along(a,b),length=dist(a,b)
    for(let x=3.23*r();x<length;x+=3.8+3.46*r()){
      const p=f.point(x,2.573*(r()-.5)),angle=Math.atan2(f.dz,f.dx)+.28*r()-.14
      const l=1.58+r()*2.49,w=.634+.637*r()
      stamp(p,angle,l,w,0)
      stamp(p,angle,l*.593,w*.536,r()<.813?1:4)
    }
  }
}
