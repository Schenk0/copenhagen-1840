import {along,dist,type Frame,random} from './geometry'
import {dress} from './models'
import {beam,type Docks} from './timbers'
import {barrier,overheadGate,prop} from './world'

// Keep the origins below the road. Each piece meets the next at deck level,
// 40 cm above the origin, and the stock renderer skips ground contact decals.
const base=.109-.4
const sides=[-1,1]

export function timberBridge(d:Docks,f:Frame,l:number,w:number,i:number){
  const place=dress(f),rand=random(591+i)
  const knip=i===6,gate=i===21||i===23
  const city=i===1||i===2||i===4
  const railing=i===1||i===2||knip?'brojern':gate?'brostakit':'brovaern'
  const edge=w*.5-.16
  const mid=knip?l*(49.5/94.147):l*.5
  const half=5.35,leaf=2.12,lead=3.21
  const a=mid-half,b=mid+half

  function deck(from:number,to:number,n:number){
    const length=to-from
    const count=Math.max(1,Math.round(length/3.2))
    const width=2*n+.32
    // The solid dark bedding closes the joints. The stringers and piles
    // also keep a continuous crossing beyond the reach of the small meshes.
    d.pine.box(0x48392b,f,(to+from)/2,.023,0,length,.105,width-.092)
    for(let j=0;j<count;j++){
      const step=length/count
      const tint=[0xfffdfb,0xf8faf9,0xf9f6f1,0xffffff][Math.floor(rand()*4)]
      place('broplanker',from+(j+.5)*step,base,0,rand()<.5?Math.PI:0,[step/3.2,1,width/8],0,0,tint)
    }
    for(const s of sides){
      for(const z of [n,n*.32]){
        beam(d.pine,0x614831,f.pos(from,-.17,s*z),f.pos(to,-.17,s*z),.302,.331,.008)
      }
      if(knip&&n===edge){
        // The two three-foot walks stop at the narrowing before the leaves.
        const x=from===0?from:from+lead,y=from===0?to-lead:to
        const v=(edge-.802)*s
        beam(d.pine,0x92714c,f.pos(x,.111,v),f.pos(y,.111,v),.112,.055)
      }
    }
  }

  function rail(from:number,to:number,start:number,end=start){
    const left=f.point(from,start),right=f.point(to,end)
    const length=dist(left,right)
    const alongRail=dress(along(left,right))
    const count=Math.max(1,Math.round(length/4.2))
    for(let j=0;j<count;j++){
      alongRail(railing,(j+.5)*length/count,base,0,0,[length/count/4.2,1,1])
    }
  }

  if(knip){
    deck(0,a,edge)
    deck(a,mid,leaf)
    deck(mid,b,leaf)
    deck(b,l,edge)
    place('knipby',a,base,0,Math.PI/2)
    place('kniphavn',b,base,0,-Math.PI/2)
    for(const u of [a,b]){
      overheadGate([f.point(u-.47,-leaf),f.point(u+.47,-leaf),
                    f.point(u+.47,leaf),f.point(u-.47,leaf)],4.427)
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
      rail(a,b,leaf*s)
      rail(b,b+lead,leaf*s,n)
      rail(b+lead,l,n)
      for(const u of [a-lead,b+lead])place('brohoved',u,base,n)
    }else rail(0,l,n)
    if(i===1){
      // Short capped piers break the thin railing over the masonry supports.
      for(const u of [0,mid-4.14,mid+4.14,l]){
        d.wall.box(0x9b8770,f,u,.316,n,.539,.436,.449)
        d.wall.box(0xb7a286,f,u,.861,n,.402,.679,.346)
        d.wall.box(0xd0bfa1,f,u,1.248,n,.491,.126,.444)
        d.iron.box(0x4e473f,f,u,1.316,n,.444,.028,.39)
      }
    }else for(const u of [0,l])place('brohoved',u,base,n)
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
      beam(d.pine,0x6a5237,f.pos(t,-.384,-edge-.196),f.pos(t,-.384,edge+.196),.331,.226,.007)
      for(const s of sides){
        for(const z of [edge,edge*.32]){
          beam(d.pine,0x664a33,f.pos(t,-1.774,s*z),f.pos(t,-.361,s*z),.334,.313,.011,f)
        }
        place('brobuk',t,base,s*edge)
      }
    }
  }
  if(knip||city||i===7){
    const space=knip?half:Math.min(4.14,l*.17)
    piles(3.1,mid-space)
    piles(mid+space,l-3.1)
    for(const s of sides){
      const u=mid+s*space
      const width=knip?.66:.52
      if(knip||i===1){
        d.wall.box(0x867969,f,u,-1.083,0,width,1.278,w+.165)
        d.wall.box(0xb39d7c,f,u,-.395,0,width+.087,.136,w+.256)
      }else{
        for(const z of [edge,-edge,.32*edge,-.32*edge]){
          beam(d.pine,0x503b28,f.pos(u,-1.774,z),f.pos(u,-.277,z),.405,.384,.009,f)
        }
      }
      d.iron.box(0x524335,f,u,.107,0,.103,.025,w-.082)
    }
  }else piles(3.1,l-3.1)
}
