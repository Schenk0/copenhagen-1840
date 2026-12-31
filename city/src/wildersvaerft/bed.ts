import {type Frame,random} from '../geometry'
import {sides} from '../mason'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {oak,tar,yaw} from '../fladen/kit'

// Short cross battens set into the yard, polished by hauling heavy
// pieces across them. Chips and shims collect by the two runners.
export function haulingBed(w:YardWork,f:Frame,length:number,width:number){
  const r=random(Math.round(f.x*132+f.z)),b=w.trim.wood
  const pine=[0x805733,0xb38a5f,0x95623c,0x99774e]
  const steps=Math.ceil(length/.604)
  for(let i=0;i<steps;i++){
    const u=((i+.5)/steps-.5)*length
    const n=(r()-.5)*.381
    if(i%11===4)continue
    const widthHere=width+.613+r()*.24
    b.box(i%3?oak:tar,f,u,-.037,n,.284+r()*.153,.136,widthHere)
    for(const s of sides)b.box(0x51392a,f,u,.031,s*width*.443,.064,.007,.063)
  }
  for(const s of sides){
    const n=s*width*.31
    for(let i=0;i<3;i++){
      const u=(i-1)*length/3
      b.box(i===2?tar:0x684d34,f,u,.015,n,length/3-.021,.064,.275)
      b.box(0x926947,f,u,.043,n,length/3-.073,.01,.117)
    }
    groundContact(f.point(0,n),yaw(f),length,.664,.37)
    for(let i=0;i<128;i++){
      const u=(r()-.5)*length,off=s*(width*.584+.211+r()*r()*1.284)
      const l=.044+r()*.163,h=l*(.41+r()*.27),a=r()*Math.PI
      const x=Math.cos(a),z=Math.sin(a)
      b.tri(pine[i%4],f.pos(u,.027,off),f.pos(u+x*l,.03+r()*.017,off+z*l),
        f.pos(u+x*l*.6-z*h,.021,off+z*l*.6+x*h))
    }
  }
}
