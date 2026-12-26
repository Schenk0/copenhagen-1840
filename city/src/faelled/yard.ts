import type {Group} from 'three'
import {resident} from '../crowd'
import {along,dist,frame,type Frame,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {MarketCloth} from '../marketCloth'
import {Work,sides} from '../mason'
import {dimensions,dress,type Model} from '../models'
import {rod} from '../moulding'
import type {Activity} from '../people'
import {rectangle} from '../placement'
import {stableHorse} from '../rider'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import {overheadGate,prop} from '../world'
import {box,turn} from './site'

export const oak=0x6a4930,split=0xa58355,tar=0x42352b,iron=0x413c34,flax=0xe6d6b3,
  madder=0x993d31,blue=0x334c61
export const ground=(p:P)=>grade+elevation(...p)
export const floor=(f:Frame,x=0,n=0)=>ground(f.point(x,n))

export function stand(f:Frame,x:number,n:number,u:number,v:number,clothes:number,act:Activity='watch'){
  const p=f.point(x,n),q=f.point(u,v)
  resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),clothes,act,ground(p))
}

export function pile(f:Frame,name:Model,x:number,n:number,yaw=0,k=1){
  const [w,,d]=dimensions[name]
  const y=floor(f,x,n)
  dress(f)(name,x,y,n,yaw,k)
  prop(rectangle(f,x,n,w*k*.928,d*k*.928,yaw))
  return y
}

export function tether(parent:Group,f:Frame,x:number,n:number,a:number,coat:number){
  const g=turn(f,x,n,a)
  stableHorse(parent,[g.x,g.z],floor(g),Math.atan2(-g.dz,g.dx),coat)
}

export class Yard{
  body=new Work()
  trim=new Work()
  cloth=new MarketCloth()
  finish(parent:Group,label:string,f:Frame,far=394,near=147){
    this.cloth.mesh(this.body.group)
    this.body.finish(parent,label,[f.x,f.z],far)
    this.trim.finish(parent,label+' · i gaarden',[f.x,f.z],near)
  }

  // The town builders use a common zero level. Raise only the new
  // vertices so houses at different elevations share the same buffers.
  raise(y:number,build:()=>void){
    const materials=['render','red','straw','wood','iron','stone','roof','windows','water','chips'] as const
    const batches=[this.body,this.trim].flatMap(b=>materials.map(m=>b.get(m).xyz))
    const offsets=batches.map(b=>b.length)
    build()
    batches.forEach((v,j)=>{
      for(let i=offsets[j]+1;i<v.length;i+=3)v[i]+=y
    })
  }
}

// Riven rails follow the small changes of level between every post.
export function rail({body,trim}:Yard,a:P,b:P,style:'hurdle'|'rails'|'boards'='rails'){
  const f=along(a,b),l=dist(a,b)
  const close=style==='hurdle'
  const bays=Math.ceil(l/(close?2.16:3.817)),step=l/bays
  const tone=close?0x876b42:style==='boards'?0x977045:0x705238
  prop(box(f,l/2,0,l+.108,.15))
  let bottom=ground(a)
  for(let j=0;j<=bays;j++){
    const u=j*step,y=floor(f,u)
    body.wood.post(tone,f.point(u,0),y-.07,y+1.23+.065*Math.sin(j*4),close?.061:.091,close?.047:.079,6)
    if(j){
      const count=close?5:style==='boards'?3:2
      for(let k=0;k<count;k++){
        const d=1.044-k*(close?.213:style==='boards'?.323:.557)
        const n=.048*(close&&j%2?1:-1)
        const lo=f.pos(u-step,bottom+d,n),hi=f.pos(u,y+d,n)
        if(close)rod(trim.wood,tone,lo,hi,.029,5)
        else beam(body.wood,style==='boards'?split:tone,lo,hi,.066,style==='boards'?.197:.103,0)
      }
      if(close){
        rod(body.wood,split,f.pos(u-step,bottom+.171,0),f.pos(u,y+1.09,0),.04,5)
        for(let i=1;i<=2;i++){
          const v=u-step*i/3
          const t=floor(f,v)
          trim.wood.post(tone,f.point(v,0),t+.084,t+1.14,.026,.023,5)
        }
      }
    }
    bottom=y
  }
}

