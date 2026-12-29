import type {Front} from '../designs'
import {inside,random,type Batch} from '../geometry'
import type {RoofForm} from '../roofs'

export type Opening = {
  x:number; half:number; base:number; eave:number; peak:number; n:number; count:number; wall:boolean
  cap?:'round'|'hip'|'hoist'
}

// Keep a family of lights on one house. The occasional wider kvist takes
// two casements under one hood. The hoist replaces the middle pair entirely.
export function garrets(front:Front,form?:RoofForm){
  const {w,bays,seed,h,rise,high,face,kind,key}=front
  const rand=random(3911+seed*3691)
  const windows:Opening[]=[]
  const freight=kind===4||kind===2&&key.startsWith('Christianshavns')&&rand()<.22
  const hoist=w>7.5&&rise>3.64&&(freight?rand()<.82:kind===2&&w>10.2&&rand()<.11)
  if(!hoist&&(rise<2.66||rand()>.752))return windows
  const style=rand(),round=style<(kind===3?.46:.262)
  const cap=round?'round':style>.813?'hip':undefined
  const pair=w>6.8&&!hoist&&rand()<.207
  const count=hoist?Math.min(3,Math.floor(w/11)):Math.max(1,Math.floor((bays+seed%2)/(pair?3:2)))
  const half=pair?1.171:.633+.134*rand()
  const depth=.393+rand()*.414
  const height=(pair?1.57:1.381)+rand()*.287
  const crown=round?.213+.097*rand():(pair?.491:.33)+.148*rand()
  function place(x:number,width:number,n:number,tall:number,head:number,lift=false){
    // Leave room for the ridge cap and the front face of the chimney.
    const base=h-n*rise/high-.133
    const eave=Math.min(base+tall,h+rise-.514*rise/high-.065-head),peak=eave+head
    if(x<width+.343||x>w-width-.343||eave-base<(lift?2.239:1.209))return
    if(form){
      // Check the full envelope, including the rear of the crown. A hip
      // can clip just one cheek, and a notch can interrupt the roof plan.
      for(const s of [-1,1]){
        const u=x+s*(width+.027),rear=-(peak+.085-h)*high/rise
        const pt=face.point(u,rear)
        if(form.level(pt)<peak+.084||!inside(pt,form.outline)||
          !inside(face.point(u,n),form.outline)||!inside(face.point(u,(n+rear)*.5),form.outline))return
      }
    }
    windows.push({x,half:width,n,base,eave,peak,wall:false,count:lift?0:pair?2:1,cap:lift?'hoist':cap})
  }
  if(hoist){
    place(.5*w,1.291,-.225,rise>4.843?3.194:2.324,.968,true)
    for(let i=0;i<count;i++)for(const side of [-1,1])
      place(w*(.5+side*.5*(i+.83)/(count+.398)),half,-depth,height,crown)
  }else{
    for(let i=0;i<count;i++)place(w*(i+.5)/count,half,-depth,height,crown)
  }
  return windows
}

// Holm's shallow curved heads. Each strip runs back to the tile plane
// at its own height. The projecting fold casts a shadow over the frame.
export function bonnet(b:Batch,front:Front,site:Opening,detail:boolean){
  const {face,h,high,rise,edge}=front
  const {x,n,half,eave,peak}=site
  const lead=front.seed%2?0x545956:0x665f57
  const steps=detail?8:4
  const at=(i:number,dy=0,d?:number)=>{
    const t=2*i/steps-1,y=peak+.046-(peak-eave)*t*t+dy
    return face.pos(x+t*half,y,d??-(y-h)*high/rise)
  }
  for(let i=0;i<steps;i++){
    const a=at(i,0,n+.195),c=at(i+1,0,n+.195)
    b.quad(lead,a,at(i),at(i+1),c)
    b.tri(0x736855,face.pos(x,eave+.046,n),at(i,0,n),at(i+1,0,n))
    if(!detail)continue
    b.quad(edge,a,c,at(i+1,-.078,n+.19),at(i,-.078,n+.19))
    b.quad(0x493d33,at(i,-.078,n+.19),at(i+1,-.078,n+.19),at(i+1,-.078,n),at(i,-.078,n))
  }
  if(detail)for(const i of [0,steps])b.quad(lead,at(i,0,n),at(i,0,n+.195),at(i,-.078,n+.19),at(i,-.078,n))
}

// Join the two jambs, head and mullion directly to the glazing and
// sill. No buried ends or backs on the thousands of ordinary casements.
export function casing(b:Batch,{face}:Front,paint:number,x:number,n:number,w:number,low:number,high:number){
  const at=(u:number,y:number,d=.115)=>face.pos(x+u,y,n+d)
  const outer=w+.083,top=high+.073
  for(const s of [-1,1]){
    const a=outer*s,c=w*s,m=.021*s
    b.quad(paint,at(a,low,0),at(a,top,0),at(a,top),at(a,low))
    b.quad(paint,at(a,low),at(a,high),at(c,high),at(c,low))
    b.quad(paint,at(c,low),at(c,high),at(c,high,.043),at(c,low,.043))
    b.quad(paint,at(m,low),at(m,high),at(m,high,.043),at(m,low,.043))
  }
  b.quad(paint,at(-.021,low),at(-.021,high),at(.021,high),at(.021,low))
  b.quad(paint,at(-outer,high),at(-outer,top),at(outer,top),at(outer,high))
  b.quad(paint,at(-outer,top),at(-outer,top,0),at(outer,top,0),at(outer,top))
  b.quad(paint,at(-w,high),at(-w,high,.043),at(w,high,.043),at(w,high))
}

