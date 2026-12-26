import {along,type Frame} from '../geometry'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {hall,wagons} from './floor'
import {signs} from './site'

const iron=0x37332c,oak=0x896745

function wheel(w:YardWork,f:Frame,s:number,large:boolean,paint:number){
  const n=s*.741,r=large?.715:.544
  const p=(x:number,y:number,d:number)=>f.pos(x,r+y,n+s*d)
  const rim=(angle:number,k:number,d:number)=>p(r*k*Math.cos(angle),r*k*Math.sin(angle),d)
  const b=w.body
  rod(b.iron,iron,p(0,0,-.331),p(0,0,.235),.142,10)
  rod(b.wood,oak,p(0,0,-.156),p(0,0,.149),.186,12)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    rod(b.wood,paint,rim(a,.18,0),rim(a,.921,0),.036,5)
  }
  for(let j=0;j<20;j++){
    const a=j*Math.PI/10,b=a+Math.PI/10
    for(const d of [-.084,.084])w.body.wood.quad(paint,rim(a,.831,d),rim(a,1,d),rim(b,1,d),rim(b,.831,d))
    w.body.iron.quad(iron,rim(a,1,-.084),rim(a,1,.084),rim(b,1,.084),rim(b,1,-.084))
    w.body.wood.quad(wood,rim(a,.831,-.084),rim(a,.831,.084),rim(b,.831,.084),rim(b,.831,-.084))
  }
}

const wood=0x72563b
export function guns(w:YardWork){
  for(const {u,n,facing,bronze,large} of wagons){
    const f=along(hall.point(u,n),hall.point(u,n+facing))
    const y=large?1.273:1.021
    const paint=bronze?0x764331:large?0x536052:0x734335
    const metal=bronze?0x94724b:0x49453b
    for(const s of signs){
      wheel(w,f,s,large,paint)
      w.body.wood.box(paint,f,-.196,y-.354,s*.428,1.742,.433,.196)
      w.body.wood.box(paint,f,-.153,y-.079,s*.43,1.207,.177,.169)
      rod(w.body.wood,paint,f.pos(-.46,y-.348,s*.434),f.pos(-1.834,.174,s*.177),.144,5)
      w.trim.iron.box(iron,f,-.815,y-.342,s*.433,.126,.463,.223)
    }
    w.body.wood.box(oak,f,-.509,y-.448,0,.713,.143,.862)
    w.body.wood.box(paint,f,-1.815,.123,0,.311,.217,.714)
    rod(w.body.iron,iron,f.pos(0,y,-.618),f.pos(0,y,.618),.126,9)
    const p=(x:number)=>f.pos(x,y+.037*x,0)
    const size=large?1.153:1
    for(const [a,b,r] of [[-1.131,-.763,.279],[-.773,-.213,.258],[-.214,.427,.233],[.424,1.551,.201],[1.525,1.734,.23]]){
      rod(w.body.iron,metal,p(a),p(b),r*size,14)
      rod(w.trim.iron,bronze?0xb18a54:iron,p(a-.033),p(a+.043),(r+.023)*size,16)
    }
    rod(w.body.iron,0x1e1a15,p(1.724),p(1.745),size*.144,12)
    sphere(w.body.iron,metal,f,-1.208,y-.046,0,.141,8)
  }
}
