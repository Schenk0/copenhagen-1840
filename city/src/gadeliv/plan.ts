import type {District} from '../district'
import {look} from '../gates/site'
import {frame,type P} from '../geometry'
import {grinder,juggler,puppets,rope} from './signals'

function pitch(p:P,yaw:number){
  const f=frame(p,Math.cos(yaw),-Math.sin(yaw))
  // Performers face local +Z, the audience and the camera.
  const at=(x:number,z:number)=>f.point(x,-z)
  return {p,yaw,f,at}
}
export type Pitch=ReturnType<typeof pitch>
export const balls=pitch(juggler,.857)
export const booth=pitch(puppets,.369)
export const wheel=pitch(grinder,-1.082)
export const wire=pitch(rope,-.643)
const view=(q:Pitch,name:string,x:number,z:number,h:number,detail:string)=>
  look(name,q.at(x,z),q.p,h,detail)
const lane=(q:Pitch,z:number)=>[q.at(-5.4,z),q.at(0,z),q.at(5.4,z)]
export const gadeliv:District={
  sites:[],
  visits:[
    view(balls,'Boldspilleren paa Nytorv',-1.308,7.411,2.438,
      'Watch for the long throw. Two balls wait in the performer’s hands while the third rises above the square. A travelling juggler is imagined on the market ground.'),
    view(booth,'Gaasen og Matrosen',.681,6.016,2.194,
      'The sailor has a fine new cap. The goose has other plans. This little comedy on Kongens Nytorv imagines the kind of glove-puppet booth familiar from Danish fairs.'),
    view(wheel,'Skjærsliberen',-3.718,2.651,1.281,
      'A travelling knife grinder takes the weight of his stone and treadle on a single wheel. Here he has stopped on the way round the ramparts to sharpen a blade.'),
    view(wire,'Paa Line i Kongens Have',5.917,7.351,2.136,
      'A balancing act on the lawn. Follow the wooden pole as the walker approaches the end of the rope. This rehearsal is imagined, as are all four street encounters.')
  ],
  passages:[lane(balls,6.382),lane(booth,6.816),lane(wheel,5.134),lane(wire,7.228)]
}
