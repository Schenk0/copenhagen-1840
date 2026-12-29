import type {Frame,P} from './geometry'
import type {YardWork} from './wing'
import {ashlar,cream,curl,umber} from './renaissance'
import {rod} from './moulding'

// The volutes belong to the outline of the gable. Carry the curved
// coping over the thickness of the stone, visible from the other bank.
const contour:P[]=[[0,1],[.122,.99],[.23,.942],[.308,.819],[.317,.704],
  [.354,.588],[.431,.496],[.542,.451],[.652,.466],[.793,.493],
  [.901,.461],[.977,.364],[.988,.231],[.943,.116],[.864,.034]]
const small=contour.filter((_,i)=>i%2===0)

export function shoulder({body,trim}:YardWork,f:Frame,s:number,x:number,r:number,y:number){
  const b=body.stone,w=r-x,h=Math.min(2.346,w*1.168)
  const edge=w>1?contour:small
  const at=(i:number,down:number,n:number)=>{
    const [u,v]=edge[i]
    return f.pos(s*(x+w*u),y+.031+h*v*down,n)
  }
  for(let i=1;i<edge.length;i++){
    const a=i-1
    b.quad(ashlar,at(a,0,.089),at(a,.87,.089),at(i,.87,.089),at(i,0,.089))
    b.quad(umber,at(a,0,-.344),at(a,1,-.344),at(i,1,-.344),at(i,0,-.344))
    b.quad(ashlar,at(a,1,-.344),at(a,1,.203),at(i,1,.203),at(i,1,-.344))
    b.quad(cream,at(a,.87,.089),at(a,1,.203),at(i,1,.203),at(i,.87,.089))
  }
  const end=edge.length-1
  b.quad(ashlar,at(end,1,.203),at(end,0,.089),at(end,0,-.344),at(end,1,-.344))
  const u=s*(x+.757*w)
  if(w>1){
    curl(trim,f,u,y+h*.226,.161,s,h*.193)
    curl(trim,f,s*(x+.159*w),y+.698*h,.162,-s,.127*h)
    b.post(ashlar,f.point(s*(r-.067),-.048),y,y+.304,.104,.178,8)
    b.post(cream,f.point(s*(r-.067),-.048),y+.304,y+.651,.166,.024,8)
  }else{
    rod(trim.stone,umber,f.pos(u,y+h*.249,.084),f.pos(u,y+h*.249,.158),h*.156,6)
    rod(trim.stone,cream,f.pos(u,y+h*.249,.157),f.pos(u,y+h*.249,.212),h*.103,6)
  }
}

// Four corner flues with an open, rounded stone hood.
export function cornerFlue({body}:YardWork,f:Frame,s:number){
  const x=s*8.766,n=-.587,y=14.831
  const b=body.stone
  b.box(ashlar,f,x,12.377,n,.64,4.994,.761)
  for(let j=0;j<4;j++)b.box(cream,f,x,11.08+j*1.104,n,.697,.156,.814)
  b.box(cream,f,x,y,n,.932,.237,.937)
  b.box(umber,f,x,y+.123,n,.704,.058,.722)
  for(const u of [-.298,.298])for(const v of [-.299,.299]){
    const at=(t:number)=>f.pos(x+u*Math.cos(t),y+.138+.487*Math.sin(t),n+v*Math.cos(t))
    for(let i=0;i<5;i++)rod(b,ashlar,at(i*.315),at((i+1)*.315),.063,4)
  }
  b.post(cream,f.point(x,n),y+.55,y+.745,.142,.103,8)
  body.iron.post(0x756348,f.point(x,n),y+.729,y+1.018,.061,.018,6)
}
