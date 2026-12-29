import {lights} from '../facade'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {vaertshuus} from '../shopfront'
import {sphere} from '../trinity/carving'
import {table} from './plan'

const {f,bay,pitch,base}=vaertshuus
const {cos,sin,PI}=Math
const flax=0xffefcf,red=0xad503d,brass=0xc7964c

// Keep the part bearing the bread flat. The loose end turns over the
// bench side of the table, with a little more length at one corner.
function breadCloth(cloth:Textiles){
  const edge=table.n-table.depth/2,y=table.top+.005
  const fold=(u:number)=>sin(28*u+.38)+.42*cos(15*u)
  const left=1.746,width=.749
  cloth.patch(flax,24,10,[width,.812],(u,v)=>{
    const x=left+u*width-.031*(1-v)
    const crease=fold(u)*(.001+.002*v**5)+.001*sin(15*u-23*v)
    return f.pos(x,y+crease,edge+.789*(1-v)+.039*(u-.5)*(1-v))
  },1)
  cloth.patch(flax,24,8,[width,.255],(u,v)=>{
    const fall=v*(.206+.091*u+.018*sin(8*u)-.007*fold(u))
    const n=edge-.023*sin(v*PI*.73)-v*(.041+.036*fold(u))
    return f.pos(left+u*width+.031*v*sin(8*u),y-fall+fold(u)*.003+.001*sin(15*u-23),n)
  },1,.076)
}

// A narrow draw on the outer side of each light. The inner panes stay
// clear above the customers, and the two gathers fall at different heights.
export function linen(b:Work){
  const cloth=new Textiles()
  breadCloth(cloth)
  const {y,head}=lights(base,pitch,0,3)
  const bar=head+.056
  for(const s of sides){
    const x=bay+s*1.704
    const spread=(v:number)=>.102+1.204*(v-.684)**2
    const point=(u:number,v:number)=>{
      const a=9*PI*u+.73*sin(5*v+s*.54)+.5*sin(3*v+6*u)
      const wave=cos(a)*(.034+.013*cos(6*v))+.007*sin(2*a+.41*v)
      const z=-.486+wave-.021*sin(PI*v)
      const hem=head-y-.069+s*.032
      return f.pos(x+s*(.036-u*spread(v)),bar-.008-v*hem+.021*v*sin(a-.31),z)
    }
    const at=bay+s*bay*.5
    rod(b.wood,0x68442d,f.pos(at-.766,bar,-.483),f.pos(at+.766,bar,-.483),.018,8)
    for(const k of sides){
      const u=at+k*.754
      rod(b.iron,brass,f.pos(u,bar,-.336),f.pos(u,bar,-.491),.013)
      sphere(b.wood,0x9b6239,f,at+k*.776,bar,-.483,.037)
    }
    cloth.patch(flax,32,18,[.71,1.926],point,0,.37)
    const tie=.663
    cloth.patch(red,12,2,[.136,.056],(u,v)=>{
      const [a,h,z]=point(u,tie+.028*v)
      return [a,h,z-.04]
    })
    for(const k of [0,1]){
      const [a,h,z]=point(k,tie)
      rod(b.wood,red,[a,h,z-.04],f.pos(x,h,-.358),.018)
    }
  }
  cloth.finish(b.group)
  const put=dress(f)
  put('ewer',.91,y+.006,-.364,-.706,.903)
  put('posy',.91,y+.189,-.364,1.317,.939)
}
