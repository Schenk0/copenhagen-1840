import {foundations,type Wing} from '../courts'
import type {District} from '../district'
import {along,dist,type P} from '../geometry'
import {look,position} from '../gates/site'
import {numberedHouses} from '../properties'

const [key,main]=numberedHouses[198]
const [parcel,low]=numberedHouses[199]
if(key!=='Snarens:135'||key!==parcel||main.length!==9||low.length!==6)
  throw Error('Missing turn at Vimmelskaftet')

const [a,b,c,d,e,f,g,h,i]=main
const [l,m,n,o,q,r]=low
export const front=along(a,b),length=dist(a,b)
export const side=along(g,h),span=dist(g,h)
export const wing:Wing={p:[l,m,n,o],gate:[2.093,4.237,2.553]}
export const plan={a,b,c,d,e,f,g,h,i,l,m,n,o,q,r}

// Fit a quarter ellipse to the two ends of the bevel on the survey.
// The shop door and the three pairs of windows above it share a chord.
const [start,top]=position(front,f),[end,bottom]=position(front,g)
const curve=(t:number)=>front.point(
  start+(end-start)*Math.sin(t*Math.PI/2),bottom+(top-bottom)*Math.cos(t*Math.PI/2))
export const bend=[0,.062,.124,.186,.248,.31,.69,.752,.814,.876,.938,1].map(curve)
export const port=along(l,m),rear=along(o,n)
const from=port.point(2.093,2.08),to=rear.point(4.237,-2.613)
const court=front.point(11.706,-15.663)
const down=front.point(48.418,-3.517),view=front.point(33.1,4.163)
const way=[from,port.point(2.093,-1.7),rear.point(4.237,1.67),to,court]

function blocked(p:P,y:number){
  if(y<2.45||p[0]<-271||p[0]>-255||p[1]<-94||p[1]>-78)return
  const [x,z]=position(port,p)
  return x>0&&x<4.2&&z<.13&&z> -10.11
}
export const tutein:District={
  sites:[{name:'Tuteins Gaard',x:h[0],z:h[1],omit:[key],
    footprints:[[a,b,c,d,e,...bend,h,i],...foundations(wing),[q,r,l,o]]}],
  visits:[
    look('Vimmelskaftet',down,front.point(23.484,-.586),8.052,
      'The street bends between two markets. Ahead is a house with a rounded corner. In a watercolour from about 1840, H. G. F. Holm looked down this same stretch of street.'),
    look('Tuteins Gaard',view,front.point(24.3,-3.83),2.726,
      'Notice how the order of tall pilasters stops short of the turn. Fr. Tutein & Comp. and the Prussian consulate are listed at No. 135. The low door on the curve belongs to the street below their rooms.'),
    look('Portene i Badstuestræde',front.point(30.41,-15.58),rear.point(4.237,0),2.765,
      'The high street house gives way to a low building with two arched gates. Step inside the open gate and turn to your right as you reach the light.'),
    look('Bag Pakhusporten',court,front.point(13.3,-13.063),1.461,
      'Two gates show in an old view of Badstuestræde. Here one stands open. The passage, the cargo and this glimpse of the merchant’s day are imagined.')
  ],passages:[way],blocked
}
