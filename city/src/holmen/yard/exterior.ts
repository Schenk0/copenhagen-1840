import {resident} from '../../crowd'
import {type Frame,type P,random} from '../../geometry'
import {cornice,sides,wall} from '../../mason'
import {rod} from '../../moulding'
import {pierced,recess} from '../../palace/masonry'
import type {Activity} from '../../people'
import type {YardWork} from '../../wing'
import {glass,warehouse} from '../../windows'
import {doorLeaf,iron,lime,type Light,reveal,shadow} from '../stonework'
import {face,type House} from './plan'

export const slate=0x42464a, oxblood=0x774331, clay=0xac5739, soot=0x493f33
export const pine=0x806344, tar=0x443832, teal=0x394741, ash=0xaa9e8a

export function onDuty(here:P,facing:P,id:number,action:Activity='wait'){
  resident(here,Math.atan2(facing[0]-here[0],facing[1]-here[1]),id,action)
}

export type Bay=Light&{type?:'door'|'hatch'|'cellar'|'store'|'passage'|'clear';tone?:number}
type Wall={eave:number,paint:number,base?:number,sash?:number,cap?:number,drain?:boolean}

export function plank(work:YardWork,f:Frame,{x,y,w,h,tone=teal}:Bay,n:number){
  const {body,trim}=work
  const mid=y+h*.5
  wall(body.wood,tar,f,x-w*.5,x+w*.5,y,y+h,n-.046)
  const count=2*Math.ceil(w/.401)
  const rng=random(Math.round((x+f.x)*56))
  const step=w/count
  for(let i=0;i<count;i++){
    const u=x-w*.5+step*(i+.5)
    body.wood.box(tone,f,u,mid,n-.028+rng()*.011,step-(i===count/2||i===count/2-1?.013:.006),h-.022,.061)
  }
  for(const s of sides){
    const u=x+w*.251*s
    for(const z of [-1,1]){
      const t=mid+h*.36*z
      trim.wood.box(tone,f,u,t,n+.019,w*.468,.123,.062)
      trim.iron.box(iron,f,x+w*.322*s,t,n+.063,w*.394,.047,.021)
      trim.iron.box(iron,f,x+w*.471*s,t,n+.073,.053,.141,.032)
    }
    const l=x+w*.059*s,r=x+w*.446*s
    rod(trim.wood,tone,f.pos(l,mid+h*.339,n+.016),f.pos(r,mid-h*.34,n+.016),.058,4)
  }
  trim.iron.box(iron,f,x,y+Math.min(.877,h*.49),n+.057,.267,.059,.063)
}

function drainpipe({trim}:YardWork,f:Frame,x:number,h:number){
  const iron=trim.iron
  const p=(n:number,y:number)=>f.pos(x,y,n)
  rod(iron,0x645a4f,p(.113,.39),p(.113,h-.582),.064,8)
  rod(iron,0x675d53,p(.113,h-.582),p(.305,h-.309),.068,8)
  rod(iron,0x70685e,p(.305,h-.309),p(.305,h),.081,8)
  rod(iron,0x584e42,p(.113,.39),p(.358,.167),.071)
  for(let y=.43;y<h-.51;y+=2.34)iron.box(0x443a32,f,x,y,.095,.189,.067,.201)
}

// A continuous plane with real cutouts. Give distant storehouses deep
// pockets of shadow even when the ironwork has gone out of view.
export function elevation(work:YardWork,f:Frame,w:number,wallStyle:Wall,bays:Bay[]){
  const {body,trim}=work
  const {paint,eave,base=.385,sash=0xb9ae95,cap=lime}=wallStyle
  pierced(body.get('render'),f,w,paint,eave,bays)
  let start=0
  for(const bay of bays)if(bay.type==='passage'){
    const end=bay.x-bay.w/2
    body.stone.box(0x9a8b7b,f,(start+end)/2,base*.5-.041,.001,end-start,base+.048,.083)
    start=bay.x+bay.w/2
  }
  body.stone.box(0x9a8b7b,f,(w+start)*.5,base*.5-.041,.001,w-start,base+.048,.083)
  cornice(body,f,w,eave-.024,cap)
  const index=Math.round(Math.abs(f.x*13+f.z*71))
  for(const [j,v] of bays.entries()){
    if(v.type==='passage'){
      recess(body.stone,f,v,cap,.28)
      continue
    }
    if(v.type==='door'){
      doorLeaf(work,f,v,.221,v.tone??teal)
      const num=Math.round(v.y/.17)
      for(let i=0;i<num;i++){
        const step=v.y*(num-i)/num
        body.stone.box(ash,f,v.x,step*.5,.176+i*.234,v.w+.42,step,.378)
      }
      continue
    }
    const {x,y,w:width,h,tone}=v
    const l=x-width/2,r=x+width/2
    if(v.rise)reveal(work,f,v,.216,paint)
    else recess(body.stone,f,v,shadow,.216)
    if(v.type==='hatch')plank(work,f,v,-.133)
    else if(v.type==='cellar'){
      wall(body.wood,0x292620,f,l,r,y,y+h,-.191)
      const m=Math.ceil(width/.136)
      for(let i=1;i<m;i++)trim.iron.box(iron,f,l+i*width/m,y+h*.5,-.076,.023,h,.032)
      trim.iron.box(iron,f,x,y+h*.519,-.065,width,.036,.031)
    }else{
      const p=(u:number,z:number)=>f.pos(u,z,-.205)
      const c=tone??sash
      if(v.type==='clear')body.get('crownGlass').quad(0xcfdad7,p(l,y),p(l,y+h),p(r,y+h),p(r,y),4,6)
      else glass(body.panes,c,index+j,p(l,y),p(l,y+h),p(r,y+h),p(r,y),v.type==='store'?warehouse:-1,true)
      for(const u of [l+.027,x,r-.027])trim.wood.box(c,f,u,y+h*.5,-.157,.056,h,.122)
      for(const t of [y+.031,y+h*.656,y+h-.041])trim.wood.box(c,f,x,t,-.159,width,.066,.099)
    }
    if(y>.13)body.stone.box(ash,f,x,y-.057,-.036,width+.145,.113,.382)
  }
  if(wallStyle.drain)for(const x of [.317,w-.317])drainpipe(work,f,x,eave)
}

