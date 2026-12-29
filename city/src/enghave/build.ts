import {strand} from './strand'
import {flax} from './ropes'
import {lumber} from './timber'
import type {Group} from 'three'
import {promenade} from '../company'
import {resident} from '../crowd'
import {along,frame,type P} from '../geometry'
import {hamlet} from '../glacis/cottages'
import {onDuty} from '../holmen/yard/exterior'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {bench} from '../nikolaj/station'
import {rectangle,stand} from '../placement'
import {overheadGate,prop} from '../world'
import {assemblyRoom} from './hall'
import {avenue,deck,depth,growers,lodge,nursery,pt,ropeSheds,tables,wing} from './site'

function visitors(parent:Group){
  const put=dress(lodge),set=stand(lodge)
  const w=new Work()
  const facing=Math.atan2(lodge.dz,-lodge.dx)
  for(const s of sides){
    overheadGate(rectangle(lodge,0,s*depth,2.77,.467),3.51)
    for(const x of [-1.411,1.411])prop(rectangle(lodge,x,s*(depth-.626),.216,1.36))
  }
  for(const x of tables)for(const z of [-2.764,2.74]){
    prop(rectangle(lodge,x,z,3.319,2.428))
    const y=deck+.867
    if(z>0){
      put('tableLinen',x,y,z,0,[1.774,.815,1.246])
      put('flagon',x-.321,y+.017,z-.212)
      put('bowl',x+.576,y+.017,z+.067)
      put('rye',x+.113,y+.018,z)
      for(const side of sides)for(const u of [-.88,1.064])
        put('coffeeCup',x+u,y+.027,z+side*.382,.88*side*u)
    }else{
      put('ledger',x+.311,y,z,-.139)
      put('inkstand',x+.627,y,z+.124)
      put('coffeeCup',x-.647,y,z-.297,.117)
      if(x<-9)put('ink',x-.194,y,z+.116,-.441)
    }
  }
  for(const [x,z,id] of [[-11.064,3.74,2],[-9.476,3.74,5],[-10.67,1.701,7],[5.49,1.701,18],[6.67,3.74,4]]){
    resident(pt(x,z),facing+(z>3?-Math.PI:0),id,'sell',deck+.036)
  }
  onDuty(pt(3.616,-2.724),pt(6.11,-2.283),0,'browse')
  onDuty(pt(3.32,-3.992),pt(3.661,-2.711),2,'talk')
  onDuty(pt(-12.72,-3.957),pt(-11.11,-3.11),3,'watch')

  // Tables spill out under the old trees facing the sea.
  for(const s of sides){
    const g=frame(pt(7.21*s,33.42),lodge.dx,lodge.dz)
    for(const n of [-9.64,-1.7,6.682]){
      const x=8.99*s
      set('table',x,n+33.42)
      put('tableLinen',x,.801,n+33.42,0,[.72,.918,.871])
      put('flagon',x+.161,.831,n+33.314)
      put('coffeeCup',x-.276,.831,n+33.617)
      for(const t of sides){
        set('empireChair',x+.035*t,n+33.42+.753*t,t<0?.067:3.16)
      }
    }
    const a=pt(9.75*s,24.132),b=pt(10.965*s,24.436)
    onDuty(a,b,s<0?6:1,'talk')
    onDuty(b,a,s<0?3:8,'watch')
    const seat=along(g.point(s*5,12),g.point(s*5,8))
    bench(w,seat,0,0,.026,2.581,0x547062)
    prop(rectangle(seat,0,0,2.63,.465))
    for(const x of [3.176,13.07]){
      set('plantpot',s*x,6.633,0,1.69)
      put('roseTray',s*x,.349,6.633,1.76,.86)
    }
  }
  for(const x of [4.227,9.295]){
    const p=pt(x,9.173)
    onDuty(p,pt(3.426,7.011),x<6?11:3,'watch')
  }
  const loop=(...points:P[])=>points.map(([x,n])=>pt(x,n))
  promenade(loop([0,8.74],[-.658,19],[.018,50.385],[5.24,54],[18.214,48.43],[18.341,16.076],[14.843,11.3]),130,[
    {at:0,clothes:[2,7]},{at:47,clothes:[14,8],pause:[52,8]},{at:88,clothes:[0]}
  ])
  w.finish(parent,'Lystgangen',pt(0,27),166)
}

export function buildEnghave(parent:Group){
  assemblyRoom(parent)
  visitors(parent)
  hamlet(parent,'Enighedsværn · Udhusene',wing,pt(0,0))
  hamlet(parent,'Vesterbros Jorder',nursery,growers.point(13,0))
  hamlet(parent,'Reberbanerne',ropeSheds,avenue.point(50,0))
  const wind=flax(parent),lift=lumber(parent),sail=strand(parent)
  return (time:number,dt:number,p:P)=>{
    // The boats set their own visibility, including before a first
    // visit. Skipping that step leaves them at the world origin.
    sail(time,p)
    wind(time,dt,p)
    lift?.(time,dt,p)
  }
}
