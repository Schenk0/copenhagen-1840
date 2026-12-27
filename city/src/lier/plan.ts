import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,lot]=numberedHouses[601]
if(key!=='Nørre:223'||lot.length!==5)throw Error('Missing Lier houses on Nørrevold')
const [a,b,c,d,e]=lot
export const front=along(a,b),width=dist(a,b)
const {point}=front
const [l,m]=position(front,e),[r,v]=position(front,d)
export const back=(u:number)=>point(u,m+(v-m)*(u-l)/(r-l))

// Project the 1860 division onto the earlier street line. Keep the
// clipped corner and the small skew at the back of the old property.
export const seam=position(front,[-725.19,-204.20])[0]
export const tall={letter:'B',start:0,end:seam,bays:12,head:3.56,half:1.381,eave:17.898}
export const small={letter:'A',start:seam,end:width,bays:10,head:3.214,half:1.128,eave:10.969}
export type House=typeof tall
export const houses=[tall,small]
export const lots={a,b,c,d,e}
export const middle=(home:House)=>(home.start+home.end)*.5
export const centre=point(seam,-4.75)
export const master=point(15.921,.707),pupil=point(17.068,.975)
export const pump=31.937

const u=middle(tall),w=middle(small)
const bl=u-tall.half,br=u+tall.half,al=w-small.half,ar=w+small.half
const standing=(p:P)=>{
  const [x,n]=position(front,p)
  return [point(x-.206,n-.203),point(x+.206,n-.203),point(x+.206,n+.203),point(x-.206,n+.203)]
}
const footprints=[
  [a,point(bl,0),back(bl),e],
  [point(br,0),point(al,0),back(al),back(br)],
  [point(ar,0),b,c,d,back(ar)],
  standing(master),standing(pupil)
]
function blocked(p:P,y:number){
  if(y<2.58||p[0]<-741||p[0]>-705||p[1]<-221||p[1]>-173)return
  const [x,n]=position(front,p)
  if(n< -12.37||n>.161)return
  for(const home of houses)if(Math.abs(x-middle(home))<home.half+.14&&y>home.head-.388)return true
}

const across=point(50.12,19.16),lesson=point(14.75,5.386),court=point(38.814,-17.847)
const passage=[lesson,point(u,1.719),point(u,-13.64),point(26.472,-13.687),
  point(30.129,-14.541),court,point(w,-14.726),point(w,3.719)]
export const lier:District={
  sites:[{name:'Liers Huse',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Liers Huse',across,point(32.56,0),8.916,
      'A furrier, Heinrich Lier, had these houses built on a former garden. When the plot was divided in 1836, each half kept the number 223. Count five storeys of dark red brick and white plaster, then just three on the yellow house with its pale green base.'),
    look('Nørrevold 223 B',lesson,point(17.653,.411),1.56,
      'Look for the row of leaves above the gate. The directory puts Nissen, a teacher at Metropolitanskolen, at this address. The lesson at the door is imagined. Walk through and turn left in the yard.'),
    look('Gaarden paa Nørrevold',court,point(31.341,-12.482),2.174,
      'Windows face each other across a sliver of daylight. Beyond the washing, take the second passage back to the rampart. This arrangement of the yards and the pump is a reconstruction.')
  ],
  passages:[passage,[across,lesson]],blocked
}
