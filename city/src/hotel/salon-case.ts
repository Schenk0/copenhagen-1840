import {sides} from '../mason'
import {raised,rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {brass,bronze} from './salon-decor'
import {baggage} from './salon-plan'
import {face,floor} from './site'

const leather=0x613627,strap=0x985333,lining=0xe0c7a6
const {sin,cos,PI}=Math

export function portmanteau({body,trim}:YardWork,cloth:Textiles){
  const {x,d,w,depth}=baggage
  const f=face(x,d,x+1,d),l=w*.5,h=depth*.5
  const p=(u:number,y:number,n:number)=>f.pos(u,floor+y,n)
  body.wood.box(leather,f,0,floor+.158,0,w,.316,depth)
  body.wood.box(0x714431,f,0,floor+.396,-h+.028,w,.199,.052)
  body.wood.box(0x784226,f,0,floor+.396,h-.028,w,.199,.052)
  for(const s of sides){
    body.wood.box(leather,f,s*(l-.027),floor+.392,0,.053,.204,depth)
    const u=s*.357
    body.wood.box(strap,f,u,floor+.248,h,.076,.495,.026)
    trim.iron.box(bronze,f,u,floor+.34,h+.024,.106,.086,.027)
    trim.wood.box(strap,f,u,floor+.34,h+.038,.073,.057,.013)
    rod(trim.iron,brass,p(u,.303,h+.04),p(u,.352,h+.058),.007)
    for(const z of [.054,.452]){
      raised(trim.iron,bronze,f,s*(l-.061),floor+z,h-.004,.127,.074,.026,.008)
      for(let i=0;i<10;i++)sphere(trim.iron,brass,f,s*(.064+.052*i),floor+z,h+.022,.007,5)
    }
  }
  raised(body.iron,brass,f,0,floor+.399,h,.128,.187,.022,.012)
  sphere(trim.iron,bronze,f,0,floor+.432,h+.031,.033)
  trim.iron.box(0x271c17,f,0,floor+.369,h+.023,.013,.028,.009)
  // The stays take the weight of the open lid. Its stamped corners
  // follow the hinge angle instead of standing vertically.
  const lid=(u:number,t:number,n=0)=>p(u,.489+.597*t,n-.279-.093*t)
  for(const v of [-.043,.011])body.wood.quad(leather,lid(-l,0,v),lid(l,0,v),lid(l,1,v),lid(-l,1,v))
  for(const t of [0,1])body.wood.quad(leather,lid(-l,t,-.043),lid(-l,t,.011),lid(l,t,.011),lid(l,t,-.043))
  cloth.patch(lining,15,12,[w-.114,.56],(u,t)=>lid((u-.5)*(w-.114),t*.848+.081,.021+.003*cos(31*u)*sin(t*PI)),2)
  for(const s of sides){
    body.wood.quad(leather,lid(l*s,0,.011),lid(l*s,1,.011),lid(l*s,1,-.043),lid(l*s,0,-.043))
    rod(trim.wood,strap,lid(s*.463,.079,.031),lid(-s*.463,.911,.031),.012,5)
    rod(trim.wood,strap,lid(s*.542,.507,.035),p(s*.529,.492,.162),.012,5)
    for(const t of [.064,.945])rod(trim.iron,bronze,lid(s*.529,t,.021),lid(s*.448,t,.021),.02)
  }
  // Folded shirts and a long woollen scarf caught over the front.
  cloth.cushion(0xe4d8c0,f,-.247,floor+.429,.016,.421,.172,.456)
  cloth.cushion(0xf6e6c6,f,-.247,floor+.548,.04,.439,.098,.421)
  cloth.cushion(0x394657,f,.239,floor+.461,-.018,.473,.226,.414)
  for(const s of sides){
    const u=-.247+s*.096
    trim.wood.tri(0xffefd7,p(-.247,.615,-.026),p(u,.595,.094),p(u,.599,-.067))
  }
  for(const n of [.016,.081,.146])sphere(trim.iron,0xd3cbbf,f,-.247,floor+.601,n,.009,6)
  const drape=(u:number,v:number)=>{
    const a=PI*.5*Math.min(1,Math.max(0,(v-.425)/.166))
    const fold=.021*sin(14*u+.87*v)+.008*cos(28*u-.73*v)
    return p(.211+.283*(u-.5)+.047*cos(v*5),.598-.103*(1-cos(a))+fold*cos(a)-.747*Math.max(0,v-.591),
      Math.min(v,.425)*1.007-.186+.117*sin(a)+fold*sin(a))
  }
  for(const [a,b,c] of [[0,.812,0x964333],[.812,.853,0xc3a377],[.853,.901,0x622b26],[.901,.949,0xd9bf83],[.949,1,0x783c31]]){
    cloth.patch(c,21,a===0?17:2,[.317,b-a],(u,v)=>drape(u,a+v*(b-a)))
  }
  for(let i=0;i<18;i++){
    const [x,y,z]=drape(i/17,1)
    rod(trim.wood,0xb88b54,[x,y,z],[x,y-.042-.013*sin(i),z],.004,4)
  }
}