export function pennon({body,cloth}:Yard,p:P,height:number,shade:number,span=2.723){
  const h=ground(p)+height
  const f=frame(p,.954,-.3)
  body.wood.post(oak,p,h-height-.08,h+.128,.092,.043)
  body.iron.post(iron,p,h-height,h-height+.814,.107,.099)
  sphere(body.iron,0xae8957,f,0,h+.164,0,.104)
  prop(box(f,0,0,.194,.194))
  for(const stripe of [0,1]){
    const c=stripe?flax:shade
    cloth.patch(19,3,span,{field:c,trim:c,braid:0},(u,v)=>{
      const t=(stripe+v)/2
      return {p:f.pos(.021+span*u,h-span*(.116*u+.286*t*(1-u)),span*u*.066*Math.sin(10*u+t)),
        grain:[span*u,.286*t*span],slack:1.291*u,hem:.238}
    })
  }
}

// Reusable shade for the milk pails and an open race committee tent.
// The corners take the whole roof, leaving a clear path through.
export function canopy({body,trim,cloth}:Yard,f:Frame,w:number,d:number,dyed:boolean){
  const eaves=floor(f)+2.71,top=eaves+1.779
  for(const s of sides){
    for(const t of sides){
      const x=s*w,n=t*d
      body.wood.post(oak,f.point(x,n),floor(f,x,n)-.051,eaves+.191,.096,.073)
      trim.iron.post(iron,f.point(x,n),eaves-.028,eaves+.013,.092)
      beam(body.wood,oak,f.pos(x,eaves-.079,n),f.pos(x,top,0),.137,.113,0)
      beam(trim.wood,oak,f.pos(x,eaves-.558,n),f.pos(x-.578*s,eaves-.077,n),.106,.108,0)
    }
    body.wood.box(oak,f,0,eaves-.046,s*d,2*w+.272,.144,.129)
    const panels=dyed?9:4
    for(let j=0;j<panels;j++){
      const c=dyed&&j%2===0?madder:j%2?0xe7d8b8:0xd9c699
      const x=(u:number)=>(w+.211)*((u+j)*2/panels-1)
      const spec={field:c,trim:dyed?0xe3bd7a:0xbf9a70,braid:dyed?3:0}
      cloth.patch(4,8,2*w/panels,spec,(u,v)=>{
        const billow=Math.sin(Math.PI*v)
        const sag=.137*billow+.016*Math.sin(26*x(u))
        return {p:f.pos(x(u),top+.082-(top-eaves)*v-sag,s*v*(d+.109)),
          grain:[u*2*w/panels,v*d*1.12],slack:.129*billow,hem:v*d}
      })
      cloth.patch(6,3,2*w/panels,spec,(u,v)=>{
        const drop=.21+.146*Math.sin(Math.PI*u)
        return {p:f.pos(x(u),eaves+.067-v*drop,s*(d+.109+.074*v)),
          grain:[u*2*w/panels,v*drop],slack:v*.342,hem:drop*(1-v)}
      })
    }
  }
  body.wood.box(oak,f,0,top-.009,0,2*w+.656,.16,.152)
  overheadGate(box(f,0,0,2*w,2*d),eaves-.17)
}

export function dray(w:Yard,f:Frame,load:'bark'|'pails'|'timber'|'field'){
  const put=dress(f)
  const h=floor(f)
  const shade=load==='bark'?0xc2a083:load==='pails'?0xc5c8bb:0xbab5a4
  put('wain',0,h,0,0,1,0,0,shade)
  put('shafts',.976,h,0,0,1,0,0,shade)
  for(const side of sides){
    for(const j of [0,1]){
      const x=j?.976:-.973
      put(j?'forewheel':'hindwheel',x,floor(f,x,side*.769)+(j?.513:.641),side*.769,
        side<0?0:Math.PI,1,0,0,shade)
    }
    const p=f.point(3.616,side*.513)
    w.trim.wood.post(oak,p,ground(p),h+.722,.041,.046)
  }
  prop(box(f,0,0,2.994,1.816))
  prop(box(f,2.645,0,2.262,1.112))
  if(load==='pails'){
    put('nested',-.717,h+.886,0,0,1.164)
    put('washTub',.138,h+.886,-.142,-.164)
    put('pail',.731,h+.886,.044)
    put('waterPail',.585,h+.886,.409,.198)
  }else if(load==='field'){
    put('chest',-.74,h+.886,-.012)
    put('cask',.039,h+.888,-.043,.831)
    put('case',.79,h+.887,-.211)
    put('sack',.77,h+.887,.263)
  }else{
    for(let i=0;i<8;i++){
      const n=(i%3-1)*.319,y=h+1.043+.263*Math.floor(i/3)
      const len=(load==='bark'?1.21:2.03)+.151*Math.sin(i*1.682)
      rod(w.body.wood,[0x614936,0x816343,0x71573d][i%3],f.pos(-len,y,n),f.pos(len,y,n),.151,8)
      for(const s of sides)rod(w.trim.wood,0xb69365,f.pos(len*s,y,n),f.pos(len*s+s*.013,y,n),.121,8)
    }
  }
}
