import {along,dist,random,type P} from '../geometry'
import type {Work} from '../mason'
import {groundContact} from '../traffic'
import {barrier} from '../world'
import {north} from './site'

const stones=[0x9f907c,0x948674,0xa69783,0x7d7466,0x8e7b6c,0xb19880,0x81796e,0x988874]

// Fieldstones keep the toe of the grassy bank back from the kerb on
// the east side of the arch, as in the view looking out of the town.
export function retaining(w:Work){
  const r=random(18310610)
  const a=north.point(4.761,-36.632),b=north.point(58.483,-32.674)
  const f=along(a,b),length=dist(a,b)
  const ash=w.stone
  for(let i=0;i<4;i++){
    const bottom=.212*i-.082,end=length-i*1.665
    ash.box(0x584e42,f,end/2,bottom+.096,.948,end,.228,1.837)
    for(let start=.018;start<end;){
      const size=Math.min(.22+.55*r(),end-start)
      const mid=start+size*.5,y=bottom+.113
      const inset=.018*i-.064*r()
      const height=.18+.042*r()+(i===3?.091*r():0)
      const points:P[]=[
        [-.477,-.29],[-.273,-.481],[.317,-.489],[.458,-.354],
        [.477,.201],[.275,.509],[-.291,.461],[-.488,.304]
      ]
      const color=stones[Math.floor(r()*stones.length)]
      const front=points.map(([x,z])=>f.pos(mid+size*(x+.093*(r()-.5)),y+height*z,inset-.011))
      const back=points.map(([x,z])=>f.pos(mid+size*1.088*x,y+height*1.317*z,inset+.093))
      const face=f.pos(mid+(r()-.5)*size*.353,y,inset-.014-.029*r())
      for(let j=0;j<8;j++){
        const k=(j+1)%8
        ash.tri(color,front[j],face,front[k])
        ash.quad(color,front[j],front[k],back[k],back[j],.18,.076)
      }
      start+=size
    }
  }
  barrier([f.point(0,-.038),f.point(length,-.038)],'rail')
  for(let i=1.5;i<length;i+=3.14)groundContact(f.point(i,0),Math.atan2(f.dz,f.dx),3.369,.682,.539)
}
