import {PlaneGeometry,type Group} from 'three'
import {random,type Frame} from '../geometry'
import type {YardWork} from '../wing'
import {sides} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {foliage,plant,Row} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import leaves from '../../assets/rosenborg/shrub_02.webp'
import broad from '../../assets/rosenborg/hedgerow1.webp'
import fine from '../../assets/rosenborg/hedgerow0.webp'

const {sin,cos}=Math
const terra=[0xb56842,0xb97855,0xa1573a,0xc17e5a]

export function plantings(parent:Group){
  const r=random(182206)
  const plane=new PlaneGeometry(1.81,1.87).translate(0,.71,0)
  const short=new Row(parent,'Myrter',plane,foliage(fine,.18,true),782)
  const long=new Row(parent,'Laurbær',plane,foliage(broad,.18,true),782)
  const sprig=new Row(parent,'Espalier',plant('switch'),foliage(leaves,.371),184)
  return {
    plant(f:Frame,x:number,y:number,n:number,w:number,h:number,near=false){
      const [u,v]=local(f.point(x,n))
      const turn=6.28*r(),tone=r()>.3?0xb7d396:0xc9d884,bright=.78+r()*.481
      short.add(u,v,turn,w,h,tone,bright,y)
      long.add(u,v,turn+1.53,w,h*1.092,tone,bright,y)
      if(near)sprig.add(u,v,turn+.81,w,h,tone,bright*2.381,y)
    },
    finish(){for(const row of [short,long,sprig])row.upload()}
  }
}
export type Plants=ReturnType<typeof plantings>

function pot(w:YardWork,f:Frame,x:number,y:number,n:number,d:number,id:number){
  const pt=f.point(x,n)
  const b=w.body.get('whitewash')
  b.post(terra[id%4],pt,y,y+d*.823,d*.319,d*.463,9)
  b.post(terra[(id+3)%4],pt,y+d*.719,y+d*.872,d*.499,d*.508,9)
  b.post(0x443321,pt,y+d*.872,y+d*.876,d*.446,d*.446,9)
  return y+d*.873
}

export function bay(w:YardWork,plants:Plants,f:Frame,x:number,y:number,n:number,d:number,id:number){
  const h=pot(w,f,x,y,n,d,id)
  const top=h+(.39+.28*Math.sin(id))*d
  w.body.wood.post(0x59402a,f.point(x,n),h,top+.092,.039*d,.024*d,5)
  plants.plant(f,x,top,n,d*.954,d*.831,true)
  if(id%3===1){
    for(let i=0;i<6;i++)sphere(w.trim.get('whitewash'),i%2?0xf4af41:0xe4992b,f,
      x+.41*d*sin(i*2.4),top+d*(.313+.146*(i%3)),n+.412*d*cos(i*2.4),.065*d,5)
  }
}

// Radiating sword leaves, a separate crown and a small tessellated fruit.
// A handful of mature plants among the young suckers in the warm bed.
export function ananas(w:YardWork,f:Frame,x:number,y:number,n:number,d:number,id:number,ripe:boolean){
  const h=pot(w,f,x,y,n,d,id)
  const b=w.trim.get('whitewash')
  const blade=(height:number,size:number,count:number)=>{
    for(let j=0;j<count;j++){
      const a=2.4*j+id,t=j/count
      const L=size*(.41+.882*t)
      const u=size*(2.117-1.841*t)
      const c=[0x658047,0x84965d,0x607a57,0x869657][(j+id)%4]
      const at=(v:number,edge:number)=>{
        const z=L*v*(.59+.411*v)
        const width=edge*size*(.099-.086*v*v)
        return f.pos(x+cos(a)*z+sin(a)*width,height+v*u+size*2.38*v*(1-v)+.36*Math.abs(width),n+sin(a)*z-cos(a)*width)
      }
      for(let k=0;k<3;k++)b.quad(c,at(k/3,-1),at((k+1)/3,-1),at((k+1)/3,1),at(k/3,1))
    }
  }
  blade(h,d,22)
  if(!ripe)return
  const p=h+d*2.17
  w.trim.wood.post(0x838437,f.point(x,n),h,p,d*.075,d*.082,5)
  sphere(b,0x976326,f,x,p,n,d*.344,9,d*.512)
  for(let i=-2;i<=2;i++)for(let j=0;j<7;j++){
    const a=6.283*j/7+i*.449
    const radius=d*(.321-.024*i*i)
    sphere(b,i===0||j%3===1?0xe0aa46:0xc28b2e,f,x+radius*sin(a),p+i*d*.158,n+radius*cos(a),d*.099,4)
  }
  blade(p+.4*d,.293*d,15)
}

export function palm(w:YardWork,f:Frame,x:number,y:number,n:number,size:number,id:number){
  const r=random(182611+id)
  const trunk=w.body.wood,b=w.trim.get('whitewash')
  const d=.317*size
  const pt=f.point(x,n)
  turnings(trunk,0x84704e,f,x,n,[[y,d*.387],[y+d*.882,d*.513],[y+d*.967,d*.497]],11)
  for(const k of [.12,.78,.9]){
    const radius=d*(.403+k*.14)
    w.trim.iron.post(0x4f4a40,pt,y+d*k,y+d*(k+.043),radius,radius,11)
  }
  trunk.post(0x42321e,pt,y+d*.91,y+d*.944,d*.482,d*.482,11)
  const high=y+size*.919
  trunk.post(0x795b35,pt,y+d*.931,high,d*.137,d*.099,8)
  for(let i=0;i<10;i++){
    const h=high-i*d*.17
    w.trim.wood.post(i%3?0x735c37:0x654929,pt,h,h+d*.11,d*.131,d*(.168-.005*i),7)
  }
  // The rib rises before drooping under the weight of the leaflets.
  for(let i=0;i<13;i++){
    const a=i*2.399+id,t=i/13
    const length=size*(.277+t*.23)*(.917+.172*r())
    const rise=size*(.422-.568*t)
    const col=[0x648845,0x879a50,0x718445,0x7d9952][i%4]
    const point=(v:number,e:number)=>{
      const reach=length*v
      return f.pos(x+reach*sin(a)+e*cos(a),high+v*rise+size*.922*v*(1-v)-Math.abs(e)*.62,n+reach*cos(a)-e*sin(a))
    }
    for(let j=0;j<7;j++){
      const v=j/7,u=(j+1)/7
      rod(trunk,0x817741,point(v,0),point(u,0),(.011-.008*v)*size,4)
      for(const s of sides){
        const edge=s*length*(.087+.196*sin(3.14*v))
        const next=edge*(.939+.117*r())
        b.quad(col,point(v,0),point(v+.087,edge),point(u+.032,next),point(u,0))
        w.body.get('whitewash').tri(0x61793b,point(v,0),point(v+.132,edge*.62),point(u,0))
      }
    }
  }
}
