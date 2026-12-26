import type {Group} from 'three'
import {frame,random,type Frame} from '../geometry'
import {Chapel,gable} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {course,rod} from '../moulding'
import {shifted,sides,wall} from '../mason'
import {pitched} from '../pitched'
import {sphere,turnings} from '../trinity/carving'
import {deck,depth,half,hallCorners,lodge,pt,tables} from './site'

const butter=0xd6ac6c,white=0xe6dabc,cream=0xefe2c4,slate=0x545e57,washed=0xb6c1af
const teal=0x3c5a51,smoke=0x584734,gold=0xdcb361,iron=0x3a3430,oak=0x885230
const height=5.44

// A casement in a hole through both finishes of the wall. The tall lights
// carry sun across the width of the room and let the garden show through.
function casement(w:Chapel,f:Frame,u:number,width:number,low:number,head:number){
  const zinc=w.trim.wood,h=head-low,x0=u-width*.5,x1=u+width*.5
  const p=f.pos
  for(const b of [w.body.get('crownGlass'),w.windows])
    b.quad(b===w.windows?0xffffff:0xc2cec8,p(x0,low,0),p(x0,head,0),p(x1,head,0),p(x1,low,0),3,5)
  for(const x of [x0,x1])w.body.wood.box(white,f,x,(low+head)/2,0,.108,h+.14,.427)
  for(const y of [low,head])w.body.wood.box(white,f,u,y,0,width+.197,.141,.47)
  for(let i=1;i<=3;i++)zinc.box(cream,f,x0+i*width/4,low+h*.5,0,i===2?.071:.024,h,.082)
  for(let i=1;i<6;i++)zinc.box(cream,f,u,low+h*i/6,0,width,i===4?.083:.024,.086)
  w.body.stone.box(0xd0bea2,f,u,low-.088,.14,width+.386,.123,.368)
  for(const s of sides){
    const x=u+s*(width*.5+.115)
    zinc.box(cream,f,x,low+h/2,.196,.146,h+.199,.117)
    zinc.box(0xbfab8c,f,x+s*.051,low+h/2,.258,.019,h+.151,.042)
  }
  w.body.wood.box(white,f,u,head+.114,.18,width+.531,.136,.309)
}

function face(w:Chapel,f:Frame,span:number,front:boolean,door:boolean){
  const {body,trim}=w
  const e=span*.5,stone=body.stone
  const fields=(a:number,b:number,low:number,top:number)=>{
    if(a>=b)return
    wall(body.get('render'),front?butter:0xdfca9e,f,a,b,low,top,.157)
    wall(body.get('render'),0xe6d8bc,f,a,b,low,top,-.168)
  }
  for(const sign of sides){
    const l=sign>0?(door?1.34:0):-e,r=sign>0?e:door?-1.34:0
    stone.box(0xa18569,f,(l+r)*.5,.242,.017,r-l,.59,.409)
    fields(l,r,.49,1.023)
    fields(l,r,4.14,height)
    body.wood.box(teal,f,(l+r)*.5,.868,-.199,r-l,.083,.161)
    body.wood.box(slate,f,(l+r)*.5,.32,-.176,r-l,.28,.189)
    for(let i=0;i<Math.floor((r-l)/.78);i++){
      const u=l+.372+i*.78
      trim.wood.box(washed,f,u,.604,-.204,.675,.384,.072)
      trim.wood.box(0x899586,f,u,.604,-.248,.569,.295,.042)
    }
    const holes=(door?[3.381,6.451,9.521,12.591]:[1.619,3.737]).map(a=>a*sign).sort((a,b)=>a-b)
    const halfLight=door?.82:.61
    let x=l
    for(const u of holes){
      fields(x,u-halfLight,1.023,4.14)
      casement(w,f,u,halfLight*2,1.023,4.14)
      x=u+halfLight
    }
    fields(x,r,1.023,4.14)
    const u=sign*(e-.248)
    stone.box(white,f,u,2.652,.192,.513,4.938,.25)
    for(let i=0;i<10;i++)trim.stone.box(0xd9ccb0,f,u,.833+i*.451,.316,.569,.39,.081)
    stone.box(white,f,u,4.918,.219,.692,.297,.326)
  }
  course(stone,cream,f,-e-.25,e+.25,0,[[4.956,.135],[5.01,.36],[5.19,.376],[5.24,.461],[5.35,.587],[height,.587],[height,.079]])
  if(!door)return
  fields(-1.34,1.34,3.6,height)
  for(const s of sides){
    const edge=s*1.382
    body.wood.box(cream,f,edge,1.944,.069,.209,3.57,.601)
    body.wood.box(teal,f,edge*.995,1.93,-.69,.13,3.475,1.346)
    for(let j=0;j<3;j++){
      trim.wood.box(0x2a463d,f,s*1.382,deck+.576+1.103*j,-.693,.181,.924,1.106)
      trim.wood.box(0x4c7162,f,s*1.382,deck+.576+1.103*j,-.693,.213,.791,.945)
    }
    sphere(trim.iron,gold,f,s*1.245,1.166,-1.153,.076)
    const x=1.858*s
    body.stone.box(cream,f,x,2.598,.285,.412,4.928,.349)
    for(const y of [.387,.631,4.796,4.987])trim.stone.box(white,f,x,y,.285,.671,.174,.541)
  }
  body.wood.box(white,f,0,3.581,.059,3.207,.182,.643)
  body.wood.box(0x33443a,f,0,4.27,.262,3.183,.783,.195)
  for(const y of [3.893,4.648])trim.wood.box(gold,f,0,y,.371,3.28,.051,.041)
  lettering(trim.wood,0xeacf83,f,0,4.151,.372,'ENIGHEDSVÆRN',.243,2.891)
  for(const z of [-1,1])stone.box(0xb9a68e,f,0,.048,z*.61,3.421,.159,.77)
  if(front){
    gable(body,f,0,5.448,.544,2.96,1.536,butter,.834)
    const b=trim.wood
    for(let i=0;i<4;i++)rod(b,[cream,gold,teal,white][i],f.pos(0,6.041,.548+i*.027),f.pos(0,6.041,.589+i*.027),.433-i*.112,22)
    sphere(trim.iron,gold,f,0,6.04,.74,.074)
  }
}

