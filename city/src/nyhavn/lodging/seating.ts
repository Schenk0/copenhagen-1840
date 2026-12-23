import {type V} from '../../geometry'
import {sides} from '../../mason'
import {rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {brass,side} from './joinery'
import {axis,floor,point,pos} from './site'
import type {Textiles} from './textiles'

const mahogany=0x613a28,cherry=0x824e31,gilt=0xc69655
const {cos,sin,PI}=Math

function sofa({body,trim}:YardWork,cloth:Textiles){
  const front=side(.551,2.733,.551,3.271)
  const p=(u:number,h:number,n:number)=>front.pos(u,floor+h,n)
  const f=front
  const velvet=0x954631
  body.wood.box(mahogany,f,0,floor+.281,.277,2.036,.163,.761)
  body.wood.box(cherry,f,0,floor+.326,.658,2.072,.053,.041)
  body.wood.box(mahogany,f,0,floor+.646,-.066,1.991,.713,.079)
  trim.iron.box(brass,f,0,floor+.253,.664,1.862,.008,.006)
  cloth.cushion(velvet,f,0,floor+.441,.319,1.835,.211,.723)
  cloth.cushion(0x894331,f,0,floor+.721,.039,1.836,.631,.161,-.117)
  const crest=(i:number,offset:number)=>{
    const u=i/24-.5
    return p(u*1.939,1.027+.116*cos(u*PI)+.028*cos(4*PI*u)+offset,-.011)
  }
  for(let i=0;i<24;i++){
    body.wood.quad(cherry,crest(i,0),crest(i,-.119),crest(i+1,-.119),crest(i+1,0))
    rod(body.wood,mahogany,crest(i,0),crest(i+1,0),.026,7)
    rod(trim.iron,gilt,crest(i,-.034),crest(i+1,-.034),.006,5)
  }
  for(const s of sides){
    for(const n of [-.038,.578]){
      const leg=front.point(s*.947,n)
      body.wood.post(cherry,leg,floor+.02,floor+.243,.035,.068,12)
      trim.iron.post(gilt,leg,floor,floor+.043,.042,.041,12)
      trim.wood.post(mahogany,leg,floor+.153,floor+.182,.071,.071,12)
    }
    const u=s*.982
    body.wood.box(cherry,f,u,floor+.52,.262,.111,.402,.711)
    body.wood.box(mahogany,f,u,floor+.648,-.037,.117,.771,.113)
    // Biedermeier scrolls wind back into the ends of the armrests.
    const scroll=(i:number,r:number,n:number)=>{
      const a=i/32*PI*2
      return p(s*(1.015+r*cos(a)),.678+r*sin(a),n)
    }
    for(let i=0;i<32;i++){
      body.wood.quad(cherry,scroll(i,.112,-.097),scroll(i,.112,.692),scroll(i+1,.112,.692),scroll(i+1,.112,-.097))
      body.wood.quad(mahogany,scroll(i,.11,.692),scroll(i,.083,.713),scroll(i+1,.083,.713),scroll(i+1,.11,.692))
      body.wood.tri(cherry,scroll(i,.083,.713),scroll(i+1,.083,.713),scroll(i,0,.713))
      trim.iron.quad(gilt,scroll(i,.081,.714),scroll(i,.074,.716),scroll(i+1,.074,.716),scroll(i+1,.081,.714))
      trim.iron.tri(brass,scroll(i,.029,.715),scroll(i+1,.029,.715),scroll(i,0,.731))
    }
    cloth.cushion(0xb6854a,f,u*.693,floor+.708,.222,.419,.43,.222,-.416)
  }
}

function bed({body,trim}:YardWork,cloth:Textiles){
  const x=1.021,n=-8.378
  const p=(u:number,h:number,d:number)=>pos(x+u,floor+h,-n+d)
  body.wood.box(0x734127,axis,x,floor+.364,n,1.251,.247,2.137)
  cloth.cushion(0xdac6a0,axis,x,floor+.556,n,1.191,.316,2.094)
  for(const s of sides){
    const len=s>0?1.071:.824
    for(const z of sides){
      const foot=point(x+z*.579,-n+s*1.038)
      body.wood.post(cherry,foot,floor,floor+.286,.036,.058,10)
      trim.iron.post(gilt,foot,floor+.071,floor+.086,.052,.052,10)
    }
    // Both ends turn out towards a rolled cap. The headboard is higher.
    const curve=(u:number,v:number)=>p(u,.224+v*len,s*(.989+.094*v+.116*v**5))
    for(let j=0;j<14;j++){
      const v=j/14,w=(j+1)/14
      body.wood.quad(cherry,curve(-.623,v),curve(-.623,w),curve(.623,w),curve(.623,v))
      for(const u of [-.619,.619])rod(body.wood,mahogany,curve(u,v),curve(u,w),.036,7)
    }
    rod(body.wood,cherry,curve(-.635,1),curve(.635,1),.063,13)
    for(const u of sides){
      for(let j=0;j<13;j++){
        const end=(i:number)=>{
          const [a,y,z]=curve(u*.635,1),angle=2*PI*i/13
          return [a,y+.063*cos(angle),z+.063*sin(angle)] as V
        }
        trim.iron.tri(gilt,end(j),end(j+1),curve(u*.648,1))
      }
    }
  }
  cloth.cushion(0xf0dfbb,axis,x,floor+.831,n-.799,.995,.343,.468,-.297)
  cloth.cushion(0xece4ca,axis,x+.017,floor+.796,n-.54,.878,.254,.416,-.211)
  // The coverlet curls around the mattress, hangs beyond the sides
  // and doubles back at the head. Ticking lies below the turned sheet.
  function cover(u:number,v:number,raise:number):V{
    const b=u-.5,x=b*2.193
    const apron=Math.max(0,Math.abs(x)-.502)
    const drop=Math.pow(apron,1.16)
    const wave=sin(v*PI*11.351+b*12+.713*cos(v*PI*4))
    const fold=.038*wave+.012*sin(6.11*u+v*52.4)
    const side=Math.sign(b)*(Math.min(.54,Math.abs(x))+.142*(1-Math.exp(-11*apron))+apron*fold)
    const puff=.104*sin(PI*v)*cos(3.131*b)
    const high=.731+puff-drop*.887+fold*(.146+.263*cos(16*u))+raise
    return p(side,high,-1.039+1.528*v+.047*sin(12*u+2*v))
  }
  cloth.patch(0xe6d4ad,38,31,[2.134,.756],(u,v)=>cover(u,.334+.507*v,.013),2)
  cloth.patch(0xf3ebd8,38,11,[2.134,.292],(u,v)=>cover(u,.841+.177*v,.024-.011*cos(v*PI*2)))
  cloth.patch(0xcd9d73,38,21,[2.134,.627],(u,v)=>cover(u,.334*v,.026-.013*cos(v*PI*4)),1)
}

export function seating(work:YardWork,cloth:Textiles){
  sofa(work,cloth)
  bed(work,cloth)
}
