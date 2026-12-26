import {box} from '../gammelholm/layout'
import type {Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {oak,pine,tar} from '../udenfor/rural'
import type {YardWork} from '../wing'
import {prop} from '../world'

const {sin,PI}=Math

// Six poles and a ridge rope. Near the grass the canvas hangs slack.
// A shorter skirt turns the same cut of cloth into a viewing shade.
export function shelter(w:YardWork,f:Frame,a:number,b:number,h:number,edge:number,base:number,trim:number){
  const fabric=new MarketCloth(),p=f.pos
  const support=w.body.wood
  for(const s of sides){
    const c=a*s
    for(const n of [0,b,-b]){
      const high=n?edge:h
      const u=n?c:c*.979
      support.post(tar,f.point(u,n),-.12,high+.236,.08,.063,7)
      prop(box(f,u,n,.149,.158))
    }
    for(const t of sides){
      rod(support,pine,p(c*.979,h,0),p(c,edge,b*t),.052)
      const n=(b+1.34)*t,x=c+1.122*s
      rod(w.trim.wood,tar,p(x,.285,n),p(c,edge+.014,b*t),.022,5)
      support.post(oak,f.point(x,n),0,.365,.061,.041,6)
      prop(box(f,x,n,.111,.111))
    }
    rod(support,oak,p(a,edge,b*s),p(-a,edge,b*s),.051)
    for(let i=0;i<7;i++){
      const colour=i===1||i===5?trim:base
      fabric.patch(7,12,a*2/7,{field:colour,trim,braid:0},(u,v)=>{
        const x=(i+u)/7,wind=sin(PI*x)*sin(PI*v)
        const y=h+(edge-h)*v-.267*wind-.057*sin(PI*u)*v
        return {p:p((x-.5)*a*2,y,s*(v*b+.048*sin(PI*u)*wind)),
          grain:[x*2*a,v*b],slack:.841*wind,hem:.941}
      })
      if(edge>1.3)fabric.patch(7,2,a*2/7,{field:colour,trim,braid:0},(u,v)=>{
        const x=(i+u)/7
        return {p:p((x-.5)*a*2,edge-.057*sin(PI*u)-.258*v,b*s+.04*sin(PI*u)*v),
          grain:[x*a*2,.24*v],slack:.41*v,hem:.241}
      })
    }
    if(edge<1)prop(box(f,0,s*b,2*a-.239,.149))
  }
  rod(support,tar,p(-a,h,0),p(a,h,0),.087)
  fabric.mesh(w.body.group)
}
