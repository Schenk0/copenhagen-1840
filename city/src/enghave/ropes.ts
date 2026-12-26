import type {Group} from 'three'
import {finishDomestic,leafy,plot,rose} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {block,hands,hemp,light,line,oak,pine,tar,yaw} from '../fladen/kit'
import {bobbin,coils} from '../fladen/ropewalk'
import {type Frame,type P,dist,random} from '../geometry'
import {sides,Work} from '../mason'
import {MarketCloth} from '../marketCloth'
import {at} from '../orlog/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {growers,ropewalks} from './site'

function runway(w:YardWork,f:Frame,i:number){
  const b=w.body.wood,p=f.pos
  const {set,man,carry}=hands(f)
  const count=21-i,length=i===0?10:11.254
  const first=i===1?32.441:15.876
  const last=first+length*count
  for(let k=0;k<=count;k++){
    const u=k*length+first
    const h=(k===0||k===count)?2.291:1.291
    for(const s of sides){
      const z=1.038*s
      b.box(k%5===0?tar:oak,f,u,h*.5,z,.137,h,.137)
      b.box(light,f,u,h-.22,z,.151,.078,.152)
      if(h>2)beam(b,pine,p(u+(k?1:-1)*1.455,.1,z),p(u,1.936,z),.14,.176)
    }
    b.box(pine,f,u,1.141,0,.151,.136,2.567)
    if(!k)continue
    for(const v of [-.776,-.385,.004,.419,.791]){
      line(k%3===0?w.trim.wood:b,i===1?hemp:k%2?pine:light,p(u-length,1.249,v),p(u,1.249,v),.028,.208+.107*Math.sin(k*2+v),5)
    }
  }
  block(f,(first+last)*.5,0,last-first+.272,2.263,.187)
  if(i===1){
    coils(w,at(f,15.423,5.646),6)
    set('cask',23.481,3.54,.254)
    set('case',22.697,3.624,.326)
    man(17.288,4.777,17.549,5.33,4,'tend')
    man(19.616,3.959,18.126,4.746,2,'watch')
  }else{
    coils(w,at(f,12,-4.32),4)
    for(const n of [1,2.3,3.6])set('hawser',9.251,n,.148,1.634)
  }
  man(first+3,1.861,first+3,.26,4)
  man(last-.78,-1.638,last-.613,.861,19,'stoop')
  for(const x of [51,104,181]){
    set('hawser',x,-3.681,.843,1.23)
    man(x+.56,-2.682,x,-3.681,12,'stoop')
  }
  const route=(
    n:number,start:number,stop:number,load:number[]
  )=>carry([[start,n],[start+12,n],[stop-12,n],[stop,n],[stop+2,n+1.414],[stop,n+2.881],[stop-15,n+2.881],[start+6,n+2.881],[start,n+2.881],[start-2,n+1.413]],load,1.033,[0,3])
  route(2.81,38,124,[3,4,1,2])
  route(2.81,139,last-4,[5,3,4])
}

function sunshade(w:Work,g:Frame){
  const c=new MarketCloth(),b=w.wood
  for(const x of [-4.18,4.18]){
    for(const n of [-2.149,2.149]){
      b.box(tar,g,x,1.794,n,.137,3.612,.137)
      block(g,x,n,.169,.169)
    }
  }
  for(const n of [-2.149,2.149]){
    b.box(oak,g,0,3.317+n*.13,n,8.833,.128,.213)
  }
  c.patch(40,18,8.74,{field:0xe9d9b8,trim:0x435648,braid:.18},(x,y)=>{
    const u=(x-.5)*8.674,n=(y-.5)*5.046
    return {p:g.pos(u,3.454-.375*Math.sin(y*Math.PI)+.13*n,n),slack:.155*Math.sin(y*Math.PI),grain:[u,n],hem:.17}
  })
  c.mesh(w.group)
}

function nursery(w:Work){
  const g=growers
  const {put,set,man}=hands(g)
  const r=random(18346)
  for(let k=0;k<4;k++){
    plot(w,at(g,3.55+k*11.85,-1.333),8.43,5.468,k===1?3:k+1,k+407)
    plot(w,at(g,3.55+k*11.85,-9.426),8.43,5.413,k===0?3:k+2,k+98)
  }
  for(let i=0;i<20;i++){
    const x=17+i*1.3
    leafy(w,g,x,9.221,0,1.68,1.345,.35>r()?0xadb96c:0xc2d391)
    for(let k=0;k<5;k++)rose(w,g,x+(r()-.5)*1.528,9.613-.641*r(),.576+r()*.455,.048+.048*r(),i%3===0?0xb33e43:0xdb945e)
  }
  const shelter=at(g,3.015,6.608)
  sunshade(w,shelter)
  for(const x of [-.271,.894,2.052]){
    set('table',x,6.212)
    for(let i=0;i<5;i++){
      const n=6.209+.15*Math.sin(i)
      put('plantpot',x+(i-2)*.216,.805,n,.84,.784)
      put('roseTray',x+(i-2)*.223,.964,n,i*.618,.416)
    }
  }
  man(.891,7.364,.652,6.465,10,'tend')
  man(.376,4.994,.494,6.427,6,'talk')
  man(1.412,4.624,.486,5.4,11,'watch')
  set('tub',4.685,7.156)
  man(15.24,2.237,15.731,-2.361,3,'stoop')
  man(26.321,-.416,27.846,-2.891,14,'watch')
  marketCart(g.point(37,4.537),yaw(g)+.077,1,'greens')
  const loop:P[]=[[10,2.695],[9,4.354],[15,5.311],[28,4.877],[30,3.056],[25,2.161],[13,1.785]]
  promenade(loop.map(([u,n])=>g.point(u,n)),46,[{at:4,clothes:[2,8],pause:[12,5]},{at:19,clothes:[5]}])
  finishDomestic(w)
}

export function flax(parent:Group){
  const body=new Work(),trim=new Work(),w={body,trim}
  for(const [i,f] of ropewalks.entries())runway(w,f,i)
  const drum=at(ropewalks[1],11,-.787)
  const turn=bobbin(w,drum)
  block(drum,0,0,3.583,2.711)
  const center=drum.point(0,0)
  body.finish(parent,'Vestre Reberbaner',ropewalks[1].point(120,0),491)
  trim.finish(parent,'I Banegraven',ropewalks[1].point(120,0),224)
  const flowers=new Work()
  nursery(flowers)
  flowers.finish(parent,'Bag Vesterbro · Planterne',growers.point(15,0),187)
  return (time:number,dt:number,p:P)=>{
    const d=dist(center,p)
    if(d<136)turn(time,dt,d)
  }
}
