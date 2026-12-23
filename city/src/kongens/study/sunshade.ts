import {sides} from '../../mason'
import {rod} from '../../moulding'
import type {Textiles} from '../../nyhavn/lodging/textiles'
import {sphere} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {floor,front,light,pos,school} from './site'

const {cos,sin,PI}=Math
const walnut=0x5c3523,brass=0xc39853

export function shades({body,trim}:YardWork,cloth:Textiles){
  for(const i of [1,-1,4,5,6,7]){
    const {x}=light(i),d=front+.163,y=3.588
    const study=i>1
    const end=i===7
    const c=study?0x8e452c:0xdbbf8a
    const span=end?1.091:1.291
    const left=x-span,right=x+(end?.791:span)
    rod(body.wood,walnut,pos(left,y,d),pos(right,y,d),.029,12)
    for(const q of [left,right]){
      sphere(trim.iron,brass,school,q,y,-d,.051,9)
      rod(trim.iron,brass,pos(q,y,d),pos(q,y-.132,d-.197),.018,6)
    }
    for(const s of sides){
      if(end&&s===1)continue
      const tie=i===5&&s===-1||i===1&&s===1
      const tone=i===6||i===5?0x733727:c
      const width=tie?.926:i===7?.449:.623
      const start=x+s*(span-.123)
      for(let j=0;j<=8;j++)trim.iron.post(brass,school.point(start-s*j*width/8,-d),y-.089,y+.01,.013)
      const at=(u:number,v:number)=>{
        const billow=.491-.481*cos(v*PI*1.738),fold=42.49*u+.513*i+.361*v*cos(13*u+2.86*v)
        const drag=tie?-.118:.275*billow
        const reach=width*(1-.37*billow)*u
        const q=start+s*(drag-reach+.017*cos(fold)+.011*v*sin(fold))
        const b=d+.037+.073*cos(fold)+.019*sin(fold*2)+.052*billow+.066*v*v
        const h=y-.042-(y-floor-.066)*v+.031*sin(fold)*v*v+.027*sin(u*PI)
        return pos(q,h,b)
      }
      cloth.patch(tone,46,22,[width*1.5,3.257],at,0,tie?.14:.94)
      if(!tie)for(let k=0;k<2;k++){
        const v=.586+k*.02,a=at(.5,v)
        for(let j=1;j<=16;j++){
          const loop=(q:number)=>school.pos(start+s*(.262-.337*width+(.381*width+.02)*cos(q*PI/8)),
            a[1]+.05*cos(q*PI/8),-.979-.136*sin(q*PI/8))
          rod(trim.wood,0xaa8750,loop(j-1),loop(j),.014,6)
        }
      }
    }
  }
}
