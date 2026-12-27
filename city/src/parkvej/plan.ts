import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,lot]=numberedHouses[3085]
if(key!=='Sankt Annæ Vester:6')throw Error('Missing Gothersgade No. 6')
export const [a,b,c,d]=lot
export const axis=along(a,b),width=dist(a,b)
export const point=(x:number,depth:number)=>axis.point(x,-depth)
export const gate={x:1.992,w:3.156,h:3.717,rise:.897,depth:11.663}
export const centre=point(width*.5,5.72)

// The old carriage line is 1.28 m from the party wall. Leave it clear,
// including the turn between the existing drying ground and market shed.
const edge=gate.w*.5,left=gate.x-edge,right=gate.x+edge
const [u,s]=position(axis,d),[v,t]=position(axis,c)
const rear=(x:number)=>axis.point(x,s+(t-s)*(x-u)/(v-u))
export const axle=point(12.931,20.231)
// Local to the action, +X is to the spectator's right and +Z towards them.
export const smithy=along(axle,point(12.931,19.231))
export const at=(x:number,z:number)=>smithy.point(-x,z)
export const hearth=at(-1.57,-.275),pump=at(-2.614,-.593)
export const parkFires=[{start:smithy.pos(1.591,6.854,-.839),size:.209,power:.808,phase:.295,length:10.648,height:5.511,heading:-.381}]
export const shed={half:3.337,front:.788,back:-4.361,high:3.532}
const {half,front,back}=shed
const street=point(-1.948,-9.817),view=at(.669,3.047),side=at(-2.827,2.526)
const corner=point(6.915,17.314)
export const parkvej:District={
  sites:[
    {name:'Gothersgade No. 6',x:centre[0],z:centre[1],omit:[key],footprints:[
      [a,point(left,0),rear(left),d],[b,c,rear(right),point(right,0)]
    ]},
    {name:'Hjulbeslaget',x:axle[0],z:axle[1],omit:[],footprints:[
      [at(-half,front),at(half,front),at(half,back),at(-half,back)]
    ]}
  ],
  visits:[
    look('Gothersgade No. 6',street,point(6.871,0),4.297,
      'Follow the wheel over the arch through the carriage gate. The 1840 directory puts Jacobsen, a master smith, and Bergmann, a wheelwright’s widow, at this address. A carter owned the property in 1806. The painted sign and the working yard are imagined.'),
    look('Hjulbeslaget',view,at(-1.131,-.024),1.138,
      'Watch for the three blows. A short strip of iron goes on hot, then the wheel turns to plunge the wood and iron into water. Six curved strips can protect the whole rim. This reconstruction shows an older way to shoe a wheel.'),
    look('Blæsebælgen',side,at(-2.671,-.676),1.481,
      'The long lever opens the folds of a leather bellows. Follow the air along the pipe to the heart of the fire. The crew and their tools illustrate one way a smith might work here.')
  ],
  passages:[
    [street,point(gate.x,-2.337),point(gate.x,15.751),point(3.21,17.137),corner,view],
    [view,side]
  ],
  blocked(p:P,y:number){
    if(y<2.564||p[0]<166||p[0]>178||p[1]<-566||p[1]>-551)return
    const [x,n]=position(axis,p),q=(x-gate.x)/edge
    if(n<.191&&n> -gate.depth-.152&&Math.abs(q)<1&&
      y>gate.h-.142-gate.rise*(1-Math.sqrt(1-q*q)))return true
  }
}
