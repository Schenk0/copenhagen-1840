import {type Batch,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {archTop,fold,mould,pointed} from '../trinity/carving'
import {type Chapel,cream,grey,iron,pier,plaster} from './craft'

export const chalk=0xd1bb93,vermillion=0x9d5438
export const stoneWall=0xb7a58d,marl=0xbba581,slate=0x4c4946,sage=0x405448
export const plasterwork=(w:Chapel)=>w.body.get('render')
export const white=(w:Chapel)=>w.body.get('whitewash')

export function infill(w:Chapel,f:Frame,a:number,b:number,y:number,top:number,thick:number,c=chalk){
  if(b<=a||top<=y)return
  pier(plasterwork(w),c,f,a,b,y,top,-thick*.5,thick)
  white(w).quad(plaster,f.pos(a,y,-thick-.006),f.pos(a,top,-thick-.006),f.pos(b,top,-thick-.006),f.pos(b,y,-thick-.006))
}
type Aperture={
  x:number
  bottom:number
  spring:number
  rise:number
  half:number
  thick:number
  top:number
  blind?:boolean
  tower?:boolean
}
const atGlass=-.282

function traceries(w:Chapel,f:Frame,x:number,low:number,spring:number,r:number,rise:number,tower:boolean){
  const at=f.pos
  const head=pointed(f,x,spring,r,rise)
  const {trim,fine}=w
  const tint=0x4e473f
  const z=atGlass+.037
  // The drawing shows three tall lights beneath an interlaced crown.
  const cap=pointed(f,x,spring-.044,r*.354,.579*r)
  for(const s of sides){
    const u=x+s*r*.331
    trim.iron.box(tint,f,u,(spring+low)*.5,z,.052,spring-low,.089)
    if(tower)continue
    for(const a of [0,1]){
      const arc=pointed(f,x+s*r*(a?.664:.337),spring+.02,r*.323,.536*r)
      mould(trim.iron,tint,arc,[[-.017,z-.029],[.017,z-.029],[.017,z+.035],[-.017,z+.035]],8)
    }
    const p=f.pos(x,spring+r*.52,z)
    rod(trim.iron,tint,p,at(x+s*r*.488,spring+r*.989,z),.019,5)
    for(const [a,d] of [[.5,.87],[.69,.67]])rod(fine.iron,iron,at(x+s*r*a,spring+rise*d,z-.027),p,.008,4)
  }
  if(!tower)mould(trim.iron,tint,cap,[[-.023,z],[.024,z]],8)
  const split=Math.round((spring-low)/.774)
  for(let i=0;i<split*3;i++){
    const level=low+(spring-low)*i/(split*3)
    const b=i%3?.012:.041
    const bars=i%3?fine:trim
    bars.iron.box(tint,f,x,level,z-.022,2*r,b,b)
  }
  const n=tower?12:9
  for(let j=1;j<n;j++){
    const t=j/n,u=x+(t*2-1)*r
    if(j%(n/3)===0)continue
    fine.iron.box(tint,f,u,(spring+low)*.5,z-.023,.014,spring-low,.018)
  }
  if(tower){
    for(const s of sides){
      const p=at(x+s*r*.331,spring,z)
      rod(trim.iron,iron,p,at(x+s*r*.331,spring+rise*.816,z),.023)
    }
  }
  mould(trim.iron,tint,head,[[-.039,z-.046],[0,z-.071],[.039,z],[.011,z+.071],[-.039,z+.023]],20)
}

function glass(b:Batch,c:number,f:Frame,x:number,y:number,spring:number,r:number,rise:number,n:number){
  const steps=20,head=pointed(f,x,spring,r,rise)
  const lower=f.pos(x-r,y,n),upper=f.pos(x-r,spring,n)
  b.quad(c,lower,upper,f.pos(x+r,spring,n),f.pos(x+r,y,n),9,(spring-y)*4)
  for(let i=0;i<steps;i++){
    const p=(j:number)=>head(2*j/steps-1,0,n)
    const uv=(j:number):P=>[9*j/steps,3.8*(p(j)[1]-spring)]
    b.tri(c,f.pos(x,spring,n),p(i),p(i+1),[4.5,0],uv(i),uv(i+1))
  }
}

export function lancet(w:Chapel,f:Frame,opts:Aperture){
  const {x,bottom,spring,rise,half:r,thick,top,blind,tower}=opts
  const {body,trim}=w
  const head=pointed(f,x,spring,r,rise)
  const outside=pointed(f,x,spring,r+.251,rise+.243)
  const inside=pointed(f,x,spring,r+.239,rise+.205)
  archTop(plasterwork(w),chalk,outside,0,top,20)
  archTop(white(w),plaster,inside,-thick-.006,top,20)
  const rim:P[]=[[.328,.018],[.292,.064],[.215,.063],[.215,-.032],
    [.15,-.082],[.113,-.082],[.076,-.182],[.036,-.199],[-.011,atGlass]]
  const rebate:P[]=[[0,atGlass],[.025,-thick+.161],[.215,-thick-.024],[.312,-thick-.026]]
  for(const [profile,b,c] of [[rim,body.stone,stoneWall],[rebate,white(w),plaster]] as const){
    mould(b,c,head,profile,20)
    for(const s of sides)fold(b,c,f,x+s*r,bottom,spring,profile.map(([u,n])=>[u*s,n]))
  }
  body.stone.box(grey,f,x,bottom-.052,-.066,2*r+.594,.117,.639)
  trim.stone.box(cream,f,x,bottom-.126,.162,2*r+.731,.069,.209)
  if(blind){
    glass(plasterwork(w),0xb49b77,f,x,bottom,spring,r+.031,rise+.027,atGlass)
    white(w).box(plaster,f,x,(top+bottom)*.5,-thick+.032,2*r+.581,top-bottom,.093)
    return
  }
  glass(body.get('crownGlass'),0xd1d7d2,f,x,bottom,spring,r,rise,atGlass)
  glass(w.windows,0xffffff,f,x,bottom,spring,r,rise,atGlass)
  traceries(w,f,x,bottom,spring,r,rise,tower??false)
}

export function blindArch(w:Chapel,f:Frame,x:number,y:number,half:number,spring:number,rise:number,n=.033){
  const {body,trim}=w
  const at=pointed(f,x,spring,half,rise)
  glass(body.get('render'),0xa79070,f,x,y,spring,half,rise,n)
  mould(trim.stone,marl,at,[[-.011,n],[.021,n+.081],[.088,n+.116],[.129,n-.016]],14)
  for(const s of sides)trim.stone.box(stoneWall,f,x+s*(half+.041),(y+spring)*.5,n+.054,.107,spring-y,.139)
  trim.stone.box(stoneWall,f,x,y-.038,n+.067,2*half+.204,.113,.156)
}