// A pair of plank shutters under a short projecting hoist beam.
export function loadingHatch(b:Batch,front:Front,site:Opening,detail:boolean){
  const {face,seed}=front
  const {x,n,base,peak,eave}=site
  const p=(u:number,y:number,d=.025)=>face.pos(x+u,base+y,n+d)
  const paint=seed%2?0x46534c:0x694834
  const strip=(c:number,l:number,r:number,a:number,z:number,d:number)=>
    b.quad(c,p(l,a,d),p(l,z,d),p(r,z,d),p(r,a,d))
  strip(0x231d18,-1,1,.049,2.073,.021)
  const head=peak-base-.611
  b.box(0x513a2a,face,x,base+head,n+.639,.177,.196,1.611)
  if(eave-base>3)strip(0x25231e,-.632,.632,2.191,3.027,.023)
  if(!detail)return
  if(eave-base>3){
    for(const i of [-1,0,1])strip(0xb09e78,i*.59-.041,i*.59+.041,2.191,3.027,.05)
    strip(0xb09e78,-.632,.632,2.542,2.593,.054)
    for(const y of [2.191,3.027])b.box(0xc5ac85,face,x,base+y,n+.047,1.317,.077,.131)
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const u=s*(i*.164+.097)
      strip(i%3?paint:0x544536,u-.079,u+.079,.163,1.967,.052)
    }
    for(const v of [.43,1.728])strip(0x2d2721,s*.57-.363,s*.57+.363,v,v+.074,.076)
    b.box(0x967650,face,x+s*.923,base+1.089,n+.059,.155,2.143,.164)
    const u=s*(site.half+.012)
    for(const d of [.45,1.24,2.03]){
      const sill=front.h+(d-n)*front.rise/front.high-base
      if(sill>eave-base-.16)continue
      b.quad(0x776451,p(u,sill,-d),p(u,eave-base,-d),p(u,eave-base,-d-.046),p(u,sill,-d-.046))
    }
  }
  b.box(0x9e8367,face,x,base+.102,n+.086,2.189,.147,.285)
  b.box(0x9a8161,face,x,base+2.039,n+.064,2.144,.14,.181)
  b.box(0x2f2922,face,x,base+head-.041,n+1.317,.205,.317,.103)
  b.post(0x573f2a,face.point(x,n+1.317),base+head-.451,base+head-.165,.09,.071,6)
  b.box(0x29251d,face,x,base+head-.329,n+1.317,.099,.063,.193)
}

// Low, sheeted roof lights face the court. Fold the raised lower lip
// down into the tiles and let the upper edge meet their actual pitch.
export function roofLights(b:Batch,{seed,w,h,high,rise,face}:Front,form:RoofForm,detail:boolean){
  if(seed%5>1||w<6.4||rise<2.82)return
  const count=Math.min(4,Math.max(1,Math.floor(w/6.69)))
  const d=high*(seed%3===0?1.416:1.55)
  const half=.392,slope=rise/high
  const y=h+(2*high-d)*slope
  for(let i=0;i<count;i++){
    const x=w*(i+.5)/count
    const fits=(u:number,t:number)=>{
      const pt=face.point(u,-d+t)
      return inside(pt,form.outline)&&form.level(pt)>y+t*slope-.002
    }
    if(![-1,1].every(s=>fits(x+s*.887,.612)&&fits(x+s*.887,-.612)))continue
    const at=(u:number,v:number,up=0)=>face.pos(x+u,y+v*slope+up,-d+v)
    const a=at(-half,-.446,.223),c=at(half,-.446,.223),l=at(-half,.446),r=at(half,.446)
    b.quad(0x544e42,a,l,r,c)
    b.quad(0x46403b,a,c,at(half,-.446),at(-half,-.446))
    b.tri(0x716651,a,at(-half,-.446),l)
    b.tri(0x716651,c,r,at(half,-.446))
    const upper=(u:number,v:number)=>at(u,v,.127-v*.25)
    b.quad(0x87908a,upper(-.298,-.356),upper(-.298,.335),upper(.298,.335),upper(.298,-.356))
    if(detail){
      b.quad(0x655f57,at(-.452,-.448,.251),at(-.452,-.476,.191),at(.452,-.476,.191),at(.452,-.448,.251))
      b.quad(0xd0bea1,at(-.021,-.384,.24),at(-.021,.336,.064),at(.021,.336,.064),at(.021,-.384,.24))
    }
  }
}
