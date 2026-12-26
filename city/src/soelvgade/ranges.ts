import {through} from '../archway'
import {archway} from '../courts'
import {face} from '../holmen/yard/plan'
import {shifted} from '../mason'
import {dress} from '../models'
import {pediment} from '../palace/masonry'
import {pitched} from '../pitched'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {attics,blindArch,lights,oak,pale,red,seal,tile} from './masonry'
import {prison,gaol,chapel,gateWard,prisoners,infirmary,surgeons,officers,laundry,baths,depot,sheds,sailcloth,
  school,drillHall,smiths,prisonWalls,partitions,signs,type Range} from './site'

function yard(w:YardWork,h:Range,colour:number,high:number,upper=false,plastered=false){
  const n=Math.max(Math.round(h.w/3.312),1)
  const rows:[number,number][]=upper?[[.843,2.994],[4.319,high-.978]]:[[.939,Math.min(3.83,high-.876)]]
  const front:Exterior={
    family:plastered?'render':colour===red?'red':'straw',colour,bays:n,rows,wood:plastered?0x475343:oak,
    sash:plastered?0xe6dabe:0xa2997d,door:h.gate?[]:n>10?[2,n-3]:[Math.floor(n/2)],
    shutter:n>=5?[0,n-1]:[],surrounds:plastered
  }
  const end={...front,bays:Math.round(h.depth/3.382),shutter:[],door:[]}
  const roof={high,rise:Math.min(h.depth*.456,4.981),tile:colour===red?0x8c4232:tile,
    stacks:h.w>16?[.24,.76]:h.w>6?[.381]:[],hip:h.depth>h.w?.414:.182}
  buildWing(w,h,{front,back:{...front,shutter:[]},end,otherEnd:end,
    entry:h.gate?{spring:2.767,rise:.736}:undefined,roof},Math.abs(Math.floor(h.f.x*43+h.f.z)))
}

function wall(w:YardWork,{f,l,high,boards}:typeof prisonWalls[number]){
  const skin=boards?w.body.wood:w.body.get('straw')
  skin.box(boards?0x7d6146:0xb39c77,f,l*.5,high*.5-.062,0,l,high+.124,.247)
  if(boards)for(const y of [.394,high-.346])skin.box(oak,f,l*.5,y,0,l,.138,.36)
  else{
    w.body.stone.box(0x937957,f,l*.5,.135,0,l,.36,.33)
    w.body.roof.box(0x8c4835,f,l*.5,high,0,l+.044,.159,.417)
  }
  const n=Math.ceil(l/(boards?3.071:5.192))
  for(let i=0;i<=n;i++){
    const u=i*l/n
    skin.box(boards?oak:0xab9673,f,u,high/2,0,boards?.179:.51,high+.19,boards?.381:.476)
    if(!boards)w.body.stone.box(0xaa9b81,f,u,high+.098,0,.664,.143,.657)
  }
}

function hole(h:Range,j:number,top:number){
  const a=j%2?undefined:archway(h,j===2)
  if(a)return {...a,y:-.094,h:top+.094}
}

export function stockade(w:YardWork){
  const {body,trim}=w
  const x=27.18,high=4.861
  for(const j of [0,1,2,3]){
    lights(w,prison,j,high,{rows:[[1.53,1.66]],bays:j%2?2:17,colour:0xb99669,paint:0x684d3c,
      bars:true,opening:hole(prison,j,3.813),doors:j===2?[2,13]:[]})
    lights(w,gaol,j,7.213,{rows:[[1.32,1.419],[4.767,1.47]],bays:j%2?3:11,colour:0xa28b6b,paint:oak,
      bars:true,quoins:true,doors:j===0?[2,8]:[]})
    lights(w,chapel,j,4.703,{rows:[[.914,2.412]],bays:j%2?2:15,colour:0xb29877,paint:0x847356,
      bars:true,opening:hole(chapel,j,3.721),doors:j===2?[2,6]:[]})
  }
  through(body,trim,prison,2.854,.959,true,oak)
  through(body,trim,chapel,2.879,.842,false,oak)
  attics(w,prison,high,4.588,4.123,4,false,0x904635,[x])
  const f=prison.f
  body.get('straw').box(0xb59669,f,x,high+1.019,-1.8,5.898,2.326,4.713)
  const g=shifted(f,0,.5565)
  pediment(w,g,x,high+2.151,6.246,1.577,3.923,pale)
  seal(w,g,x,high+.89,.079,.812)
  for(const s of signs){
    const u=x+s*2.83
    for(let i=0;i<19;i++)
      body.stone.box(i%2?0xa38c65:0xb39a78,f,u,(i+.5)*.367,.29,.684,.351,.611)
    dress(g)('lantern',u,2.775,.157,0,1.163)
  }
  const stack=pitched(body,gaol.p,7.213,4.754,0x873f2c,.245)
  for(const t of [.196,.815])stack(t,0x9b7856,.804)
  attics(w,chapel,4.703,4.477,4.443,3,false)
  yard(w,gateWard,0xc3ac84,4.919)
  yard(w,prisoners,red,3.528)
  for(const section of prisonWalls)wall(w,section)
}

