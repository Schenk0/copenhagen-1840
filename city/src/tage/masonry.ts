import type {Front} from '../designs'
import {inside,type Batch} from '../geometry'
import type {RoofForm} from '../roofs'
import type {Opening} from './dormers'

type Stack={x:number;height:number;size:number}

// The ridge runs across some irregular lots more than once. Keep the
// whole base on a supported run, including after the hip pushes it in.
export function seat(stacks:Stack[],{w,face,high}:Front,form:RoofForm){
  const taken:Stack[]=[]
  for(const stack of stacks){
    const side=stack.size*.5
    for(let i=0;i<4*w;i++){
      const x=stack.x+Math.ceil(i*.5)*(i%2?-.5:.5)
      if(x<side||x>w-side)continue
      const {u}=form.chimney(x)
      if(taken.some(other=>Math.abs(u-other.x)<side+.5*other.size+.234))continue
      const fits=(x:number)=>inside(face.point(x,-high-.365),form.outline)&&
        inside(face.point(x,-high+.365),form.outline)
      if(fits(u-side)&&fits(u+side)){
        taken.push({...stack,x:u})
        break
      }
    }
  }
  return taken
}

// Keep the flue centres and the mouths in step with smoke.ts. The
// shaft and its corbel share edges instead of burying boxes in the roof.
export function chimney(b:Batch,{seed,face,high,color}:Front,u:number,foot:number,stack:Stack,pots:boolean,detail:boolean){
  const {height,size}=stack
  const top=foot+height,n=-high
  const lime=seed%4===0
  const brick=lime?color:seed%3===0?0xc1ac91:seed%5===1?0x99624c:0x987760
  const hood=lime?0xa99279:0x735446
  const mouth=size>1.16?.105:.084
  const ring=(y:number,out:number)=>{
    const r=size*.5+out,d=.352+out
    return [face.pos(u-r,y,n-d),face.pos(u-r,y,n+d),face.pos(u+r,y,n+d),face.pos(u+r,y,n-d)] as const
  }
  let lower=ring(foot-1.124,0)
  const course=(c:number,y:number,out:number)=>{
    const next=ring(y,out)
    for(let i=0;i<4;i++)b.quad(c,lower[i],next[i],next[(i+1)%4],lower[(i+1)%4])
    lower=next
  }
  if(detail){
    course(brick,top-.246,0)
    course(0x5e493a,top-.182,.047)
    course(lime?0xcab497:0xb69274,top-.104,.043)
    course(hood,top-.05,mouth)
    course(brick,top+.077,mouth)
    course(hood,top+.116,mouth)
  }else course(brick,top+.116,mouth*.67)
  b.quad(0x756052,...lower)
  if(!pots){
    const d=size*.32
    b.quad(0x3c2e27,face.pos(u-d,top+.126,n-.18),face.pos(u-d,top+.126,n+.18),
      face.pos(u+d,top+.126,n+.18),face.pos(u+d,top+.126,n-.18))
    return
  }
  for(const s of [-1,1]){
    const x=u+size*.225*s,clay=seed%2?0xa56143:0x91644c
    if(!detail){
      for(const q of [-1,1])b.quad(clay,face.pos(x-.1,top+.116,n-q*.1),face.pos(x-.087,top+.408,n-q*.087),
        face.pos(x+.087,top+.408,n+q*.087),face.pos(x+.1,top+.116,n+q*.1))
      continue
    }
    const centre=face.point(x,n)
    b.post(clay,centre,top+.107,top+.354,.14,.103,6)
    b.post(0x734937,centre,top+.331,top+.404,.11,.139,6)
    b.post(0x34261f,centre,top+.401,top+.41,.086,.093,6)
  }
}

// The 1795 rule raised a party wall half an alen above the covering.
// Follow the oblique plot line all the way over the ridge. An exposed
// return, hip, short wing or backing court cannot take this detail.
export function fireWalls(b:Batch,{w,seed,kind,h,high,rise,face,ends}:Front,form:RoofForm,windows:Opening[],detail:boolean){
  const plan=form.outline
  for(const s of [-1,1]){
    const right=s<0,i=right?1:plan.length-1
    if(ends.includes(i)||(seed*11+s*3+9)%13<(kind===3?4:8))continue
    const [x,z]=plan[right?2:i]
    const depth=(z-face.z)*face.dx-(x-face.x)*face.dz,u=right?w:0
    const drift=((x-face.x)*face.dx+(z-face.z)*face.dz-u)/depth
    if(depth<high*1.72||Math.abs(drift)>.44)continue
    const last=Math.min(depth-.074,high*2-.019)
    const slope=rise/high
    if(windows.some(site=>{
      const edge=drift*s>0?(site.eave-h)/slope:-site.n
      return (site.x-u-edge*drift)*s<site.half+.376
    }))continue
    const at=(d:number,l:number,dy:number)=>
      face.pos(u+d*drift+l*s,h+Math.min(d,2*high-d)*slope+dy,-d)
    const ridge=face.point(u+high*drift+s*.11,-high)
    if(form.level(ridge)<h+rise-.005||!inside(ridge,plan)||
      !inside(face.point(u+last*drift+s*.239,-last),plan))continue
    const paint=seed%2?0xb5a588:0xd3c6ae
    for(const d of [.022,last]){
      const run=(c:number,l:number,a:number,r:number,z:number)=>
        b.quad(c,at(d,l,a),at(high,l,a),at(high,r,z),at(d,r,z))
      const shoulder=detail?.274:.314
      run(paint,.023,-.05,.023,shoulder)
      run(paint,.232,shoulder,.232,-.05)
      if(!detail)run(0xb69b77,.023,shoulder,.232,shoulder)
      b.quad(paint,at(d,.023,-.05),at(d,.023,shoulder),at(d,.232,shoulder),at(d,.232,-.05))
      if(detail){
        run(0x696159,.232,.074,.375,.017)
        run(0x886850,.223,.223,.271,.314)
        run(0x776452,.031,.223,.004,.314)
        run(seed%3?0xc2a683:0xa16e4b,.004,.314,.271,.314)
        b.quad(0xa38869,at(d,.023,.274),at(d,.004,.314),at(d,.271,.314),at(d,.232,.274))
      }
    }
  }
}
