import {dist,type P} from '../geometry'
import {r,road} from './site'

// Købke's three cows beside the pump. The brown pair are near the
// grassy verge, with a much darker animal on the house side of the road.
const along=Math.atan2(-road.dz,road.dx)
const stock=[
  {home:r(-8.14,2.526),yaw:along+1.062,colour:0},
  {home:r(-4.3,-2.433),yaw:along+.918,colour:5},
  {home:r(10.16,2.372),yaw:along-.477,colour:2}
]
const centre=r(0,0)
const reach=2.54
export const drove={stock,bounds:[...centre,Math.max(...stock.map(f=>dist(centre,f.home)))+reach]}

function outward(home:P){
  return Math.sign((home[0]-road.x)*road.dz-(home[1]-road.z)*road.dx)
}

// Leave space between the two wheel tracks and keep the path beside
// the pump free. Each animal can take a few more steps along than across.
export function verge(home:P,p:P,yielding=false){
  const x=p[0]-home[0],z=p[1]-home[1]
  const across=x*road.dz-z*road.dx
  const room=yielding&&across*outward(home)<0?2.287:.893
  return Math.hypot((x*road.dx+z*road.dz)/reach,across/room)
}

// Step along the road for someone coming through the gate, or turn
// aside for someone overtaking on the same wheel track.
export function giveWay(home:P,visitor:P,last:P):P|undefined{
  const x=visitor[0]-home[0],z=visitor[1]-home[1]
  const u=x*road.dx+z*road.dz
  const a=visitor[0]-last[0],b=visitor[1]-last[1]
  if(Math.abs(a*road.dx+b*road.dz)<Math.abs(a*road.dz-b*road.dx)){
    if(Math.abs(u)>2.17)return
    const step=u<=0?1.95:-1.95
    return [home[0]+road.dx*step,home[1]+road.dz*step]
  }
  const side=outward(home),gap=side*(x*road.dz-z*road.dx)
  if(Math.abs(gap)>2.1)return
  const step=side*(gap<-.67?.623:Math.max(-2,gap-2.47))
  return [home[0]+road.dz*step,home[1]-road.dx*step]
}
