import type {Group} from 'three'
import {onDuty} from '../holmen/yard/exterior'
import {office,warehouse} from '../holmen/yard/houses'
import {sides} from '../mason'
import {dress} from '../models'
import {stand,rectangle} from '../placement'
import {stableHorse} from '../rider'
import {seal} from '../soelvgade/masonry'
import {ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {dark,green,hoist,iron,ochre,quarters} from './masonry'
import {eastGate,gardens,groom,guardA,guardB,hay,hayLoft,links,south} from './site'

function grooming(w:YardWork,parent:Group,x:number,d:number,facing:number,coats:number[]){
  const f=south(x,d,facing),p=f.point
  const gap=2.729,span=coats.length*gap
  const tar=0x5c4331
  const put=stand(f)
  for(let i=0;i<=coats.length;i++){
    const u=i*gap
    w.body.wood.box(tar,f,u,.637,-1.621,.207,1.293,.209)
    w.trim.iron.box(iron,f,u,1.198,-1.621,.232,.088,.23)
    ring(w.trim.iron,iron,f,u,.97,-1.463,.089,.017)
    if(i===coats.length)continue
    stableHorse(parent,p(u+gap*.5,0),.019,-Math.atan2(f.dz,f.dx)-1.551+i*.084,coats[i])
    if(i%2===0){
      put('pail',u+.498,-1.012,.413)
      onDuty(p(u+.392,.194),p(u+1.34,-.1),i?4:3,'tend')
    }
  }
  w.body.wood.box(tar,f,span/2,1.073,-1.621,span+.362,.149,.153)
  prop(rectangle(f,span/2,-1.621,span+.448,.214))
  dress(f)('hawser',span-.462,.037,-.713,.184,.582)
}

export function horseGuard(w:YardWork,parent:Group){
  for(const [i,h] of gardens.entries()){
    if(i%2===0){
      office(w,h,{bays:i===4?4:7,paint:i===4?0xbeb08e:0xbd9e72,eave:i?4.439:7.544,rise:3.162,
        door:1,backdoor:i?2:4,one:!!i,wood:i===2,chimney:[.366]})
    }else{
      warehouse(w,h,{bays:7,paint:i===1?0xad7851:0xbba078,eave:4.156,rise:2.483,
        frame:dark,hatches:[1,3,6],tile:i===1?0x634d48:0x9b4835})
    }
  }
  const yellow=0xc39c5d
  quarters(w,groom,{bays:8,high:5.887,rise:5.557,one:true,paint:0xc2a06a,chimneys:[.195,.81],doors:[1,6],sash:green})
  hoist(w,groom,5.887,4.492,2.447,yellow)
  quarters(w,hay,{bays:8,high:5.812,one:true,paint:0xc8ad7b,wall:'straw',sash:green,doors:[1,6]})
  quarters(w,hayLoft,{bays:18,high:6.983,rise:5.245,paint:0xb58a55,wall:'straw',doors:[1,6,14,16],
    rearDoors:[1,5,11,14],chimneys:[],ends:true,sash:0x605144})
  hoist(w,hayLoft,6.983,4.913,3.54,ochre)
  for(const h of [guardA,guardB]){
    quarters(w,h,{bays:39,high:7.873,rise:4.299,paint:yellow,sash:0x514b39,
      chimneys:[.014,.178,.362,.493,.627,.891,.984],doors:[1,6,11,17,22,27,32,37],
      rearDoors:[2,7,10,14,17,22,25,28,31,34,37],ends:true,
      dormers:[5,16,24,38,53,64,76,88,98,106]})
    const x=h.gate?.[0]??h.w/2
    for(const s of sides)dress(h.f)('lantern',x+s*2.568,2.798,.38)
  }
  for(const h of [...links,eastGate]){
    quarters(w,h,{bays:4,paint:yellow,high:5.413,sash:green,one:true,chimneys:[],rise:3.682})
    if(h===eastGate){
      seal(w,h.f,h.w*.5,4.697,.384,.802)
      for(const s of sides)dress(h.f)('lantern',h.w/2+s*2.442,2.612,.439,0,1.223)
    }
  }
  grooming(w,parent,110.18,59.234,0,[4,2,3])
  grooming(w,parent,51.738,53.79,Math.PI,[0,1])
}
