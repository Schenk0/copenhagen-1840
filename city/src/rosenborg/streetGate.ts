import {type Frame,along,dist,frame,random} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {rod,course,raised} from '../moulding'
import {pediment} from '../order'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {sphere,turnings} from '../trinity/carving'
import {pt} from './site'
import {mark,date} from './royalMark'
import {street,streetWalls} from './westPlan'

const limestone=0xbaa98c,sand=0xcab794,smoke=0x62584d
const half=street.span*.5,h=2.697,rise=1.389
const peak=h+rise+.238

function border({body,trim}:YardWork){
  const r=random(1672)
  for(const path of streetWalls)for(let i=1;i<path.length;i++){
    const a=pt(...path[i-1]),b=pt(...path[i])
    const f=along(a,b),w=dist(a,b)
    const outer=path!==streetWalls[2]
    const y=outer?4.186:3.021
    const brick=body.get(outer?'red':'straw')
    const paint=outer?0xc78f72:0xc2a265
    body.stone.box(0x877663,f,w/2,.165,0,w+.089,.369,.672)
    brick.box(paint,f,w/2,(y+.311)/2,0,w+.08,y-.311,.601)
    body.stone.box(0x988768,f,w/2,y-.051,0,w+.038,.155,.719)
    for(const s of sides){
      trim.stone.box(limestone,f,w/2,y-.124,.335*s,w+.03,.062,.047)
      body.roof.quad(0x963c26,f.pos(0,y,-.398*s),f.pos(w,y,-.398*s),
        f.pos(w,y+.19,0),f.pos(0,y+.19,0))
    }
    const count=Math.floor(w/.198)
    for(let i=0;i<count;i++){
      const u=(i+.5)*w/count,offset=.025*r()
      for(const s of sides)rod(trim.roof,i%5?0x9a4933:0x864633,
        f.pos(u,y-.026,-s*(.402+offset)),f.pos(u,y+.19,0),.067,7)
    }
    rod(body.roof,0x823927,f.pos(0,y+.182,0),f.pos(w,y+.182,0),.077,8)
  }
}

function dressed(w:YardWork,f:Frame,road:boolean){
  const {body,trim}=w
  const p=f.pos
  const archAt=archFace(f,0,h,half,rise)
  const b=body.stone
  for(const s of sides){
    const x=(street.w*.5+half)*.5*s
    const width=street.w*.5-half
    b.box(limestone,f,x,h/2,-.252,width,h,.509)
    b.box(limestone,f,x,(peak+h)/2,-.258,width,peak-h,.522)
    const u=s*2.293
    b.box(sand,f,u,peak*.5,.087,.579,peak,.203)
    for(const [low,high,t] of [[.013,.231,.735],[.212,.881,.643],[.889,3.892,.543],[3.897,4.111,.579]]){
      raised(b,low<.8?0xa6977f:sand,f,u,(low+high)*.5,.153,t,high-low,.107,.018)
    }
    for(const c of [.186,.89,3.931,4.173]){
      course(trim.stone,limestone,f,u-.375,u+.375,c,[
        [-.057,.154],[-.057,.266],[-.026,.298],[.026,.316],[.063,.303],[.089,.347],[.143,.347],[.143,.109]])
    }
    for(const v of [.083,h-.136]){
      b.box(sand,f,s*(half+.169),v+.061,.012,.422,.182,.198)
      b.box(sand,f,s*(half+.034),v+.061,-.241,.159,.179,.532)
    }
    for(const v of [.954,1.764,2.426,3.552])trim.stone.box(0x8b7b63,f,u,v,.258,.51,.012,.008)
    for(const v of [3.197,4.865])trim.stone.box(smoke,f,u,v,.201,.58,.047,.03)
  }
  for(let i=0;i<32;i++){
    const a=archAt(i*Math.PI/32,0,-.006),b0=archAt((i+1)*Math.PI/32,0,-.006)
    b.quad(limestone,a,b0,[b0[0],peak,b0[2]],[a[0],peak,a[2]])
  }
  arch(b,limestone,archAt,0,.274,0,.09,13)
  bead(trim.stone,sand,archAt,.048,.083,.033)
  b.box(limestone,f,0,peak+.311,-.183,street.w+.154,.634,.664)
  course(b,sand,f,-2.896,2.896,peak,[
    [-.139,-.532],[-.139,.178],[-.09,.204],[-.055,.217],[.025,.217],[.035,.291],[.093,.291],[.093,-.388]])
  pediment(body,f,0,peak+.613,.226,2.891,1.423,limestone)
  for(const s of sides){
    b.quad(smoke,p(s*2.983,peak+.733,.352),p(s*2.983,peak+.733,-.565),p(0,peak+2.214,-.565),p(0,peak+2.214,.352))
    trim.stone.box(smoke,f,2.592*s,peak+.537,.156,.323,.039,.096)
  }
  raised(b,sand,f,0,peak+1.236,.209,.791,1.186,.071,.02)
  const readable=frame([f.x,f.z],-f.dx,-f.dz)
  mark(trim,readable,peak+1.146,-.324,1.018)
  if(road)date(trim,readable,peak+.32,-.178)
}

export function approach(work:YardWork){
  border(work)
  const {body,trim}=work
  const {p,w,d}=street
  const outer=along(p[0],p[1]),inner=along(p[2],p[3])
  const f=frame(outer.point(w/2,0),outer.dx,outer.dz)
  dressed(work,f,true)
  dressed(work,frame(inner.point(w/2,0),inner.dx,inner.dz),false)
  const ring=archFace(f,0,h,half,rise)
  for(let i=0;i<32;i++){
    const a=Math.PI*i/32,b=Math.PI*(i+1)/32
    body.stone.quad(0x98836a,ring(a,0,0),ring(b,0,0),ring(b,0,-d),ring(a,0,-d))
  }
  overheadGate([f.point(-half,.272),f.point(half,.272),f.point(half,-d-.252),f.point(-half,-d-.252)],h)
  turnings(body.stone,sand,street.axis,0,0,[[6.473,.427],[6.624,.337],[6.688,.213],[6.72,.224]],8)
  sphere(body.stone,limestone,street.axis,0,6.927,0,.248,12,.264)
  for(const s of sides){
    const g=along(f.point(s*half,0),f.point(s*half,-d))
    wall(body.stone,0x9c8b71,g,0,d,.012,h)
    const iron=0x39312a
    for(const height of [.425,1.724,2.203]){
      trim.iron.box(iron,g,d*.561,height,.038*s,d*.637,.069,.061)
      rod(trim.iron,iron,g.pos(.417,height-.05,.096*s),g.pos(.417,height+.096,.096*s),.052,8)
    }
    for(let k=0;k<11;k++)trim.iron.box(iron,g,.463+k*.127,1.467,.081*s,.026,2.71,.031)
    for(const y of [.137,1.046,2.661,2.799])trim.iron.box(iron,g,1.072,y,.083*s,1.435,.056,.046)
    for(const t of [.411,1.741])trim.iron.box(iron,g,t,1.445,.081*s,.077,2.777,.068)
  }
}
