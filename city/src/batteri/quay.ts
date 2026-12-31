import type {Wing} from '../courts'
import {along,Batch,dist,type Frame} from '../geometry'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {winch} from '../nyhavn/storehouse'
import {at} from '../orlog/site'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {type Exterior,type YardWork,buildWing} from '../wing'
import {backHouse,counting,depot,facade,factory,frontStores,length,narrow,oven,pans,roofed,salt,sugar,white} from './site'

const tar=0x43332a,spar=0x946335,rope=0xae8b5c,red=0x975238
const entry={spring:2.98,rise:.815,colour:0x68432f}
const brick=0xa0533b,iron=0x37332b
const motion:((time:number)=>void)[]=[]
export function updateBatteri(time:number){
  for(const move of motion)move(time)
}

// Ceiling windlass drives a pair of lines carrying one suspended pallet.
// Pause at the loft and keep the path underneath clear of the load.
function hoist(w:YardWork,f:Frame,head:number,phase:number){
  const rig=new Batch(),lines=new Batch()
  const p=f.pos,n=2.226,b=w.body.wood
  const gap=2.57
  winch(w,f,0,head,n)
  for(const s of sides){
    rod(rig,tar,p(.848*s,0,n-.565),p(.848*s,0,n+.565),.074,5)
    b.box(tar,f,s*.369,head-.179,n,.087,.711,.463)
    for(const z of [-.516,.516])rod(rig,rope,p(.832*s,-.034,n+z),p(0,gap-.104,n),.034)
    for(const x of [.21,.672,1.151])rig.box(spar,f,s*x*.795,.072,n,.307,.083,1.042)
    const u=s*.417
    turnings(rig,s===1?0x87512a:0x95613a,f,u,n,
      [[.113,0],[.113,.286],[.297,.347],[.617,.385],[.918,.356],[1.142,.311],[1.139,0]],13)
    for(const [h,r]of [[.205,.334],[.37,.369],[.881,.367],[1.083,.336]])ring(rig,iron,f,u,h,n,r,.029,Math.PI*.5,13)
    rod(lines,rope,p(.138*s,0,n),p(.138*s,-1,n),.036)
    rig.box(tar,f,.107*s,gap-.146,n,.079,.399,.35)
    rod(b,tar,p(s*.16,head-.231,n),p(s*.16,head+.023,.28),.039,6)
  }
  rod(rig,rope,p(-.155,gap-.069,n),p(.155,gap-.069,n),.161,9)
  const pallet=rig.mesh(w.trim.group,timber)!
  const tackle=lines.mesh(w.trim.group,timber)!
  tackle.position.y=head-.386
  motion.push(t=>{
    if(!w.trim.group.visible)return
    const a=phase+t*.298
    const q=.5+.5*Math.tanh(1.882*Math.sin(a))/.955
    const lift=2.614+q*(head-3.193-gap)
    pallet.position.y=lift
    tackle.scale.y=head-.386-lift-gap+.129
  })
}

export function harbour(w:YardWork){
  for(const [i,h] of frontStores.entries()){
    const low=i===2
    const hi=low?8.673:i?12.354:10.21
    const tile=i===1?0x864432:0x974930
    const front:Exterior={family:i===2?'red':'straw',colour:[0xc4a680,0xcdb488,0x964f3c][i],
      bays:[11,13,9][i],sash:0xbdb391,wood:i===1?0x863e2e:0x374940,
      rows:low?[[1.039,2.788],[4.973,7.081]]:i?[[1.089,3.027],[4.873,6.961],[8.741,10.867]]:
        [[1.062,3.09],[5.167,7.422],[8.389,9.456]],
      shutter:i?[0,1,4,7]:[1,5,9]}
    const end={...front,bays:3,shutter:[1]}
    buildWing(w,h,{front,back:{...front,door:[1,front.bays-2]},end,otherEnd:end,entry,
      roof:{high:hi,rise:low?4.439:5.964,tile,hip:.19,dormers:[6.47,13.583,21.277]}},1687+i)
    const fg=facade(h)
    const bg=along(h.p[2],h.p[3])
    for(const f of [fg,bg]){
      const span=f===fg?length(h):dist(h.p[2],h.p[3])
      for(const row of front.rows.slice(1))w.body.stone.box(0xc9b99b,f,span*.5,row[0]-.333,.061,span,.132,.157)
      for(const j of [1,front.bays-2]){
        const x=span*(j+.5)/front.bays
        if(Math.abs(x-(f===fg?h.gate![0]:span-h.gate![1]))<3.41)continue
        const work=at(f,x,0)
        for(const [k,[y,upper]]of front.rows.entries()){
          const low=k?y-.131:.163
          const top=upper+.161
          const paint=front.wood!
          const b=w.body.wood
          b.box(tar,work,0,(top+low)/2,.093,1.993,top-low+.181,.164)
          for(const s of sides){
            b.box(paint,work,s*.485,(top+low)/2,.212,.944,top-low,.082)
            for(const h of [low+.291,top-.291]){
              w.trim.iron.box(iron,work,s*.581,h,.264,.786,.074,.044)
            }
            beam(w.trim.wood,paint,work.pos(s*.925,low+.24,.266),work.pos(s*.068,top-.251,.266),.089,.061)
          }
          b.box(0x584732,work,0,low-.11,.201,2.157,.179,.416)
        }
        if((!i&&f===bg&&j===1)||(i===1&&f===fg&&j===1))hoist(w,work,hi-.376,i*2.761)
        else{
          winch(w,f,x,hi-.293,1.286)
          rod(w.trim.wood,rope,f.pos(x,hi-.583,1.449),f.pos(x,1.616,1.449),.028,5)
          ring(w.trim.iron,iron,f,x,1.541,1.449,.114,.028,0,9)
        }
      }
    }
  }
  timberHall(w,depot,7,3.336,2.917,0x675240)
  warehouse(w,narrow,{bays:9,paint:0xc2a177,eave:5.539,rise:3.244,hatches:[2,5,7],ends:true})
  office(w,backHouse,{bays:5,paint:0xc09366,eave:3.52,rise:3.174,one:true,door:2,wood:true})
  const b=w.body.wood
  for(const s of sides){
    for(const x of [0,10,20]){
      const n=s*3.17
      b.box(tar,roofed,x,2.211,n,.311,4.466,.278)
      beam(b,spar,roofed.pos(x,4.211,n),roofed.pos(x,5.932,0),.223,.188)
      beam(b,spar,roofed.pos(x,3.154,n),roofed.pos(x,4.067,n-s*1.35),.191,.191)
      b.box(tar,roofed,x,4.13,n*.5,.248,.197,3.24)
    }
    const p=(u:number,v:number)=>roofed.pos(u,6.111-1.812*v,3.555*s*v)
    w.body.roof.quad(red,p(-.377,0),p(-.377,1),p(20.37,1),p(20.37,0),10.911,1.863)
    b.box(tar,roofed,10,4.16,s*3.162,20.671,.311,.226)
  }
  b.box(red,roofed,10,6.079,0,20.971,.154,.172)
}

