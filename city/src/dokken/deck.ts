import {hullWood} from './oak'
import type {YardWork} from '../wing'
import {type V,random} from '../geometry'
import {dress} from '../models'
import {sides} from '../mason'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import {at,dock as f,point as p} from './site'
import {iron,ochre,rail,tar} from './shell'
import {camber,deck,width,stem,stern,landing,start,finish,rise,run,stepCount,stair} from './profile'
import {partners,hatches,windlass,brow,bitts} from './plan'

function browStair({body,trim}:YardWork){
  const step=run/stepCount
  for(let i=0;i<stepCount;i++){
    const x=finish+(i+.5)*step,h=stair(x)
    body.wood.box(i%3?0xa58661:0x967555,f,x,h-.049,landing,step-.008,.098,2*brow+.148)
    body.wood.box(rail,f,x-step*.481,h-.135,landing,.054,.21,brow*2)
    for(const s of sides)trim.iron.box(iron,f,x,h+.004,landing+s*.784,.043,.013,.043)
  }
  for(const s of sides){
    const n=landing+s*brow
    const b=(x:number,h:number)=>p(x,stair(x)+h,n)
    for(const y of [-.271,1.121,.548])
      beam(body.wood,y<0?0x594334:rail,b(finish,y),b(start,y),y<0?.248:.115,y<0?.271:.103)
    for(let i=0;i<=6;i++){
      const x=finish+i*run/6
      beam(body.wood,rail,b(x,-.314),b(x,1.227),.125,.129,.007,f)
      trim.iron.box(iron,f,x,stair(x)-.244,n,.214,.181,.164)
    }
    const a=13.95
    beam(body.wood,rail,b(a,-stair(a)-.07),b(a,-.187),.172,.163)
    beam(body.wood,rail,b(a,-stair(a)-.07),b(a-2.084,-.217),.154,.149)
    beam(body.wood,rail,b(8.105,.041),b(7.762,.871),.087,.089)
    rod(trim.iron,iron,p(6.718,rise-1.383,n-.157*s),b(9.27,-.191),.047)
  }
}

function sheathing(w:YardWork){
  const {trim}=w,boards=hullWood(w),wood=boards.skin
  const steps=69
  const sections=[-1,-.514,0,.514,1]
  function vertex(i:number,j:number):V{
    const n=stem+(stern-stem)*i/steps,x=sections[j]*width(n)
    return p(x,camber(x,n),n)
  }
  for(let i=0;i<steps;i++)for(let j=0;j<4;j++){
    const q=(r:number,s:number)=>vertex(i+r,j+s)
    const v=(r:number,s:number):[number,number]=>{
      const n=stem+(stern-stem)*(i+r)/steps
      return [sections[j+s]*width(n)*.896,n*.432]
    }
    wood.tri(0xbaa182,q(0,0),q(0,1),q(1,1),v(0,0),v(0,1),v(1,1))
    wood.tri(0xbaa182,q(0,0),q(1,1),q(1,0),v(0,0),v(1,1),v(1,0))
  }
  boards.finish()
  for(const s of sides)for(let i=2;i<steps;i++){
    const step=(j:number)=>{
      const n=stem+(stern-stem)*j/steps
      return p(s*(width(n)-.297),deck(n)+.05,n)
    }
    beam(trim.wood,0x603e2b,step(i-1),step(i),.111,.099,0)
  }
}

function gratings({body,trim}:YardWork){
  for(const [n,w,d]of hatches){
    const y=camber(0,n)
    body.wood.box(0x30271e,f,0,y+.116,n,w,.18,d)
    for(const s of sides){
      beam(body.wood,0x8e5734,p(w*s/2,y+.147,n-d/2),p(w*s/2,y+.147,n+d/2),.178,.392)
      beam(body.wood,0x734426,p(-w/2,y+.147,n+d*s/2),p(w/2,y+.147,n+d*s/2),.178,.392)
      for(const h of sides)ring(trim.iron,iron,f,s*(w/2-.24),y+.362,n+h*(d/2-.23),.094,.016,Math.PI*.477)
    }
    for(let j=0;j<Math.ceil(w/.127);j++){
      const x=(j+.5)*w/Math.ceil(w/.127)-w/2
      trim.wood.box(j%5===1?0x89654b:0x9b7856,f,x,y+.263,n,.046,.138,d-.069)
    }
    for(let i=0;i<Math.ceil(d/.128);i++){
      const z=n-d/2+(i+.5)*d/Math.ceil(d/.128)
      trim.wood.box(0x957250,f,0,y+.313,z,w-.089,.047,.048)
    }
    for(let i=1;i<Math.round(d/1.145);i++){
      const a=n-d/2+i*d/Math.round(d/1.145)
      trim.wood.box(0xa17b51,f,0,y+.314,a,w,.072,.118)
    }
  }
}

function capstan({body,trim}:YardWork,n:number){
  const pos=at(0,n),y=camber(0,n)
  const b=body.wood
  b.post(0x77412c,pos,y,y+1.17,.476,.337,16)
  for(const h of [0,.954,1.242])b.post(0x743726,pos,y+h,y+h+.13,.681,.681,24)
  for(const h of [.134,1.229,1.376])body.iron.post(iron,pos,y+h,y+h+.039,.688,.682,24)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,point=(r:number,h:number)=>p(r*Math.sin(a),y+h,n+r*Math.cos(a))
    beam(b,0x683728,point(.553,.128),point(.411,.968),.104,.146)
    beam(b,0x843d2b,point(.313,1.161),point(.622,1.161),.141,.186)
    rod(trim.iron,iron,point(.538,1.359),point(.538,1.413),.036)
  }
}

export function fittings(w:YardWork){
  sheathing(w)
  browStair(w)
  gratings(w)
  capstan(w,windlass)
  const {body,trim}=w
  const put=dress(f),rng=random(710)
  for(const [i,n]of partners.entries()){
    const y=camber(0,n),pos=at(0,n)
    const r=[.404,.477,.364][i]
    const h=[2.09,2.67,1.387][i]
    body.wood.post(rail,pos,y-.118,y+h,r,r*.973,22)
    for(const t of [.011,.253,h-.252])body.iron.post(iron,pos,y+t,y+t+.102,r+.017,r+.021,22)
    body.wood.post(0x906546,pos,y+h,y+h+.029,r*.973,r*.962,20)
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8
      const pt=(d:number,t:number)=>p(Math.cos(a)*d,y+t,n+Math.sin(a)*d)
      beam(trim.wood,j%2?ochre:rail,pt(r+.181,0),pt(r,.191),.12,.154,.01)
    }
    put('hawser',.883,y-.043,n-.396,rng(),.811)
  }
  for(const {x,n}of bitts){
    for(const b of sides)body.wood.box(tar,f,x+.383*b,camber(x,n)+.407,n,.278,.998,.268)
    beam(body.wood,rail,p(x-.883,camber(x,n)+.704,n),p(x+.883,camber(x,n)+.704,n),.245,.264)
  }
  for(const [x,n,k]of [[4.991,-18.54,1.42],[-4.991,13.61,1.175],[-4.154,-16.914,.844]])
    put('hawser',x,camber(x,n),n,rng()*Math.PI,k)
}
