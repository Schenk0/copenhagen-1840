import {bridgeHeads} from '../data/waters.json'
import {liftingTackle,stoneCrib} from './bro75/build'
import {stockade,tollBar} from './bro75/langebro'
import {centre,knipDeck,leafHalf} from './bro75/site'
import {along,dist,type Frame,random} from './geometry'
import {dress} from './models'
import {beam,type Docks} from './timbers'
import {barrier,overheadGate,prop} from './world'

const sides=[-1,1]

export function timberBridge(d:Docks,f:Frame,l:number,w:number,i:number){
  const place=dress(f),rand=random(591+i)
  const knip=i===6,gate=i===bridgeHeads.north||i===bridgeHeads.amager,amager=i===bridgeHeads.amagerOuter
  const city=i===1||i===2||i===4
  const railing=i===1||i===2||i===bridgeHeads.norway||i===bridgeHeads.norwayOuter||knip?'brojern':gate||amager?'brostakit':'brovaern'
  const edge=w*.5-.16
  const mid=knip?centre(l):l*.5
  const half=leafHalf,leaf=2.12,lead=3.21
  const a=mid-half,b=mid+half
  const top=(u:number)=>knip?knipDeck(u,l):.109
  const base=(u:number)=>top(u)-.4

  function deck(from:number,to:number,n:number){
    const length=to-from
    const count=Math.max(1,Math.round(length/3.2))
    const width=2*n+.32
    // The solid dark bedding closes the joints. The stringers and piles
    // also keep a continuous crossing beyond the reach of the small meshes.
    const rise=top(to)-top(from),slope=Math.atan2(rise,length)
    beam(d.pine,0x48392b,f.pos(from,top(from)-.086,0),f.pos(to,top(to)-.086,0),width-.092,.105,0)
    for(let j=0;j<count;j++){
      const step=length/count,u=from+(j+.5)*step
      const tones=knip||i===7?[0xd8d2c8,0xbebdbc,0xc3b9ab,0xd3cabb]:[0xfffdfb,0xf8faf9,0xf9f6f1,0xffffff]
      const tint=tones[Math.floor(rand()*4)],reverse=rand()<.5
      // The boards meet at model height .4. Tilt about the walking
      // surface so this joint stays closed on both sides of the crown.
      place('broplanker',u+.4*Math.sin(slope),top(u)-.4*Math.cos(slope),0,reverse?Math.PI:0,
        [Math.hypot(step,rise/count)/3.2,1,width/8],0,reverse?-slope:slope,tint)
    }
    for(const s of sides){
      for(const z of [n,n*.32]){
        beam(d.pine,0x614831,f.pos(from,top(from)-.279,s*z),f.pos(to,top(to)-.279,s*z),.302,.331,.008)
      }
      if(knip&&n===edge){
        // The two three-foot walks stop at the narrowing before the leaves.
        const x=from===0?from:from+lead,y=from===0?to-lead:to
        const v=(edge-.802)*s
        beam(d.pine,0x92714c,f.pos(x,top(x)+.002,v),f.pos(y,top(y)+.002,v),.112,.055)
      }
    }
  }

  function rail(from:number,to:number,start:number,end=start){
    const left=f.point(from,start),right=f.point(to,end)
    const length=dist(left,right),rise=top(to)-top(from),slope=Math.atan2(rise,length)
    const alongRail=dress(along(left,right))
    const count=Math.max(1,Math.round(length/4.2))
    for(let j=0;j<count;j++){
      const u=(j+.5)/count
      alongRail(railing,u*length+.4*Math.sin(slope),top(from)+rise*u-.4*Math.cos(slope),0,0,
        [Math.hypot(length,rise)/count/4.2,1,1],0,slope)
    }
  }

  if(knip){
    deck(0,a,edge)
    deck(a,mid,leaf)
    deck(mid,b,leaf)
    deck(b,l,edge)
    place('knipby',a,base(a),0,Math.PI/2)
    place('kniphavn',b,base(b),0,-Math.PI/2)
    for(const u of [a,b]){
      overheadGate([f.point(u-.47,-leaf),f.point(u+.47,-leaf),
                    f.point(u+.47,leaf),f.point(u-.47,leaf)],top(u)+4.318)
    }
  }else{
    deck(0,mid,edge)
    deck(mid,l,edge)
  }
  for(const s of sides){
    const n=s*edge
    barrier([f.point(0,n),f.point(l,n)],'rail')
    if(knip){
      // Include the excluded area in open() as well as guiding a moving
      // walker. The two footways cannot be entered from the lifting span.
      prop([f.point(a-lead,n),f.point(a,leaf*s),f.point(b,leaf*s),f.point(b+lead,n),
            f.point(b+lead,s*w*.5),f.point(a-lead,s*w*.5)])
      rail(0,a-lead,n)
      rail(a-lead,a,n,leaf*s)
      rail(a,mid,leaf*s)
      rail(mid,b,leaf*s)
      rail(b,b+lead,leaf*s,n)
      rail(b+lead,l,n)
      for(const u of [a-lead,b+lead])place('brohoved',u,base(u),n)
    }else if(i===7){
      for(const [x,y] of [[0,mid-4.14],[mid-4.14,mid],[mid,mid+4.14],[mid+4.14,l]])rail(x,y,n)
    }else rail(0,l,n)
    if(i===1){
      // Short capped piers break the thin railing over the masonry supports.
      for(const u of [0,mid-4.14,mid+4.14,l]){
        d.wall.box(0x9b8770,f,u,.316,n,.539,.436,.449)
        d.wall.box(0xb7a286,f,u,.861,n,.402,.679,.346)
        d.wall.box(0xd0bfa1,f,u,1.248,n,.491,.126,.444)
        d.iron.box(0x4e473f,f,u,1.316,n,.444,.028,.39)
      }
    }else for(const u of [0,l])place('brohoved',u,base(u),n)
  }
  for(const u of [.057,l-.057]){
    d.iron.box(0x685747,f,u,.105,0,.112,.027,w-.079)
  }

  // Keep the channel under each former lifting span clear. At Knippelsbro
  // the two rows of stone cribs carry the portals, 32 Danish feet apart inside.
  function piles(from:number,to:number){
    const count=Math.max(1,Math.round((to-from)/5.8))
    for(let j=0;j<count;j++){
      const t=from+(j+.5)*(to-from)/count
      if(gate&&t<59)continue
      const h=top(t)-.493
      beam(d.pine,0x6a5237,f.pos(t,h,-edge-.196),f.pos(t,h,edge+.196),.331,.226,.007)
      for(const s of sides){
        for(const z of [edge,edge*.32]){
          beam(d.pine,0x664a33,f.pos(t,-1.774,s*z),f.pos(t,h+.023,s*z),.334,.313,.011,f)
        }
        place('brobuk',t,base(t),s*edge)
      }
    }
  }
  if(knip||city||i===7||amager){
    const space=knip?half:Math.min(4.14,l*.17)
    piles(3.1,mid-space)
    piles(mid+space,l-3.1)
    for(const s of sides){
      const u=mid+s*space
      if(knip){
        stoneCrib(d,f,u,s,top(u),edge)
      }else if(i===1){
        const width=.52
        d.wall.box(0x867969,f,u,-1.083,0,width,1.278,w+.165)
        d.wall.box(0xb39d7c,f,u,-.395,0,width+.087,.136,w+.256)
      }else{
        for(const z of [edge,-edge,.32*edge,-.32*edge]){
          beam(d.pine,0x503b28,f.pos(u,-1.774,z),f.pos(u,-.277,z),.405,.384,.009,f)
        }
      }
      if(knip||i===7||amager)for(const dir of sides)liftingTackle(d,f,mid,space,knip?leaf:edge,s,dir,top,knip)
      d.iron.box(0x524335,f,u,top(u)-.002,0,.103,.025,w-.082)
    }
  }else piles(3.1,l-3.1)
  if(i===7){
    tollBar(d,f,l,edge)
    stockade(d)
  }
}
