import {resident} from '../crowd'
import {promenade} from '../company'
import {company,winding,linden} from './strolls'
import {pt,outline} from './site'

export function outings(){
  const direction=(u:number,n:number,x:number,z:number)=>{
    const a=pt(u,n),b=pt(x,z)
    return Math.atan2(b[0]-a[0],b[1]-a[1])
  }
  // Visitors on the curving walk, a child by the trees and a pair
  // stopping to admire the old bronzes at the end of the bridge.
  const [a,b,c,d,e,f,g,h]=company
  resident(pt(...a),direction(...a,...b)+.241,8,'watch')
  resident(pt(...b),direction(...b,...a)-.041,19,'greet')
  resident(pt(...c),direction(...c,...b)-.244,10,'talk')
  resident(pt(...d),direction(...d,...e)-.741,5,'watch')
  resident(pt(...e),direction(...e,...d)+.72,24,'talk')
  resident(pt(...f),direction(...f,...g)+.069,2,'talk')
  resident(pt(...g),direction(...g,...f)+.554,6,'watch')
  resident(pt(...h),direction(...h,...f)-.972,19,'watch')
  promenade(winding,159,[
    {at:28.11,clothes:[2,10],pause:[70.83,6.12]},
    {at:62.593,clothes:[24]},
    {at:91.779,clothes:[5,9]},
    {at:132.427,clothes:[8]},
    {at:167.215,clothes:[3,17]}
  ])
  promenade(linden,529,[
    {at:3.021,clothes:[24,5]},{at:47,clothes:[10],pause:[51,6.233]},
    {at:85,clothes:[2,9]},{at:148,clothes:[5]},
    {at:197,clothes:[24,10]},{at:285,clothes:[8,17]},{at:343,clothes:[2,6]},
    {at:381,clothes:[3]},{at:422,clothes:[10,24]},{at:502,clothes:[2]}
  ])

  // The sentry under the outer gate appears in both Hansen’s print
  // and a later stereo view from the rampart.
  resident(pt(-86.765,9.951),direction(-86.765,9.951,-91,8.86),12,'sentry')
  resident(pt(-80.859,14.518),direction(-80.859,14.518,-79.932,13.775),13,'talk')
  resident(pt(-79.932,13.775),direction(-79.932,13.775,-80.859,14.518)+.213,8,'watch')
  promenade(outline([-72.543,9.018],[-64.012,8.445],[-49,7.952],[-41.854,7.055],[-38.87,4.642],
    [-41.282,2.14],[-46,1.599],[-57,4.964],[-66.722,6.663],[-74.221,7.435],[-75.735,8.673]),82,[
    {at:3.64,clothes:[2,10],pause:[31.377,9.54]},
    {at:48.6,clothes:[13]}
  ])

  // Two small formations at rest, as in Zeuthen’s view of the parade.
  for(const [x,n,ranks]of [[-28.68,-153,2],[9.391,-104.272,1]]){
    const facing=direction(x,n,x-5,n+.17)
    for(let i=0;i<ranks;i++)for(let k=-2;k<=2;k++)
      resident(pt(x+i*1.466-.024*k,n+k*1.155+i*.043),facing+.015*k,(k+i)%2?12:13,'sentry')
    resident(pt(x-3.526,n+1.062),facing+Math.PI-.158,12,'sentry')
  }
}