function chandelier(w:Chapel,u:number){
  const f=shifted(lodge,u,0)
  const b=w.trim.iron
  turnings(b,gold,f,0,0,[[2.624,0],[2.718,.096],[2.844,.131],[3.102,.062],[3.223,.139],[3.428,.084],[3.627,.03],[3.731,.09],[3.847,.041]],12)
  b.post(iron,f.point(0,0),3.798,5.141,.017)
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4,x=Math.cos(a),z=Math.sin(a)
    const p=(r:number,y:number)=>f.pos(x*r,y,z*r)
    let q=p(.081,3.142)
    for(let k=1;k<=7;k++){
      const t=k/7,n=p(.079+.681*t,3.14-.218*Math.sin(t*Math.PI)+.077*t)
      rod(b,gold,q,n,.017,5)
      q=n
    }
    const v=f.point(.76*x,.76*z)
    b.post(gold,v,3.222,3.263,.043,.098)
    b.post(gold,v,3.263,3.349,.047,.051)
    w.trim.wood.post(cream,v,3.341,3.56+.05*Math.sin(13*j),.027)
  }
}

function furnishings(w:Chapel){
  const {body,trim}=w,b=body.wood
  const r=random(93899)
  b.box(0x61442d,lodge,0,deck-.121,0,half*2,.193,depth*2)
  for(let i=0;i<44;i++){
    const n=(i+.5)*depth/22-depth
    b.box([0x88603c,0x9c7049,0x976944,0x855b3b][Math.floor(r()*4)],lodge,0,deck-.025,n,half*2,.048,depth/22-.004)
  }
  b.box(0xecdcbf,lodge,0,5.236,0,2*half,.297,2*depth)
  for(let i=-5;i<=5;i++){
    b.box(0xd2c7af,lodge,i*2.844,4.994,0,.233,.237,2*depth)
    trim.wood.box(cream,lodge,i*2.844,4.866,0,.291,.064,2*depth)
  }
  for(const u of [-8.54,0,8.54])chandelier(w,u)
  for(const u of tables)for(const z of [-2.764,2.74]){
    const f=shifted(lodge,u,z)
    b.box(0x714931,f,0,deck+.812,0,3.335,.105,1.195)
    for(const s of sides)for(const t of sides){
      const x=1.418*s,n=.458*t
      b.box(smoke,f,x,deck+.375,n,.1,.753,.1)
      trim.wood.box(oak,f,x,deck+.595,n,.159,.132,.159)
    }
    for(const t of sides){
      b.box(0x34251c,f,0,deck+.733,t*.48,3.145,.128,.088)
      b.box(0x754d31,f,0,deck+.471,1.033*t,3.147,.077,.372)
      for(const s of sides)b.box(smoke,f,s*1.266,deck+.229,1.022*t,.118,.461,.335)
    }
  }
}

export function assemblyRoom(parent:Group){
  const w=new Chapel()
  for(const s of sides){
    face(w,frame(pt(0,depth*s),lodge.dx*s,lodge.dz*s),2*half,s===1,true)
    face(w,frame(pt(half*s,0),-s*lodge.dz,lodge.dx*s),2*depth,false,false)
  }
  pitched(w.body,hallCorners,height,3.63,0x9f4f32,.483)
  for(const u of [-9.514,9.514]){
    w.body.get('render').box(0xd5b587,lodge,u,8.745,.182,.769,3.628,.704)
    w.body.stone.box(cream,lodge,u,10.578,.182,.939,.206,.851)
    w.body.get('red').box(0x84402b,lodge,u,10.834,.182,.693,.317,.572)
  }
  furnishings(w)
  w.sources()
  const at=pt(0,0)
  w.body.finish(parent,'Enighedsværn',at,570)
  w.trim.finish(parent,'Enighedsværn · Salen',at,153)
}
