import {type Frame,random} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {mould,pointed} from '../trinity/carving'
import type {YardWork} from '../wing'
import {north as f,cross,crown,depth,half,outward} from './site'
import {lintel,opening,passage,rise,soffit,spring} from './plan'

export const ash=0xbb9a7d,edge=0xd4b698,lime=0xd7b695,base=0x9b8270
const stone=0x8e7a69

export function vault({body,trim}:YardWork,face:Frame,span:number,foot:number,rx:number,start:number,ry:number,count:number){
  const lining=body.get('whitewash')
  const loop=pointed(face,0,start,rx,ry)
  const head=archFace(face,0,start,rx,ry)
  const low=body.stone
  const stirrup=span/count
  const r=random(count*1776)
  const block=[0x675a4b,0x897466,0x8e7965,0xa18e7c,0x817264]
  for(let i=0;i<count;i++){
    const a=-i*stirrup,b=a-stirrup
    const glaze=i===0||i===count-1?0xad9a84:0x95836d
    mould(lining,glaze,loop,[[0,a],[0,b]],29)
    for(const s of sides){
      const x=rx*s
      lining.quad(glaze,face.pos(x,foot,a),face.pos(x,start,a),face.pos(x,start,b),face.pos(x,foot,b),stirrup/3.82,(start-foot)/3.43)
      // Stagger the joints in the stone lining at wheel height. Keep
      // the original running clearance through each of the arches.
      for(let j=0;j<3;j++){
        const y=foot+.112+.234*j
        low.box(0x463c35,face,x,y,(a+b)/2,.083,.234,stirrup)
        for(let l=b;l<a-.027;){
          const d=Math.min(a-l,.741+r()*.818)
          const u=x-.0475*s
          low.quad(block[j+Math.floor(r()*3)],face.pos(u,y-.113,l+.005),face.pos(u,y+.113,l+.005),
            face.pos(u,y+.113,l+d-.005),face.pos(u,y-.113,l+d-.005))
          l+=d
        }
      }
      trim.stone.box(0x958374,face,x,start-.168,(a+b)/2,.19,.087,stirrup-.004)
      low.box(0xa3886d,face,x,start-.075,(a+b)/2,.25,.094,stirrup)
      for(const z of i?[a]:[a,b]){
        if(!i&&z===b)continue
        low.box(stone,face,x,foot+(start-foot)*.5,z-.083,.147,start-foot,.167)
        low.box(ash,face,x,start-.194,z-.084,.234,.206,.214)
      }
    }
    arch(low,stone,head,-.062,.116,a-.157,.147,13,1)
  }
  for(const s of sides){
    const x=(rx-.361)*s
    for(const u of [.916,span-.832]){
      low.post(0x6a6056,face.point(x,-u),foot,foot+.56,.173,.129,11)
      trim.iron.post(0x403833,face.point(x,-u),foot+.416,foot+.473,.156,.154,12)
      low.post(0xb19c85,face.point(x,-u),foot+.56,foot+.591,.13,.057,11)
    }
  }
}

function door({body,trim}:YardWork,s:number,distance:number){
  const red=0x763a2b,wrought=0x38302a
  const face=outward(s)
  const x=s*(cross+distance)
  const n=opening-half-.083
  const w=1.806
  const r=x-.5*w
  for(let i=0;i<10;i++){
    const u=r+(i+.5)*w/10
    body.wood.box(i%3===0?0x713326:red,face,u,2.073,n,w/10-.005,3.988,.08)
  }
  for(const v of [.259,1.52,3.216,3.859]){
    body.wood.box(red,face,x,v,n-.058,w+.052,.189,.078)
    trim.iron.box(wrought,face,x,v,n-.107,w+.056,.069,.021)
    for(let i=-3;i<=3;i++)
      rod(trim.iron,0x423e37,face.pos(x+i*.265,v,n-.118),face.pos(x+i*.265,v,n-.137),.026,6)
  }
  for(const sign of sides)body.wood.box(red,face,x+.887*sign,2.071,n-.031,.133,4.104,.118)
}

export function through(w:YardWork){
  const {body}=w
  vault(w,f,depth,.021,opening,spring,rise,9)
  vault(w,outward(1),2*half,crown,passage,lintel,soffit,3)
  body.get('graniteSetts').box(0xb09e89,f,0,crown-.107,cross,half*2+.107,.214,passage*2+.16)
  for(const s of sides){
    door(w,s,2.694)
    door(w,s,depth-2.537)
    const a=outward(s)
    const lo=-s*cross,hi=s*(cross+depth)
    const u=Math.min(-lo,hi),v=Math.max(-lo,hi)
    wall(body.stone,base,a,u,v,0,crown,-.006)
    // The string course and water table emerge gradually from the bank.
    course(body.stone,ash,a,u,v,crown-.254,[[0,0],[.056,.08],[.14,.08],[.23,.158],[.255,0]])
  }
}

export function rim(w:YardWork,f:Frame){
  const {body,trim}=w
  const loop=archFace(f,0,spring,opening,rise)
  arch(body.stone,ash,loop,0,.248,-.014,.156,17)
  bead(trim.stone,edge,loop,.047,.145,.041)
  bead(trim.stone,edge,loop,.178,.14,.037)
  for(const s of sides){
    const x=s*(opening+.111)
    body.stone.box(ash,f,x,spring*.5,.047,.226,spring,.151)
    body.stone.box(base,f,x,.361,.081,.31,.771,.196)
    for(const [h,width,z] of [[-.19,.304,.197],[-.098,.375,.235],[-.028,.45,.278]])
      trim.stone.box(edge,f,x,spring+h,z*.5-.015,width,.081,z)
  }
}