export function infirmaryCourt(w:YardWork){
  const {body,trim}=w
  const h=infirmary,high=10.461
  const portals=[36.98,92.119]
  for(const j of [0,1,2,3]){
    const {w:width,f}=face(h,j)
    const closed=j===0?portals[1]:h.w-portals[1]
    const positions=Array.from({length:43},(_,i)=>(i+.5)*width/43)
    lights(w,h,j,high,{rows:[[.568,.737],[2.227,2.465],[6.104,2.624]],bays:j%2?5:43,
      colour:0xd3c0a3,wall:'render',quoins:true,paint:0x8d8376,opening:hole(h,j,4.58),
      positions:j%2?undefined:positions.filter(x=>Math.abs(x-closed)>3.416)})
    if(j%2)continue
    blindArch(w,f,closed,3.546,2.104,oak)
    for(const x of [closed,j===0?portals[0]:width-portals[0]]){
      const pf=shifted(f,0,.257)
      body.get('render').box(0xddcdaf,f,x,7.774,.094,6.981,5.712,.281)
      for(const s of signs){
        const edge=x+s*3.364
        body.stone.box(0xc3b090,f,edge,5.191,.185,.58,10.422,.394)
        dress(f)('lantern',edge,2.885,.536,0,1.357)
      }
      for(const s of [-1,0,1]){
        const u=x+s*2.113
        body.wood.box(0x343233,pf,u,7.391,.027,1.339,2.452,.235)
        trim.wood.box(pale,pf,u,7.394,.167,.063,2.443,.064)
        trim.wood.box(pale,pf,u,7.833,.167,1.361,.07,.064)
        body.stone.box(pale,pf,u,6.106,.084,1.579,.168,.409)
      }
      body.stone.box(pale,pf,x,5.117,.089,7.417,.281,.483)
      pediment(w,pf,x,high+.103,7.864,2.799,3.027,0xe4cfab)
      if(!j)dress(pf)('shellKey',x,high+.321,.23,0,1.459)
    }
  }
  through(body,trim,h,3.53,1.05,true,0x475143)
  attics(w,h,high,6.64,4.566,8,true,tile,portals)
  yard(w,surgeons,0xcdbb95,7.71,true,true)
  yard(w,officers,0xe3c699,4.834,false,true)
  yard(w,laundry,0xbf9a69,4.133)
  for(const [i,r] of baths.entries())yard(w,r,[0xa5987d,red,0xceb68d,red,0xd3b995][i],
    [3.448,3.847,4.913,7.281,6.894][i],i>2,i===4)
}

export function depotCourt(w:YardWork){
  const h=depot,high=8.973,x=h.w/2
  for(const j of [0,1,2,3]){
    lights(w,h,j,high,{rows:[[.491,.689],[2.008,2.011],[5.699,2.11]],bays:j%2?4:21,
      colour:0xbd9564,paint:0xdcd1ae,quoins:true,blind:j%2?[]:[10]})
    if(j%2)continue
    const {f}=face(h,j)
    blindArch(w,f,x,3.386,1.491,0x4f4a36)
    pediment(w,f,x,high,6.091,1.973,3.286,pale)
    seal(w,f,x,6.378,.247,1.344)
    for(const s of signs)dress(f)('lantern',x+s*2.142,2.899,.221)
  }
  const stack=pitched(w.body,h.p,high,5.482,tile,.349)
  for(const q of [.116,.365,.61,.877])stack(q,0xbb906f,.938)
  for(const [i,r] of sheds.entries())yard(w,r,i%2?red:0xb2946c,[7.179,4.866,3.427,4.52,3.572][i],!i)
  for(const [i,r] of sailcloth.entries())yard(w,r,i===1?red:0xc2a987,[7.16,7.515,4.746,4.01,4.63][i],i<2,i===2)
  for(const section of partitions)wall(w,section)
}

export function schoolyard(w:YardWork){
  yard(w,school,0xcebb8b,4.595,false,true)
  yard(w,drillHall,0xb0936a,5.72)
  for(const [i,h] of smiths.entries())yard(w,h,i%2===0?0xab9067:red,3.524+i%3*.216)
}
