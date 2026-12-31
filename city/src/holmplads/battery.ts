import {block,hands,hemp,iron,line,oak,pine,red,tar} from '../fladen/kit'
import type {Frame} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {at} from '../orlog/site'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {point} from './site'

function colours({body,trim}:YardWork,f:Frame){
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

// A school battery for dry drill. Keep open lanes to run the guns back.
// The gun beds, tackles and individual crews here are interpretive.
export function school(w:YardWork){
  const b=w.body.wood
  colours(w,point(80.666,5.921,-.721))
  for(const [j,x] of [60.67,68.62,76.566,84.911,92.861,100.817].entries()){
    const f=point(x,7.53,-Math.PI/2),p=f.pos
    const {man,put}=hands(f)
    for(let i=0;i<17;i++){
      const n=(i-8)*.215
      w.trim.get('floorboards').box((i+j)%3?0x88694c:0x977559,f,-.981,-.061,n,6.883+.067*(i%3),.181,.213)
    }
    const a=at(f,j===2?-2.113:j===4?-1.178:0,0,j===2?-.051:0)
    carriage(w,a,.026)
    block(a,.111,0,2.919,1.524)
    const {set}=hands(a)
    for(const s of sides){
      const n=1.727*s
      b.box(tar,f,2.46,.368,n,.306,.774,.33)
      b.box(red,f,2.46,.748,n,.341,.088,.383)
      block(f,2.46,n,.301,.313)
      line(w.trim.wood,hemp,p(2.46,.496,n),a.pos(-.361,.529,.542*s),.034,j===2?.158:.347)
      for(const u of [-.897,.918])w.trim.wood.box(pine,a,u,.115,.674*s,.198,.155,.258)
    }
    if(j%2===0){
      put('hawser',-3.786,.041,1.186,.175,.857)
      set('waterPail',-2.816,1.466)
    }
    if(j===2||j===4){
      man(-2.086,-1.177,-1.816,.138,3)
      man(-3.651,-1.117,-2.801,.381,4,'watch')
      man(-1.912,1.141,-2.131,.404,3,'stoop')
      const a=p(-4.493,.073,-1.977),z=p(-1.016,.093,-1.977)
      rod(w.trim.wood,pine,a,z,.041)
      rod(w.trim.wood,tar,p(-1.311,.116,-1.977),z,.108,8)
    }
  }
  const {man}=hands(point(75.749,13.534))
  man(0,0,1.671,-1.339,5,'demonstrate')
  man(1.671,-1.339,.29,0,4,'watch')
  man(2.184,-.118,-.131,0,3,'watch')
  man(.861,-2.371,.048,.282,13,'sentry')
}
