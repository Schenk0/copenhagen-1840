import {rod} from '../moulding'
import {garment} from '../marketDrapery'
import type {Joiner} from './woodwork'
import type {Booth} from './booths'

const {sin,cos,PI}=Math

// A portable trestle, with a second rail for cast-off clothing or a
// stretched linen sheet. Lighter and less regular than the old sheds.
export function pitch(b:Joiner,o:Booth){
  const {g,id,roof,end,w,depth,top}=o
  const {wood,iron,cloth}=b
  if(roof==='bench')return
  const n=roof==='rail'?-1.127:-depth+.077
  const outer=end-.087
  const c=0x795335
  const ridge=top+(roof==='rail'?.015:.196)
  for(const s of [-1,1]){
    const x=s*outer
    rod(wood,c,g.pos(x,.008,n),g.pos(x,ridge+.031,n),.049,7)
    for(const t of [-1,1]){
      rod(wood,c,g.pos(x,.069,n+t*.219),g.pos(x,.394,n),.025,5)
    }
    iron.box(0x513b2c,g,x,ridge-.021,n,.116,.047,.172)
    rod(wood,0x684d34,g.pos(x,ridge-.457,n),g.pos(x-s*.501,ridge-.035,n),.031)
  }
  rod(wood,c,g.pos(-end,ridge,n),g.pos(end,ridge,n),.045)
  if(roof==='rail'){
    for(let i=0;i<4;i++){
      const x=(i/3-.5)*(w-.891)
      if(i===2)cloth.hanging(g,x,ridge-.051,n,.668,1.169,id+2)
      else garment(cloth,wood,iron,g,x,ridge-.03,n,id+i,.941+.073*sin(id*3+i))
    }
    return
  }
  const shade=[
    {field:0xd9c298,trim:0x984838,braid:2},
    {field:0xecdcb8,trim:0x5c6358,braid:1},
    {field:0xe9dabc,trim:0x835443,braid:0},
  ][id%3]
  const drop=.215+.128*cos(id)
  const width=w+.168
  const span=.79-n
  const canopy=(u:number,v:number,t=0)=>{
    const ripples=sin(u*37+v*1.94)+.41*sin(u*81-v*2.166)+.33*cos(u*21+v*7.7)
    const sag=sin(PI*u)
    const fall=(drop+.049*(u-.5)+.195*sag)*v+.174*sin(PI*v)*sag
    const wrinkle=.019*ripples*sag*(.44+.56*v)
    return {
      p:g.pos(width*(u-.5),ridge+.036-fall-wrinkle-(.132+.016*ripples)*t,n+v*span+.039*t*ripples),
      grain:[u*width,v*span+t*.132] as [number,number],
      slack:sag*(.183*v+.23*sin(PI*v)+.49*t),
      hem:span*(1-v)+.132*(1-t),
    }
  }
  cloth.patch(67,14,width,shade,canopy)
  cloth.patch(67,5,width,shade,(u,t)=>canopy(u,1,t))
  for(const s of [-1,1]){
    const x=s*outer
    const y=ridge-drop-.035-.025*s
    rod(wood,c,g.pos(x,.05,.024),g.pos(x,y,.024),.045,7)
    rod(wood,c,g.pos(x,y-.477,.031),g.pos(x,y,.787),.027)
    rod(wood,c,g.pos(x,ridge,n),g.pos(x,y,.793),.033)
    iron.box(0x413423,g,x,y,.031,.097,.097,.156)
  }
}
