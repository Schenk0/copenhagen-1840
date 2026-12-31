import {block,hemp,iron,line,oak} from '../fladen/kit'
import type {Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'

export function colours({body,trim}:YardWork,f:Frame){
  const cloth=new MarketCloth(),h=14.26
  body.wood.post(0xdac398,f.point(0,0),-.037,h,.177,.077,10)
  sphere(body.iron,0xc7994f,f,0,h,0,.172)
  block(f,0,0,.367,.354)
  for(const s of sides){
    body.wood.box(oak,f,.273*s,1.243,0,.21,2.489,.364)
    for(const y of [.611,2.182])trim.iron.box(iron,f,.263*s,y,0,.271,.118,.414)
    line(body.wood,hemp,f.pos(.079,h-.24,0),f.pos(.337,1.41,.148*s),.021,.17)
  }
  // Split naval fly. Match the panel boundaries as the breeze lifts it.
  for(const [a,b] of [[0,1.32],[1.32,1.738],[1.738,5.447]]){
    for(const [c,d] of [[0,1.32],[1.32,1.529],[1.529,1.738],[1.738,3.058]]){
      const colour=a===1.32||d===1.529||c===1.529?0xefe3cb:0x932724
      cloth.patch(Math.ceil((b-a)*6),Math.ceil((d-c)*6),b-a,{field:colour,trim:colour,braid:0},(u,v)=>{
        const y=c+(d-c)*v
        const reach=b>2?b-1.947*(1-Math.abs(1-y/1.529)):b
        const x=a+(reach-a)*u
        return {p:f.pos(.089+x,h-.25-y-.069*x,.042+x*.091*Math.sin(x*2.33+y*.472)),
          grain:[x,y],slack:x*.206,hem:3.058-y}
      })
    }
  }
  cloth.mesh(body.group)
}
