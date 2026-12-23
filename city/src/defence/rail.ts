import type {Group} from 'three'
import {along,dist,random} from '../geometry'
import {Work} from '../mason'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {pt} from '../rosenborg/site'
import {barrier} from '../world'
import {surface} from './bank'
import {stroll,walkLength,westWalk} from './site'
import {climbs,westClimbs} from './avenue'

const colour=[0x6d5740,0x765d46,0x694e37,0x7d6851]
export function railwork(parent:Group,start:number,end:number,seed:number,walk=stroll,place=pt,height=surface){
  const r=random(seed)
  const body=new Work()
  const wood=body.wood
  const count=Math.ceil((end-start)/3.233)
  const m=(i:number)=>start+(end-start)*i/count
  const lane=(t:number)=>walk(t,4.761)
  const post=(i:number)=>{
    const [u,n]=lane(m(i)),y=height(u,n)??0
    return {p:place(u,n),y}
  }
  const twin=seed%3===0
  for(let i=0;i<=count;i++){
    const a=post(i),b=post(i+1)
    const f=along(a.p,b.p),w=dist(a.p,b.p)
    const terminal=i===0||i===count
    const width=terminal?.184:.139
    const high=terminal?1.241:1.034+.093*r()
    const base=a.y-.176
    const paint=colour[Math.floor(r()*colour.length)]
    wood.box(paint,f,0,base+high*.5+.108,0,width,high+.216,width)
    wood.box(0x443832,f,0,a.y+.081,.003,width+.003,.253,width+.003)
    wood.box(0x94816a,f,0,a.y+high+.031,0,width+.004,.021,width+.004)
    if(terminal){
      beam(wood,paint,f.pos(0,a.y+high+.043,0),f.pos(0,a.y+high+.192,0),.141,.163,.054,f)
    }
    if(i===count)break
    for(const dy of twin?[.363,.915]:[.915]){
      const left=f.pos(-.024,a.y+dy,.108),right=f.pos(w+.024,b.y+dy,.108)
      beam(wood,paint,left,right,.113,.139,.009)
      rod(body.iron,0x372c25,f.pos(0,a.y+dy,.149),f.pos(0,a.y+dy,.176),.02,6)
    }
    if(i===0||i===count-1){
      const h=i?b.y:a.y
      beam(wood,paint,f.pos(i?w:0,h+.164,-.013),f.pos(i?w-1.11:1.11,h+.865,-.013),.086,.092)
    }
    barrier([a.p,b.p],'rail')
  }
  body.finish(parent,'Rækværk ved voldkronen',place(...lane((start+end)/2)),245)
}

// Leave room to descend the banks at the worn crossings. Raised
// posts frame the narrow path shown above Slotsporten in Hansen’s view.
export function railing(parent:Group){
  let start=25.501
  for(const [index,m] of [...climbs,walkLength-22].entries()){
    const width=m===420?1.439:2.564
    railwork(parent,start,m-width,734+index)
    start=m+width
  }
  start=1.871
  for(const [index,m] of [...westClimbs,westWalk.walkLength-26].entries()){
    railwork(parent,start,m-2.551,847+index,westWalk.stroll)
    start=m+2.55
  }
}