function town(w:YardWork,h:Wing,front:Exterior,high:number,tile:number,id:number){
  const end={...front,bays:3,door:[1],shutter:[]}
  const deep=Math.abs(high-7.718)>2.381
  const stacks=deep?[.209,.85]:[.5]
  buildWing(w,h,{front,back:{...front,cellar:false},entry:h.gate?entry:undefined,end,otherEnd:end,
    roof:{tile,high,rise:4.707,hip:.18,stacks,dormers:front.bays>5?[4.141,length(h)-4.051]:undefined}},id)
}

export function sugarhouse(w:YardWork){
  const homes:Exterior={family:'render',colour:0xceb06f,bays:7,shutter:[0,1,5,6],wood:0x4d6358,sash:0xe9d9b8,
    rows:[[1.569,3.763],[5.018,7.134],[8.571,10.229]],cellar:true}
  town(w,salt,homes,11.341,0x8c4a39,1576)
  town(w,pans,{...homes,door:[2],colour:0xd6c4a8,wood:0x945043,rows:homes.rows.slice(0,2)},8.337,0x954a36,1488)
  town(w,white,{...homes,bays:9,colour:0xbd8e66,door:[7],wood:0x40473e},11.178,0x554843,1761)
  legend(w.body,facade(white),17.468,4.306,.137,4.893,.559,['FISKEUDSALGET  ·  № 75'])
  town(w,counting,{...homes,bays:7,colour:0xe0cfa6,shutter:[1,5],surrounds:true},11.952,0x763e2e,1632)
  const store:Exterior={family:'red',colour:brick,wood:0x566258,bays:5,rows:[[1.271,3.27],[5.373,7.438],[8.933,10.75]],
    shutter:[1,4],sash:0xaba383}
  town(w,sugar,store,11.726,red,1695)
  const f=facade(sugar)
  const centre=length(sugar)*.5
  legend(w.body,f,centre,4.628,.177,3.156,.781,['PHØNIX'])
  dress(f)('festoon',centre,4.173,.184,0,.766)
  town(w,factory[0],{...store,bays:6,door:[3]},11.872,0x884735,1780)
  town(w,factory[1],{...store,colour:0xd3be9c,family:'render',door:[2]},11.914,red,1759)
  town(w,factory[2],{...store,bays:3,colour:0xc49b65,family:'straw',rows:store.rows.slice(0,2)},8.379,red,1789)
  warehouse(w,oven,{bays:3,eave:4.377,rise:2.624,paint:0xb07c5a,hatches:[1],frame:0x704734})
  for(const x of [3.177,7.314]){
    const f=oven.f
    for(let i=0;i<5;i++){
      const size=1.462-i*.157
      w.body.get('red').box(i===4?0x694839:0x905440,f,x,6.148+i*2.782,-2.631,size,2.795,size)
    }
    w.body.stone.box(0x6a584b,f,x,18.529,-2.631,1.21,.203,1.21)
    w.body.wood.box(0x352d23,f,x,18.625,-2.631,.927,.064,.927)
  }
}
