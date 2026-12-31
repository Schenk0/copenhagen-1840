import {Group} from 'three'
import {clamp,dist,random,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import type {OarSound} from '../hyre/signals'
import {half,moored} from '../krudtloeb/passage'
import {Work,legend,sides} from '../mason'
import {pramWake,wake} from '../nyhavn/wake'
import {at} from '../orlog/site'
import {ring} from '../timbers'
import {prop} from '../world'
import {bladeExit,makeFerry,strokeLength} from './boat'
import {channel as f,jettyWidth,planks,tender,tread,width} from './canal'

function wharves(parent:Group){
  const w=new Work(),b=w.wood,tar=0x342921,oak=0x91663e
  for(const s of sides){
    const u=s<0?0:width,x=u+s*1.471
    if(s<0)for(const n of [-2.461,2.461]){
      const p=f.point(x,n)
      b.post(tar,p,-.138,1.235,.187,.178,10)
      b.post(0xdac6a0,p,1.21,1.324,.179,.144,10)
      w.iron.post(0x302a27,p,1.066,1.174,.19,.19,10)
      for(let j=0;j<4;j++)ring(b,0x92714c,f,x,.673+.058*j,n,.201,.037,Math.PI/2,12)
      prop(rectangle(f,x-.192,x+.192,n-.192,n+.192))
    }
    // At the launch shed the sign hangs from the tie above the aisle.
    const sign=s<0?at(f,x,-2.461,-Math.PI/2):at(f,u+.69,0,Math.PI/2)
    if(s<0)b.box(oak,sign,0,1.62,0,.146,2.02,.148)
    const height=s<0?2.278:2.931
    b.box(0x803a2c,sign,0,height,0,2.42,.467,.133)
    legend(w,sign,0,height,.081,2.329,.427,[s<0?'CHRISTIANSHOLM':'GRØNLANDSKE HANDEL'])
    for(let i=0;i<planks;i++)b.box(i%2?oak:0x7d5639,f,u+s*(i*tread+.017),.016,0,tread-.006,.119,jettyWidth)
    for(const n of [-1.813,1.813])b.box(tar,f,u+s*.695,.093,n,1.594,.079,.13)
  }
  w.finish(parent,'Ved Trangraven',f.point(width/2,0),246)
}

export function harbourFerry(parent:Group,play:OarSound){
  wharves(parent)
  const boat=new Group()
  boat.name='Over Trangraven'
  boat.userData.moving=true
  boat.rotation.y=-Math.atan2(f.dz,f.dx)
  parent.add(boat)
  const row=makeFerry(boat),rng=random(18401)
  const travel=width-2*moored,strokes=Math.round(travel/strokeLength)
  let direction=1,last=-.24,lift=-10,period=2.2
  return (time:number,dt:number,p:P)=>{
    const moving=tender.way,before=tender.distance
    const q=tender.advance(dt,p)
    const x=tender.distance,centre=f.point(x,0),range=dist(centre,q)
    boat.visible=range<249
    if(!boat.visible)return q
    boat.position.set(centre[0],0,centre[1])
    if(tender.way)direction=tender.way
    const along=direction===1?x-moored:width-moored-x
    // Feather the blades at either end, with an integral number of
    // strokes between quays. Sound and ripples follow the same stroke.
    const cycles=strokes*along/travel-.24
    const speed=Math.abs(x-before)/dt
    const strength=clamp(speed/2.5,0,1)
    row(cycles,direction,strength,time,range)
    const enter=Math.floor(cycles)>Math.floor(last)
    const leave=Math.floor(cycles-bladeExit)>Math.floor(last-bladeExit)
    function gain(at:P,r:number){return Math.max(0,1-dist(q,at)/r)**2}
    if(enter||leave){
      for(const side of sides){
        const water=f.point(x+(enter?1:-1)*1.204*direction,side*6.288)
        const power=gain(water,29)*(.8+.2*strength)
        const pitch=.867+.135*rng()
        if(enter){
          play('catch',water,.267*power,pitch,0)
          const lock=f.point(x,side*2.31)
          play('pin',lock,.097*gain(lock,21),.89+.14*rng(),.041)
        }else{
          play('lift',water,.189*power,pitch,0)
          play('drip',water,.116*power,.96+.115*rng(),.213+.119*rng())
        }
      }
      if(leave){period=time-lift;lift=time}
    }
    if(moving&&!tender.way){
      const edge=f.point(x+direction*half,0)
      play('hull',edge,.204*gain(edge,27),.804,0)
    }
    last=cycles
    wake(pramWake,...centre,direction*f.dx,direction*f.dz,speed,time-lift,period)
    return q
  }
}
