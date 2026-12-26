import type {Group} from 'three'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {benchTools,block,boards,hands,hemp,line,oak,pine,tar,yaw} from '../fladen/kit'
import {tackle,winch} from '../fladen/tackle'
import {dist,random,type Frame,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {plots,timberPath} from './site'

function store(w:YardWork,f:Frame,index:number){
  const b=w.body.wood,p=f.pos
  const paint=[0x724033,0x535f55,0x88512f][index%3]
  for(let i=0;i<4;i++){
    const u=i*3.153-4.729
    for(const s of sides){
      const n=s*2.561
      b.box(tar,f,u,1.816,n,.243,3.588,.243)
      if(i===0)b.box(oak,f,0,3.688,n,10.663,.237,.243)
      beam(b,pine,p(u,3.746,n+s*.648),p(u,5.121,0),.197,.168)
      if(i<3)beam(b,oak,p(u,2.658,n),p(u+1.015,3.63,n),.193,.197)
      if(i>0)beam(b,oak,p(u,2.658,n),p(u-1.024,3.63,n),.193,.197)
      if(n>0)block(f,u,n,.271,.267)
    }
    b.box(pine,f,u,3.713,0,.224,.186,5.83)
  }
  for(const s of sides){
    const u=s*5.4,n=s*3.11
    beam(b,tar,p(-5.43,3.687,n),p(5.43,3.687,n),.163,.223)
    for(let i=0;i<=15;i++){
      const v=i*n/15,h=5.193-i*.092
      beam(b,i%3===0?0x624731:0x5c432e,p(-5.421,h,v),p(5.42,h,v),.221,.084,.013)
    }
    b.tri(paint,p(u,3.629,-3.11),p(u,5.19,0),p(u,3.629,3.11))
  }
  for(let k=0;k<46;k++){
    const x=(k-22.5)*.212
    b.box(paint,f,x,1.868,-2.576,.21,3.651,.132)
    w.trim.wood.box(0x482818,f,x+.099,1.81,-2.655,.031,3.658,.046)
  }
  block(f,0,-2.591,9.862,.291)
  boards(w,at(f,0,-.934),8.36,2.156,8)
  const {set,man}=hands(f)
  set('tub',-3.738,.847)
  set('cask',3.222,1.131)
  man(2.681,2.144,2.835,1.018,3,'stoop')
}

// A timber merchant can hoist a knee for inspection under open sheers.
// The travelling block and the drum use the same haul as the naval yard.
function inspection(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos,head=7.684
  for(const s of sides){
    for(const d of sides){
      beam(b,oak,p(s*2.608,.186,1.933*d),p(s*1.771,head+.81,-d*.173),.31,.273)
      block(f,s*2.605,d*1.925,.354,.334)
    }
    b.box(tar,f,s*2.616,.163,0,.53,.311,4.822)
    block(f,s*2.616,0,.534,4.822)
    beam(b,pine,p(s*2.038,5.121,.784),p(.168*s,head+.176,.154),.224,.226)
  }
  b.box(oak,f,0,head+.236,0,5.43,.39,.353)
  for(const n of [-.149,.128])line(b,hemp,p(-4.748,1.061,-1.441+n),p(-1.764,head,n),.048,.108,5)
  const band=at(f,-4.75,-1.429)
  const turn=winch(w,band)
  const run=tackle(w,f,head,true)
  const {man,set}=hands(f)
  block(f,0,0,3.143,1.074)
  block(f,-4.772,-1.442,1.996,1.44)
  man(-5.481,-.566,-4.909,-1.518,4,'tend')
  man(1.273,2.172,.273,0,5,'watch')
  set('case',-5.628,1.031,.137)
  set('tub',-5.161,1.738)
  const center=f.point(0,0)
  return (time:number,dt:number,p:P)=>{
    const d=dist(center,p)
    if(d<156)turn(run(time,dt,d))
  }
}

function yard(w:YardWork,index:number){
  const {f,width,depth}=plots[index]
  const {set,man}=hands(f)
  const wood=w.body.wood
  const u=width*.413
  for(const s of sides){
    wood.box(tar,f,u*s,.931,-2.757,.244,1.918,.244)
    wood.box(pine,f,u*s,1.947,-2.757,.319,.14,.316)
    block(f,u*s,-2.757,.255,.255)
  }
  wood.box(0x864532,f,u,1.638,-2.59,1.311,.511,.11)
  lettering(wood,0xffdb8a,f,u,1.54,-2.522,'Nº '+(index+1),.213,1.131)
  const r=random(4618+index*237)
  if(index===5)return inspection(w,at(f,.664,-12.843))
  if([0,4,11].includes(index))store(w,at(f,-.674,-depth+6.6),index)
  if(index===6){
    benchTools(w,at(f,1.621,-6.588),index)
    return
  }
  const short=[0,4,11].includes(index)
  for(const s of sides){
    const x=s*width*.268
    const l=short?6.111:Math.min(depth-8.474,6.357+8.22*r())
    const n=-3.825-l*.5-r()*.742
    const h=3+Math.floor(9.281*r())
    boards(w,at(f,x,n,Math.PI*.5),l,2.953,h)
    if(!short&&index!==7&&index!==3&&s===1){
      boards(w,at(f,x-2.917,n-.361,Math.PI*.5+.013),l-.371,1.825,h-1)
    }
  }
  if(index%3===1||index===9){
    man(-1.276,-8.351,-2.99,-9.41,3,'watch')
    man(-1.639,-9.432,-1.027,-7.111,2,'talk')
    set('cask',-2.38,-9.915)
    set('case',-2.911,-10.841,.485)
  }else if(!short){
    set('hawser',1.646,-5.443,.12)
    man(1.361,-6.369,1.339,-5.423,4,'stoop')
  }
}

export function lumber(parent:Group){
  let lift:ReturnType<typeof inspection>|undefined
  for(const [a,b] of [[0,5],[5,9],[9,plots.length]]){
    const body=new Work(),trim=new Work(),w={body,trim}
    for(let i=a;i<b;i++)lift=yard(w,i)??lift
    const c=plots[Math.floor((a+b)*.5)].f.point(0,-9)
    body.finish(parent,'Tømmerpladserne',c,473)
    trim.finish(parent,'Stranden · Under Skurene',c,197)
  }
  const c=plots[3].f
  marketCart(c.point(4.137,4.28),yaw(c)+.068,3,'bundles')
  const road:P[]=[...timberPath.slice(1,5),[-757,733],[-815,706],[-876,672],[-954,689]]
  errands(road,[5,3,2,4,7,9,10,19,3,2],1.158,[0,3,7])
  return lift
}
