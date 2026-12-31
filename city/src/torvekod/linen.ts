import type {Frame,P,V} from '../geometry'
import type {Chapel} from '../latin/craft'
import {brass,iron,oak,walnut} from '../latin/craft'
import {sides} from '../mason'
import {MarketCloth,type ClothPoint} from '../marketCloth'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {sphere,turnings} from '../trinity/carving'
import {overheadGate} from '../world'

const {PI,cos,sin}=Math
const flax=0xefdcb1

// A portable shade in ten sewn gores. The short ribs keep the corners
// taut, while the bays belly out and the loose valance turns in the wind.
export function parasol(w:Chapel,cloth:MarketCloth,f:Frame,blue=false){
  const x=blue?-.64:.744,n=-.274
  const peak=blue?2.839:2.991,radius=blue?1.587:1.824
  const low=peak-.635,sectors=10
  const direction=blue?.426:-.133
  const rim:P[]=[]
  const dye=blue?0x536e76:0xad6143
  const pole=f.point(x,n),p=f.pos
  w.body.wood.post(walnut,pole,.015,peak+.108,.044,.031,10)
  turnings(w.trim.iron,brass,f,x,n,[[low-.066,.042],[low-.037,.063],[low+.042,.069],
    [low+.071,.051],[low+.076,.034]],12)
  sphere(w.trim.wood,oak,f,x,peak+.114,n,.064,12,.091)
  for(let i=0;i<sectors;i++){
    const a=direction+2*PI*i/sectors,b=a+2*PI/sectors
    const spec={field:blue?0xe7d8b8:0xe7c592,trim:dye,braid:0}
    const canopy=(u:number,v:number,t=0):ClothPoint=>{
      const slack=sin(PI*u)
      const dx=cos(a)*(1-u)+cos(b)*u,dn=sin(a)*(1-u)+sin(b)*u
      const fold=.018*sin(19*u+2*i+v)+.007*cos(52*u+i-v*2)
      const r=.024+(radius-.024)*v+slack*(v*v*fold+.041*t)
      const drop=.116+.064*slack+fold*.481*slack
      const h=peak-.271*v-.364*v*v+.085*dx*v-.076*dn*v+
        slack*((fold-.073)*v+.031*sin(v*PI))-t*drop
      return {p:p(x+dx*r,h,n+dn*r),grain:[u*r*.618,v*(radius+.136)+t*drop],
        hem:(1-v)*radius+(1-t)*drop,slack:slack*(v*v*.198+t*.687)}
    }
    const width=radius*.618
    cloth.patch(8,7,width,spec,canopy)
    cloth.patch(8,2,width,spec,(u,v)=>canopy(u,1,v))
    const rib=(j:number):V=>{
      const [x,y,z]=canopy(0,j/6).p
      return [x,y-.024,z]
    }
    rim.push(f.point(x+radius*cos(a),n+radius*sin(a)))
    for(let j=0;j<6;j++)rod(w.trim.wood,oak,rib(j),rib(j+1),.012,5)
    rod(w.trim.iron,iron,p(x,low,n),rib(3),.011,5)
    const [u,h,v]=rib(6)
    w.trim.iron.post(brass,[u,v],h-.039,h+.012,.018,.017,7)
  }
  overheadGate(rim,low-.29)
}

// Open on every side. The two uprights clamp to the trestles. A pair
// of projecting spars carries a linen fly over the balance and its pans.
export function fly(w:Chapel,cloth:MarketCloth,f:Frame){
  const spec={field:flax,trim:0x834333,braid:7}
  const width=3.959,back=-1.263,front=1.039
  const edge=(u:number,v:number,t=0):ClothPoint=>{
    const free=sin(PI*u)
    const fold=sin(u*43.2+v)+.47*cos(u*78.24-v*3.1)
    const y=2.447+.093*(u-.5)+.482*sin(PI*v)-.096*free-.04*v+fold*.023*free
    const drape=.156+free*fold*.024
    return {p:f.pos(width*(u-.5),y-t*drape,back+(front-back)*v+t*(.032+free*fold*.036)),
      grain:[u*width,v*2.559+t*drape],slack:free*(.213*v+.601*t),hem:(1-v)*2.56+(1-t)*drape}
  }
  cloth.patch(52,12,width,spec,edge)
  cloth.patch(52,3,width,spec,(u,t)=>edge(u,1,t))
  const spar=(u:number,v:number):V=>{
    const [x,h,z]=edge(u,v).p
    return [x,h-.036,z]
  }
  for(const s of sides){
    const u=s>0?1:0,x=s*(width*.5-.014)
    const centre=spar(u,.5)
    const peg=f.pos(x,1.964,-.332)
    w.body.wood.post(walnut,f.point(x,-.332),.012,centre[1]+.132,.047,.034,9)
    for(let k=0;k<8;k++)rod(w.body.wood,oak,spar(u,k/8),spar(u,(k+1)/8),.025,7)
    for(const dir of [0,1])rod(w.trim.wood,oak,peg,spar(u,dir),.023)
    for(const h of [1.907,1.952,2.724,2.764])
      w.trim.iron.post(iron,f.point(x,-.332),h,h+.023,.051,.051,9)
  }
  for(let k=0;k<10;k++)rod(w.trim.wood,walnut,spar(k/10,.5),spar((k+1)/10,.5),.034)
  overheadGate(rectangle(f,0,(front+back)*.5,width,front-back),2.084)
}

// The wagon seat remains outside the cover. Bend split-wood hoops over
// the rack and hitch a worn oilcloth across the tubs behind the driver.
export function wagonTilt(w:Chapel,cloth:MarketCloth,f:Frame){
  const x0=-1.299,x1=.583
  const spec={field:0x65594a,trim:0xc2aa7e,braid:1}
  function point(u:number,v:number,t=0):ClothPoint{
    const arc=v*PI
    const dip=sin(PI*u*3)**2
    const fold=.023*sin(u*24.23+v*1.94)+.009*cos(u*68.37-v)
    const w=.732-.033*dip+t*(.045+fold)
    const y=1.451+(1.038-.084*dip)*sin(arc)+.087*u+fold*dip-.33*t
    return {p:f.pos(x0+u*(x1-x0),y,w*cos(arc)),
      grain:[u*(x1-x0),2.87*v+.33*t],hem:2.87*Math.min(v,1-v)+.33*(1-t),slack:.368*t+.153*dip}
  }
  cloth.patch(36,24,x1-x0,spec,point)
  for(const v of [0,1])cloth.patch(36,3,x1-x0,spec,(u,t)=>point(u,v,t))
  for(let j=0;j<=3;j++){
    const pin=(i:number):V=>{
      const [x,y,z]=point(j/3,i/14).p
      return [x,y-.027,z]
    }
    for(let i=0;i<14;i++)rod(w.trim.wood,oak,pin(i),pin(i+1),.017,6)
    for(const s of sides){
      const x=x0+(x1-x0)*j/3
      rod(w.trim.wood,walnut,f.pos(x,1.193,s*.673),pin(s>0?0:14),.021,6)
      rod(w.trim.wood,0xb19565,f.pos(x-.097,1.359,s*.788),f.pos(x,1.139,s*.713),.009,5)
    }
  }
}
