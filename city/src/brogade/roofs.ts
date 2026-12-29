import type {Plan} from '../courts'
import {along,dist,type P,type V} from '../geometry'
import {sash,shifted,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {dormer} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {loading} from './warehouse'

export const eaves=11.26,range=12.072,house=0xf2d594,loft=0xe5bc8a
const shoulder=13.761,lead=0x5c5145

function mix(a:P,b:P,q:number):P{
  return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]
}

// The upper windows sit in the masonry below the short hips. Keep the
// lower corners and the ridge in the same proportions on the skew plan.
export function roofs(w:YardWork,[a,b,c,d]:Plan,store:boolean){
  const {body}=w
  const peak=store?16.125:16.693
  const q=(shoulder-eaves)/(peak-eaves)*.5
  const tone=store?loft:house,tile=store?0x985032:0x9f4f31
  const masonry=body.get(store?'straw':'render')
  function gable(l:P,r:P,rear:boolean){
    const len=dist(l,r),f=along(l,r),p=f.pos
    const base=len*q,span=len-2*base
    const face=shifted(f,base,0),x=span*.5
    for(const [u,v] of [[0,base],[len,len-base]]){
      masonry.tri(tone,p(u,eaves,0),p(v,shoulder,0),p(v,eaves,0),[0,20],[1,21],[1,20])
      beam(body.wood,lead,p(u,eaves,.061),p(v,shoulder,.061),.12,.185,0)
    }
    if(rear)wall(masonry,tone,face,0,span,eaves,shoulder)
    else{
      const lights=[]
      for(let i=-1;i<=1;i++){
        if(store&&!i){
          lights.push(loading(w,face,x,11.31,4))
          dress(face)('brogadeHoist',x,13.446,0)
          continue
        }
        const u=x+i*(store?2.447:1.858)
        const o={x:u,y:eaves+.357,w:store?.864:1.057,h:1.446}
        lights.push(o)
        sash(body,w.trim,face,{...o,width:o.w,id:142+i,frame:store?0x89523a:0xdfd5bd})
      }
      pierced(masonry,face,span,tone,shoulder,lights,eaves)
    }
    body.wood.box(lead,face,x,shoulder-.071,.036,span+.142,.152,.305)
  }
  gable(a,b,false)
  gable(c,d,true)
  const at=(u:number,v:number,h:number):V=>{
    const [x,z]=mix(mix(a,b,u),mix(d,c,u),v)
    return [x,h,z]
  }
  const ridge=[at(.5,.223,peak),at(.5,.777,peak)]
  // Map each roof plane in metres from the eave up the fall line.
  function slope(l:P,r:P,points:V[]){
    const f=along(l,r)
    const uv=([x,h,z]:V):P=>[((x-f.x)*f.dx+(z-f.z)*f.dz)/2.09,
      Math.hypot((x-f.x)*f.dz-(z-f.z)*f.dx,h-eaves)/1.984]
    for(let i=2;i<points.length;i++){
      const v=points[0],j=points[i-1],k=points[i]
      body.roof.tri(tile,v,j,k,uv(v),uv(j),uv(k))
    }
  }
  const front=-.022,back=1.018
  const A=at(q,front,shoulder),B=at(1-q,front,shoulder)
  const C=at(1-q,back,shoulder),D=at(q,back,shoulder)
  slope(a,b,[A,ridge[0],B])
  slope(c,d,[C,ridge[1],D])
  slope(d,a,[at(0,back,eaves),D,ridge[1],ridge[0],A,at(0,front,eaves)])
  slope(b,c,[at(1,front,eaves),B,ridge[0],ridge[1],C,at(1,back,eaves)])
  for(const [i,t] of [A,B,C,D].entries())rod(body.wood,tile,t,ridge[i>>1],.114,7)
  rod(body.wood,tile,ridge[0],ridge[1],.133,8)
  if(store)return
  const street=along(d,a)
  for(const t of [.21,.5,.79])dormer(body,street,dist(d,a)*t,eaves+.081,-.364,Math.round(t*909),false,tile)
  const start=mix(a,b,.5),finish=mix(d,c,.5),span=dist(start,finish)
  const axis=along(start,finish),put=dress(axis)
  for(const [v,x] of [[.31,1],[.736,.721]]){
    const u=v*span
    body.get('red').box(0xb78a6b,axis,u,peak-.148,.03,1.039*x,2.528,.74*x)
    body.stone.box(0xd5b694,axis,u,peak+.891,.03,1.134*x,.117,.834*x)
    put('stackHead',u,peak+1.062,.03,0,[x,1,x])
  }
  const stride=span*.554/3
  for(let i=0;i<3;i++)put('tiledCrest',.223*span+i*stride,peak-.059,0,0,[stride*.5,1,1])
  body.iron.box(0x736552,street,dist(d,a)*.5,eaves+.072,.363,dist(d,a)+.334,.109,.182)
}
