import type {Group} from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {Yard,floor,stand} from '../faelled/yard'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {ash,block,cargo,oak,seat} from '../stadsgrav/kit'
import {sphere} from '../trinity/carving'
import {shade as f,shore} from './site'

const {PI,sin,cos}=Math
function parasol(w:Yard,x:number,n:number){
  const y=floor(f,x,n)
  const pole=f.point(x,n)
  w.body.wood.post(oak,pole,y-.052,y+3.323,.038,.033)
  block(f,x,n,.136,.136)
  const at=(a:number,t:number,v=0)=>{
    const d=t*2.206
    return f.pos(x+d*cos(a),y+3.221-.917*t*t-.242*v,n+d*sin(a))
  }
  for(let i=0;i<12;i++){
    const c=i%2?0x405e60:0xd9bf83
    const a=PI*i/6
    const spec={field:c,trim:0xcd9a4f,braid:2}
    w.cloth.patch(4,5,1.14,spec,(u,v)=>{
      const t=v*.999+.001
      return {p:at(a+u*PI/6,t),grain:[1.14*u*t,v*2.219],slack:.166*t,hem:t*2.219}
    })
    w.cloth.patch(6,2,1.14,spec,(u,v)=>{
      return {p:at(a+u*PI/6,1,v*(.52+.48*sin(u*PI))),grain:[1.14*u,v*.242],slack:v*.662,hem:v*.242}
    })
    for(let j=0;j<4;j++)rod(w.trim.wood,ash,at(a,j/4,.127),at(a,(j+1)/4,.127),.019)
    rod(w.trim.wood,ash,f.pos(x,y+2.661,n),at(a,.486,.134),.018)
  }
  sphere(w.body.iron,0xae8b43,f,x,y+3.371,n,.094,8,.139)
}

export function promenadeByWater(parent:Group){
  const w=new Yard()
  const put=dress(f)
  parasol(w,.083,-.934)
  for(const s of sides){
    const u=s*.648
    const h=cargo(f,'table',u,0,0,1.094)
    put('pitcher',u-.307,h,-.073,.28)
    put(s<0?'rye':'cheese',u+.177,h,-.016,-.342)
    put('flagon',u-.13,h,.196,.411)
    seat(w,f,s*6.177,.373)
    for(let j=0;j<15;j++){
      const x=s*(4.023+.524*j),n=-1.396-.421*cos(j)
      leafy(w.body,f,x,n,floor(f,x,n),1.187,.97+.386*sin(j),0xafbb76)
    }
  }
  cargo(f,'barrelBasket',1.734,-.07,.037)
  cargo(f,'sack',1.477,-.783)
  cargo(f,'cask',-1.742,-.281,.068)
  stand(f,-.649,-.884,-.716,.896,7,'sell')
  stand(f,.623,.913,.316,-.138,2,'browse')
  stand(f,-.629,1.311,.116,.742,11,'tend')
  stand(f,-6.644,.346,-6.436,1.207,10,'sell')
  stand(f,-5.231,1.456,-6.373,.524,2,'talk')
  stand(f,-5.547,1.994,-5.949,.247,19,'watch')
  stand(f,6.937,1.829,7.63,9.33,5,'watch')
  finishDomestic(w.body)
  w.finish(parent,'Under Træerne',f,266)
  const points=[18,42,81,138,169,194]
  const line=[...points.map(u=>shore.point(u,-.789)),...points.reverse().map(u=>shore.point(u,.718))]
  promenade(line,347,[{at:4,clothes:[2,7]},{at:74,clothes:[11]},{at:132,clothes:[10,5]},
    {at:197,clothes:[3]},{at:245,clothes:[2,19]},{at:327,clothes:[8]}])
}
