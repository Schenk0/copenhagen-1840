import type {Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {YardWork} from '../wing'

const iron=0x332f29,copper=0x6a5942,brass=0xb08545

// Four panes held by a wrought-iron cage, an oil cup and a vented cap.
// A long curled strap brings the light clear of the masonry.
export function lantern({body,trim}:YardWork,f:Frame,x:number,y:number,n:number,size:number){
  const p=(u:number,h:number,z:number)=>f.pos(x+u*size,y+h*size,n+z*size)
  body.iron.box(iron,f,x,y-.276*size,.096,.135*size,.692*size,.136)
  rod(body.iron,iron,f.pos(x,y-.05*size,.126),p(0,-.05,0),.032*size,7)
  const scroll=(i:number)=>{
    const a=3.77*i/12,r=Math.exp(-.287*a)
    return f.pos(x,y+size*(-.582+.318*r*Math.sin(a)),.141+.312*(1-r*Math.cos(a)))
  }
  for(let i=0;i<12;i++)rod(trim.iron,iron,scroll(i),scroll(i+1),.019*size)
  rod(body.iron,iron,f.pos(x,y-.57*size,.129),p(0,-.056,-.125),.023*size)
  const foot=f.point(x,n)
  body.iron.post(copper,foot,y-.127*size,y,.087*size,.184*size,8)
  const glass=body.get('crownGlass')
  for(const s of sides)for(const e of sides){
    const base=p(.133*s,0,.133*e),high=p(.223*s,.529,.223*e)
    rod(body.iron,iron,base,high,.022*size)
    const a=e===s?-s:s,b=e===s?e:-e
    const l=p(.133*a,0,.133*b),r=p(.223*a,.529,.223*b)
    rod(trim.iron,brass,base,l,.021*size)
    glass.quad(0xdcdaba,base,high,r,l)
    const cap=p(.264*s,.556,.264*e),tip=p(.069*s,.729,.069*e)
    trim.iron.quad(copper,cap,tip,p(.069*a,.729,.069*b),p(.264*a,.556,.264*b))
    rod(body.iron,iron,cap,p(.264*a,.556,.264*b),.032*size)
    rod(trim.iron,iron,cap,tip,.011*size)
  }
  body.iron.post(iron,foot,y+.71*size,y+.799*size,.079*size,.071*size,8)
  trim.iron.post(brass,foot,y+.794*size,y+.881*size,.095*size,.011*size,8)
  trim.iron.post(brass,foot,y,y+.121*size,.059*size,.081*size,9)
  trim.get('whitewash').post(0xe4c592,foot,y+.113*size,y+.297*size,.043*size,.031*size,8)
}
