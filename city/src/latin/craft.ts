import {Batch,type Frame,type P, type V} from '../geometry'
import {DoubleSide,MeshBasicMaterial} from 'three'
import {sides,Work} from '../mason'
import {course,rod} from '../moulding'
import {turnings} from '../trinity/carving'

export const limestone=0xcfbd9f, cream=0xe6d7bb, light=0xf5ebd6
export const rust=0xba9e89, mortar=0xc6ad9a,grey=0x9e9186,ash=0x625448
export const sandstone=0xc7ab92,stone=0xb9a890,deep=0x8e7967
export const plaster=0xeee4d3,shadow=0xd2c6af,ivory=0xfff8ea
export const copper=0x6a8b7b,gilt=0xedb541,bronze=0xad7332,iron=0x332f2c,brass=0xc79242
export const walnut=0x71442b,oak=0x875b35,dark=0x4c301e

export type Workshop={body:Work; trim:Work; fine:Work}
export class Chapel implements Workshop {
  body=new Work()
  trim=new Work('honed')
  fine=new Work('honed')
  skylight=new Batch()
  windows=new Batch()
  // Source polygons for the offline illumination pass. Crown glass is
  // separate so the daylight apertures remain truly transparent in play.
  sources(){
    const m=new MeshBasicMaterial({side:DoubleSide,vertexColors:true})
    for(const [b,name] of [[this.skylight,'Vor Frue skylight'],[this.windows,'Vor Frue window']] as const){
      const o=b.mesh(this.body.group,m,false)
      if(!o)continue
      o.name=name
      o.visible=false
    }
  }
}

export function pier(b:Batch,c:number,f:Frame,a:number,d:number,lo:number,hi:number,n:number,w:number){
  if(d>a&&hi>lo)b.box(c,f,(a+d)*.5,(lo+hi)*.5,n,(d-a),hi-lo,w)
}

export function cutArch(b:Batch,c:number,f:Frame,x:number,low:number,r:number,spring:number,top:number,n:number,d:number,segments=16){
  const at=(i:number,z:number)=>f.pos(x-r*Math.cos(i*Math.PI/segments),spring+r*Math.sin(i*Math.PI/segments),z)
  for(const z of [n,d]){
    for(let i=0;i<segments;i++){
      const a=at(i,z),e=at(i+1,z)
      b.quad(c,a,[a[0],top,a[2]],[e[0],top,e[2]],e)
    }
  }
  for(const s of sides){
    const u=x+r*s
    b.quad(c,f.pos(u,low,n),f.pos(u,spring,n),f.pos(u,spring,d),f.pos(u,low,d))
  }
  for(let i=0;i<segments;i++)b.quad(c,at(i,n),at(i,d),at(i+1,d),at(i+1,n))
}

// A stepped profile which follows an edge of arbitrary inclination.
export function rake(b:Batch,c:number,f:Frame,a:P,d:P,profile:P[]){
  const rise=d[1]-a[1],run=d[0]-a[0],len=Math.hypot(run,rise)
  const at=([u,y]:P,[v,n]:P)=>f.pos(u-v*rise/len,y+v*run/len,n)
  for(let i=1;i<profile.length;i++)b.quad(c,at(a,profile[i-1]),at(d,profile[i-1]),at(d,profile[i]),at(a,profile[i]))
}

export function gable(b:Work,f:Frame,u:number,h:number,n:number,half:number,rise:number,c:number,weight=1){
  const at=f.pos
  b.stone.tri(c,at(u-half,h,n),at(u,h+rise,n),at(u+half,h,n))
  const profile:P[]=[[-.071,-.511],[-.071,.058],[.021,.18],[.075,.18],[.131,.267],[.185,.267],[.194,-.548]]
  const section=profile.map(([v,e]):P=>[v*weight,n+e*weight])
  course(b.stone,c,f,u-half-.106*weight,u+half+.106*weight,h,section)
  const apex:P=[u,h+rise]
  const edge=half+.107*weight
  rake(b.stone,c,f,[u-edge,h],apex,section)
  rake(b.stone,c,f,apex,[u+edge,h],section)
}

