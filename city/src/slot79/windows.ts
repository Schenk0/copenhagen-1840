import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {Hole} from '../palace/masonry'
import {glass,fanlight} from '../windows'
import type {YardWork} from '../wing'

// Ventilate the lower two-thirds of a cross window. The linen is gathered
// well inside the opening, with an opaque room beyond the reflected sky.
export function aired({body,trim}:YardWork,f:Frame,o:Hole,id:number,paint:number,t:number){
  const {x,y,w,h}=o,p=f.pos,half=w*.5,rail=y+h*2/3,head=y+h
  const l=x-half,r=x+half,depth=t-.384
  const wood=trim.wood,b=body.wood
  b.quad(0x261e1b,p(l,y,depth),p(l,head,depth),p(r,head,depth),p(r,y,depth))
  for(const a of [l,r])b.quad(0x453526,p(a,y,depth),p(a,head,depth),p(a,head,t),p(a,y,t))
  b.quad(0x614d39,p(l,y,t),p(l,y,depth),p(r,y,depth),p(r,y,t))
  b.box(paint,f,x,rail,t+.038,w,.116,.169)
  b.box(paint,f,x,y+.05,t+.042,w,.083,.156)
  b.box(paint,f,x,y+h*.5,t+.061,.119,h,.154)
  glass(body.panes,paint,id,p(l,rail,t),p(l,head,t),p(r,head,t),p(r,rail,t),fanlight)
  for(const v of [head-.041,(rail+head)*.5])wood.box(paint,f,x,v,t+.032,w,v>head-.1?.082:.033,.084)
  for(const s of sides){
    const hinge=x+s*(half-.056),low=y+.079,high=rail-.044,span=half-.106
    b.box(paint,f,hinge,y+h*.5,t+.048,.099,h,.173)
    wood.box(paint,f,x+s*half*.5,(head+rail)/2,t+.032,.031,head-rail,.079)
    const swing=1.145+.063*((id+s*2)%7)
    const leaf=along(f.point(hinge,t+.146),f.point(hinge-s*Math.cos(swing),t+.146+Math.sin(swing)))
    const q=leaf.pos
    // Reverse the right light to keep the reflective side facing the street.
    const a=s<0?0:span,c=span-a
    glass(body.panes,paint,id+s,q(a,low,0),q(a,high,0),q(c,high,0),q(c,low,0),fanlight)
    for(const v of [0,span/2,span])b.box(paint,leaf,v,(high+low)*.5,0,v===span/2?.031:.076,high-low,.067)
    for(let i=0;i<5;i++)b.box(paint,leaf,span*.5,low+i*(high-low)*.25,0,span,i%4?.032:.075,.064)
    rod(trim.iron,0x64513c,p(hinge-s*.388,low,t+.056),q(span*.82,low+.031,-s*.029),.014,5)
    // Seams converge at the tie before falling in folds on the stool.
    const curtain=(i:number,j:number)=>{
      const h0=(rail-y)*j*.25
      const spread=(j===1?.154:j===0?.261:.144+.106*j)*(.91+.102*s*Math.sin(id))
      return p(x+s*(half-.019-spread*i/7),y+h0,t-.198+.088*(i%2)+.052*Math.cos(j))
    }
    for(let i=0;i<7;i++)for(let j=0;j<4;j++)
      b.quad(i%2?0xc7ab85:0xe9d8b6,curtain(i,j),curtain(i+1,j),curtain(i+1,j+1),curtain(i,j+1))
  }
}
