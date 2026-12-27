import {along} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import type {YardWork} from '../wing'
import {axis,floor,point,pos,room} from './plan'

const {sin,cos,PI}=Math
const walnut=0x5c3324,cherry=0x884a2b

// A drawn-back pair of curtains and a separate, fringed swag over
// the open casement. Keep the two lower panes entirely clear of cloth.
export function curtains({body,trim}:YardWork,cloth:Textiles){
  const y=floor+2.656,d=.566
  const coral=0xcb6850,pink=0xe48973
  rod(body.wood,walnut,pos(.338,y,d),pos(4.846,y,d),.023,9)
  for(const x of [.397,1.817,3.548,4.782]){
    rod(trim.iron,brass,pos(x,y,.414),pos(x,y,d+.046),.022,8)
    trim.iron.post(brass,point(x,d+.046),y-.043,y+.038,.039,.037,9)
  }
  cloth.patch(coral,104,5,[4.354,.22],(u,v)=>{
    const a=44*PI*u+.436*sin(u*13+v)
    return pos(.415+4.354*u,y-.211*v+.009*sin(a),d+.023*cos(a))
  })
  const swag=(u:number,v:number)=>{
    const bow=sin(PI*u)
    return pos(1.817+1.732*u,y-.052-.251*bow-v*(.037+.242*bow),
      d+.087+bow*(.041+.029*sin(15.7*v+bow)))
  }
  cloth.patch(pink,31,16,[1.732,.371],swag,0,.181)
  for(let i=1;i<23;i++){
    const [x,t,z]=swag(i/23,1)
    rod(trim.wood,brass,[x,t,z],[x,t-.056,z],.005,4)
    trim.wood.post(0xd0a466,[x,z],t-.093,t-.044,.013,.004,6)
  }
  for(const s of sides){
    const x=s>0?4.706:.495
    cloth.patch(s<0?pink:0xdb7960,36,23,[1.037,2.094],(u,v)=>{
      const a=9*PI*u+.489*sin(4*v)
      const spread=.131+1.793*(v-.724)**2
      const fold=cos(a)*(.024+.008*sin(v*7))+.009*sin(2*a+.41*v)
      return pos(x-s*(u*spread-.059),y-.021-2.118*v+.023*v*sin(a-.31),
        d+.054+.051*sin(PI*v*1.374)+fold)
    },0,.813)
    const h=y-1.534
    trim.iron.box(0xc39556,axis,x,h,-.628,.163,.055,.036)
    for(const z of [-1,1]){
      rod(trim.iron,brass,pos(x+z*.074,h,.633),pos(x+z*.067,h,.48),.013,7)
    }
    const end=point(x-s*.077,.654)
    rod(trim.wood,brass,pos(x-s*.062,h,.631),pos(x-s*.077,h-.136,.654),.008)
    trim.wood.post(0xd2a46a,end,h-.234,h-.126,.039,.009,9)
  }
}

export const settee=along(point(room.right,2.665),point(room.right,1.312))

export function settle({body,trim}:YardWork,cloth:Textiles){
  const f=settee,green=0x345c54
  body.wood.box(walnut,f,0,floor+.281,.375,2.012,.154,.578)
  body.wood.box(cherry,f,0,floor+.344,.669,1.964,.039,.039)
  body.wood.box(cherry,f,0,floor+.669,.074,2.017,.691,.068)
  trim.iron.box(brass,f,0,floor+.258,.668,1.886,.009,.012)
  cloth.cushion(green,f,0,floor+.451,.397,1.795,.204,.552)
  cloth.cushion(0x44655b,f,0,floor+.717,.18,1.791,.533,.142,-.139)
  cloth.cushion(0xe4c89e,f,-.63,floor+.704,.34,.437,.393,.181,-.419,2)
  for(const s of sides){
    const u=s*.951
    for(const n of [.152,.604]){
      const foot=f.point(u,n)
      body.wood.post(cherry,foot,floor+.029,floor+.243,.039,.066,9)
      trim.iron.post(brass,foot,floor,floor+.043,.042,.044,9)
    }
    body.wood.box(cherry,f,u,floor+.517,.348,.113,.391,.582)
    rod(body.wood,walnut,f.pos(u,floor+.724,.033),f.pos(u,floor+.724,.649),.089,12)
    rod(trim.iron,brass,f.pos(u,floor+.724,.644),f.pos(u,floor+.724,.668),.071,12)
    const ring=(i:number,r:number,n:number)=>f.pos(u+r*cos(i*PI/6),floor+.724+r*sin(i*PI/6),n)
    for(let i=0;i<12;i++){
      trim.wood.quad(cherry,ring(i,.089,.649),ring(i+1,.089,.649),ring(i+1,.068,.663),ring(i,.068,.663))
      trim.wood.tri(walnut,ring(i,.071,.668),ring(i+1,.071,.668),ring(i,0,.683))
    }
    trim.wood.post(walnut,f.point(u,.659),floor+.583,floor+.651,.012,.052,8)
    trim.wood.post(cherry,f.point(u,.659),floor+.358,floor+.598,.037,.016,8)
  }
  const ridge=(a:number,h:number)=>f.pos(a, floor+h+.097*cos(a*PI*.52),.106)
  for(let j=0;j<20;j++){
    const a=j*.1-1,b=a+.1
    body.wood.quad(cherry,ridge(a,.915),ridge(a,1.022),ridge(b,1.022),ridge(b,.915))
    rod(trim.wood,walnut,ridge(a,1.025),ridge(b,1.025),.029,7)
  }
}