export function rows(w:number,count:number,tiers:readonly [number,number][],width=1.289){
  return tiers.flatMap(([y,h])=>Array.from({length:count},(_,i):Bay=>({x:w*(i+.5)/count,y,h,w:width})))
}

// Two roof pitches, with or without end hips. Match the size and direction
// of the curved tiles across all four breaks in the eaves.
export function mansard({body}:YardWork,h:House,base:number,breakHeight:number,rise:number,tile:number,
  brake:number,hip=true){
  const {f,w,depth}=h
  const e=.357
  for(let i=0;i<4;i++){
    if(i%2!==0&&!hip)continue
    const {f:side,w:span}=face(h,i)
    const p=side.pos
    const inset=i%2===0&&!hip?0:brake
    const ridge=i%2===0&&!hip?0:Math.min(depth*.5,w*.469)
    const layers=[
      [-e,base,-e],
      [brake,base+breakHeight,inset],
      [i%2===0?depth/2:ridge,base+rise,i%2===0?ridge:depth/2]
    ]
    for(let j=1;j<3;j++){
      const [a,y,l]=layers[j-1],[b,z,r]=layers[j]
      const v=Math.hypot(b-a,z-y)/1.984
      const A=p(l,y,-a),B=p(r,z,-b),C=p(span-r,z,-b),D=p(span-l,y,-a)
      body.roof.tri(tile,A,B,D,[l/2.09,0],[r/2.09,v],[(span-l)/2.09,0])
      if(span-2*r>.01)body.roof.tri(tile,B,C,D,[r/2.09,v],[(span-r)/2.09,v],[(span-l)/2.09,0])
      if(hip)rod(body.wood,tile,A,B,.094)
      if(j===1)rod(body.iron,0x615745,B,C,.064)
    }
    body.wood.box(0x655346,side,span*.5,base-.036,.189,span+.672,.102,.384)
    rod(body.iron,0x62584d,p(-e,base,.354),p(span+e,base,.354),.082,7)
  }
  const ridge=hip?Math.min(depth*.5,w*.469):0
  rod(body.wood,tile,f.pos(ridge,base+rise,-depth*.5),f.pos(w-ridge,base+rise,-depth*.5),.117,7)
}

export function stacks({body}:YardWork,h:House,top:number,positions:number[],paint=0x9d8b73){
  for(const u of positions){
    const {f,w,depth}=h
    const x=u*w,n=-depth*.5
    body.stone.box(paint,f,x,top-.533,n,.833,3.546,.783)
    body.stone.box(ash,f,x,top+1.068,n,.927,.193,.881)
    body.stone.box(soot,f,x,top+1.314,n,1.017,.161,.972)
    body.wood.box(0x29241e,f,x,top+1.404,n,.699,.023,.685)
  }
}

export function gabled({body}:YardWork,h:House,base:number,rise:number,tile:number,paint:number){
  const {w,f,depth}=h
  const p=f.pos
  const ridge=base+rise
  for(const s of sides){
    const n=-depth*.5+s*(depth*.5+.31),r=-depth*.5
    body.roof.quad(tile,p(-.294,base,n),p(-.294,ridge,r),p(w+.294,ridge,r),p(w+.294,base,n),
      (w+.588)/2.09,Math.hypot(n-r,rise)/1.984)
    body.wood.box(soot,f,w*.5,base-.035,n-s*.16,w+.61,.116,.327)
    for(const u of [-.283,w+.283])rod(body.wood,ash,p(u,base,n),p(u,ridge,r),.076)
  }
  rod(body.wood,tile,p(-.33,ridge,-depth*.5),p(w+.33,ridge,-depth*.5),.107,8)
  for(const i of [1,3]){
    const {pos}=face(h,i).f
    body.get('render').tri(paint,pos(0,base,0),pos(depth/2,ridge,0),pos(depth,base,0),
      [0,20.1],[.5,22],[1,20.1])
  }
}