export function doric(work:Workshop,f:Frame,x:number,n:number,base:number,high:number,r:number,c:number,colonnade=false){
  const {body,trim}=work
  const p=f.point(x,n),shaft=body.get('whitewash')
  const count=colonnade?32:20
  const cap=high-r*.926
  const m=base+(high-base)*.43
  if(colonnade){
    // Oil-painted plaster over masonry, above a pale lower drum. Retain
    // the shadow at the bottom of each flute on the shaded west front.
    const at=(k:number,t:number,y:number,d:number)=>{
      const a=Math.PI*(k+t)/10
      const u=d*r*(1-.063*Math.sin(Math.PI*t))
      return f.pos(x+u*Math.cos(a),y,n+u*Math.sin(a))
    }
    for(let i=0;i<20;i++)for(let j=0;j<4;j++){
      const a=j/4,b=(j+1)/4
      const tone=j===1||j===2?0xd4c5ac:c
      shaft.quad(tone,at(i,a,base,1),at(i,a,m,.973),at(i,b,m,.973),at(i,b,base,1))
      shaft.quad(tone,at(i,a,m,.973),at(i,a,cap,.84),at(i,b,cap,.84),at(i,b,m,.973))
    }
  }else{
    shaft.post(c,p,base,m,r,r*.973,count)
    shaft.post(c,p,m,cap,r*.973,r*.84,count)
  }
  const qualities:P[]=[[0,.84],[.051,.863],[.104,.865],[.136,.821],[.213,.831],[.284,.905],[.34,1.033],[.433,1.161],[.523,1.194],[.616,1.204]]
  turnings(trim.stone,c,f,x,n,qualities.map(([a,b])=>[cap+a*r,b*r]),count)
  body.stone.box(c,f,x,high-.156*r,n,2.553*r,.326*r,2.553*r)
  body.stone.post(c,p,cap-.016,high-.22*r,.794*r,1.047*r,count)
  if(colonnade){
    trim.stone.post(0xc8b699,p,base,base+.093,r+.014,r+.008,count)
    trim.stone.post(0xe4d5bb,p,base+.093,base+.572*r,r+.008,r+.002,count)
    for(const level of [.039,.129,.19])trim.stone.post(c,p,cap-level*r,cap-(level-.032)*r,r*.881,r*.876,count)
  }else{
    for(let j=0;j<count;j++){
      const angle=Math.PI*2*j/count
      const at=(l:number,v:number,t:number):V=>f.pos(x+r*l*Math.cos(angle+v),cap+r*t,n+r*l*Math.sin(angle+v))
      trim.stone.tri(c,at(.865,-.141,-.009),at(.865,.141,-.009),at(.866,0,-.394))
    }
  }
}

export function coffer(b:Batch,c:number,at:(i:number,j:number,z:number)=>V,p:P[],fill=c){
  const corner=(a:number,[inset,height]:P)=>{
    const i=a===1||a===2?inset:1-inset,j=a<2?inset:1-inset
    return at(i,j,height)
  }
  for(let i=1;i<p.length;i++){
    for(let j=0;j<4;j++)b.quad(c,corner(j,p[i-1]),corner((j+1)%4,p[i-1]),corner((j+1)%4,p[i]),corner(j,p[i]))
  }
  const last=p[p.length-1]
  b.quad(fill,corner(0,last),corner(1,last),corner(2,last),corner(3,last))
}

export function grille(b:Batch,f:Frame,x:number,h:number,n:number,w:number,y:number,count=9){
  for(const s of sides)b.box(iron,f,x,h+s*y*.5,n,w+.038,.044,.058)
  for(let j=0;j<=count;j++)rod(b,iron,f.pos(x+w*(j/count-.5),h-y*.5,n),f.pos(x+w*(j/count-.5),h+y*.5,n),.016,5)
}
