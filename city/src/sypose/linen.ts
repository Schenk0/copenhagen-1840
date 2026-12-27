import type {Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,floor,lane,room} from './plan'
import {walnut} from './room'
import {corners,lights} from './street'

const {cos,sin,PI}=Math
const flax=0xfff0d7,madder=0x9b4831

function linen(work:YardWork,cloth:Textiles,f:Frame,x:number,depth:number,open:boolean){
  const y=2.866,n=-depth-.198,p=f.pos
  rod(work.body.wood,walnut,p(x-.815,y,n),p(x+.815,y,n),.016,8)
  for(const s of sides){
    rod(work.trim.iron,brass,p(x+s*.731,y,n),p(x+s*.731,y,-depth),.013,7)
    sphere(work.trim.wood,walnut,f,x+s*.833,y,n,.038,9)
    // A draught from the open leaf catches one loose side of the linen.
    // The tight pleats at the rail open gradually towards the hem.
    const free=open&&s<0
    const fold=(u:number,v:number)=>{
      const theta=u*PI*8.331+.453*sin(v*4.178)
      const spread=free?.391+.103*v:.163+.874*(v-.66)**2
      const lift=free?.128*v*v*sin(PI*u)+.084*v:0
      const drop=free?1.856:1.817
      const bow=free?.243*v*v+.059*sin(6.81*v):.061*sin(v*5.79)
      const d=bow+(.038+.029*v)*sin(theta)+.017*cos(2*theta+.741*v)
      return p(x+s*(.707-u*spread+.014*sin(3*theta)),y-.034-drop*v+lift+.026*v*cos(theta),n-d)
    }
    cloth.patch(flax,24,16,[.778,1.882],fold,0,free?3.481:.648)
    for(let i=0;i<5;i++){
      const a=fold(i*.25,0)
      rod(work.trim.iron,brass,[a[0],y+.012,a[2]],a,.008,6)
    }
  }
}

export function drapes(work:YardWork,cloth:Textiles){
  for(const [f,d,w] of [[axis,room.front,lights],[lane,room.side,corners]] as const){
    for(const [i,o] of w.entries())linen(work,cloth,f,o.x,d,i===1)
  }
  const rug=(a:number,b:number)=>axis.pos(5.177+a*3.176,floor+.008+.004*sin(b*17)*cos(a*49),-3.604-b*1.548)
  cloth.patch(0xd0a571,21,14,[3.172,1.546],rug,1)
  for(const v of [.059,.095,.898,.936]){
    cloth.patch(madder,21,1,[3.172,.023],(u,t)=>{
      const [x,y,z]=rug(u,v+t*.013)
      return [x,y+.004,z]
    })
  }
}
