import {along,type Frame} from '../../geometry'
import {sides,wall} from '../../mason'
import {rod} from '../../moulding'
import type {Hole} from '../../palace/masonry'
import {glass,fanlight} from '../../windows'
import type {YardWork} from '../../wing'

// These are the lower, side-hung lights of a cross window. With the
// lights ajar a glimpse of linen hangs beyond the dark reveal.
export function morning(work:YardWork,f:Frame,o:Hole,id:number,paint:number){
  const {body,trim}=work
  const p=f.pos,{x,y,w,h}=o
  const head=y+h,bar=y+.659*h
  const l=x-w*.5,r=x+w*.5,n=-.164
  glass(body.panes,paint,id,p(l,bar,n),p(l,head,n),p(r,head,n),p(r,bar,n),fanlight)
  for(const u of [l+w*.25,r-w*.25])trim.wood.box(paint,f,u,(bar+head)*.5,n+.013,.033,head-bar,.059)
  trim.wood.box(paint,f,x,(head+bar)*.5,n+.014,w,.037,.057)
  const inner=body.get('whitewash')
  wall(inner,0x2d241d,f,l,r,y,bar,-.923)
  for(const u of [l,r])inner.quad(0x736047,p(u,y,-.217),p(u,bar,-.217),p(u,bar,-.923),p(u,y,-.923))
  for(const v of [y,bar])inner.quad(0x857359,p(l,v,-.226),p(r,v,-.226),p(r,v,-.923),p(l,v,-.923))
  const curtain=id%5===1?0x758070:id%5===3?0xab9b82:0xe4ddca
  const a=.192+(id%7)*.043
  for(const s of sides){
    const hinge=x+s*(w*.5-.021)
    const b=(id%11===5||s===((id%3)?1:-1))?0:1.021+id%7*.116
    const width=w*.449
    const leaf=along(f.point(hinge,n+.088),f.point(hinge-s*width*Math.cos(b),n+.088+width*Math.sin(b)))
    const q=leaf.pos
    glass(body.panes,paint,id+31,q(0,y+.045,0),q(0,bar-.048,0),q(width,bar-.048,0),q(width,y+.045,0),fanlight)
    for(const u of [0,width*.5,width])trim.wood.box(paint,leaf,u,(bar+y)*.5,0,u===width*.5?.036:.058,bar-y,.067)
    for(let i=0;i<5;i++){
      const v=y+.046+i*(bar-y-.092)*.25
      trim.wood.box(paint,leaf,width*.5,v,0,width,i===0||i===4?.057:.027,.057)
    }
    if(b)rod(trim.iron,0x39362f,q(width*.54,y+.143,.027),p(hinge-s*.108,y+.145,n),.011,5)
    const fold=(u:number,t:number)=>{
      const sweep=a*(1+.314*Math.cos(4.31*t+.8))
      return p(hinge-s*u*sweep,y+.057+t*(bar-y-.057)+.019*Math.sin(u*19),
        -.47+.062*Math.cos(u*21+t*.897)+.116*(1-t)*(1-t))
    }
    for(let i=1;i<=16;i++)for(let j=1;j<=4;j++){
      inner.quad(curtain,fold((i-1)/16,j/4),fold(i/16,j/4),fold(i/16,(j-1)/4),fold((i-1)/16,(j-1)/4))
    }
  }
}
