import type {Frame,P,V} from '../geometry'
import type {Chapel} from '../latin/craft'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {signs} from './site'
import {hall,aisle,start,end,bay,pillars,rows,spring,rise} from './floor'

const limestone=0xcfba97,granite=0x9d8e78,iron=0x3e382f
const {sin,cos,PI}=Math

// A groin consists of two intersecting barrel vaults. Split each quadrant
// on the diagonal, with a circular section perpendicular to each ridge.
function cell(w:Chapel,u:number,n:number){
  const b=w.body.get('whitewash'),l=bay/2,r=aisle/2
  for(const s of signs)for(const d of signs)for(const across of [false,true]){
    const p=(a:number,t:number):V=>{
      const v=sin(a),z=v+(1-v)*t
      return hall.pos(u+s*l*(across?v:z),spring+rise*cos(a),n+d*r*(across?z:v))
    }
    const uv=(a:number,t:number):P=>{
      const v=sin(a),z=v+(1-v)*t
      return [(u+s*l*(across?a:z))*.42,(n+d*r*(across?z:a))*.42]
    }
    for(let i=0;i<13;i++){
      const a=i/26*PI,h=(i+1)/26*PI
      const shade=i>9?0xd4c7ac:0xe9dcc3
      b.tri(shade,p(a,0),p(a,1),p(h,0),uv(a,0),uv(a,1),uv(h,0))
      if(i<12)b.tri(shade,p(a,1),p(h,1),p(h,0),uv(a,1),uv(h,1),uv(h,0))
    }
  }
}

function stone(w:Chapel,f:Frame,x:number,n:number,wall=false){
  const {body,trim}=w
  const p=f.point(x,n),s=body.stone
  if(!wall){
    s.box(0x756959,f,x,.211,n,1.256,.437,1.256)
    s.box(granite,f,x,.469,n,1.206,.134,1.206)
    s.post(granite,p,.508,.641,.596,.514,12)
    s.post(granite,p,.632,2.788,.499,.454,14)
    s.post(0x887663,p,2.755,2.941,.472,.493,14)
    for(const y of [.65,2.685,2.853])trim.stone.post(limestone,p,y,y+.061,.524,.518,14)
  }
  for(const [a,b,size] of [[2.841,3.019,1.041],[3.015,3.169,1.133],[3.159,3.331,1.289],[3.32,3.545,1.462]]){
    s.box(limestone,f,x,(a+b)*.5,n,size,b-a,size)
    trim.stone.box(granite,f,x,b-.028,n,size+.054,.041,size+.054)
  }
  for(const d of signs){
    sphere(trim.stone,limestone,f,x,2.972,n+d*.509,.113)
    if(!wall)sphere(trim.stone,limestone,f,x+d*.509,2.972,n,.113)
  }
  if(wall)s.post(granite,p,2.515,2.852,.123,.548,9)
}

export function vaults(w:Chapel){
  for(const x of rows)for(const d of signs)cell(w,x,d*aisle/2)
  for(const x of [start,...pillars,end]){
    stone(w,hall,x,0,x===start||x===end)
    for(const s of signs)stone(w,hall,x,s*aisle,true)
    if(x===start||x===end)continue
    rod(w.body.iron,iron,hall.pos(x,spring,-aisle),hall.pos(x,spring,aisle),.043)
    for(const n of [-aisle+.723,-.742,.742,aisle-.723])
      rod(w.trim.iron,iron,hall.pos(x,spring,n-.061),hall.pos(x,spring,n+.061),.073,8)
  }
  const p=hall.pos
  for(let i=0;i<17;i++){
    const a=rows[i]-bay/2,b=rows[i]+bay/2
    for(const d of signs){
      const cut=d*aisle
      const corner=(x:number,n:number)=>p(x,.017,n)
      w.body.get('graniteSetts').quad(0xc8b69e,corner(a,0),corner(a,cut),corner(b,cut),corner(b,0),bay*.332,aisle*.332)
      for(const n of [d*.116,d*(aisle-.694)]){
        w.body.stone.box(0x927c61,hall,rows[i],.023,n,bay,.013,.242)
      }
    }
  }
}
