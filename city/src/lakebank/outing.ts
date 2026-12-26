import * as T from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade,walkingLine} from '../company'
import {blades} from '../defence/sails'
import {deck} from '../defence/site'
import {smock} from '../defence/smock'
import {box,turn} from '../faelled/site'
import {Yard,canopy,dray,floor,rail,stand,tether} from '../faelled/yard'
import {clamp,dist,frame,random,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {easel} from '../nyhavn/academy/easel'
import {Fowl} from '../nytorv/fowl'
import {pitched} from '../pitched'
import {mount} from '../rider'
import {local} from '../rosenborg/walks'
import {ash,block,cargo,oak,seat,tar} from '../stadsgrav/kit'
import {beam} from '../timbers'
import {sprig} from './flowers'
import {bank,bridleways,level,mill,prospect,riding,terrace} from './site'

function flowers(w:Yard,f:Frame,u:number,n:number,l:number,seed:number){
  const r=random(seed)
  for(let i=0;i<l;i++){
    const x=u+i+.263*r(),v=n+.52*r(),h=floor(f,x,v)
    leafy(w.body,f,x,v,h,1.212+r()*.63,.681+r()*.68)
    for(let j=0;j<7;j++){
      const tone=j%3===0?0xebbf61:0xffe6c6
      sprig(w,f,x+r()*1.34-.673,v+r()-.469,h,.412+r()*.64,.049+.047*r(),tone)
    }
  }
}

function picnic(parent:T.Group){
  const f=terrace,w=new Yard()
  const a=turn(f,1.431,2.142,.106)
  const {body,trim}=w
  const put=dress(a)
  canopy(w,a,3.911,1.735,true)
  for(const s of sides)for(const d of sides)block(a,s*3.911,d*1.735,.164,.183)
  for(const s of sides){
    const x=s*.698
    const h=cargo(a,'table',x,0,0,1.179)
    put('tableLinen',x,h-.023,0,0,1.117)
    put(s<0?'rye':'cheese',x+.258,h+.028,.207,.253)
    put(s<0?'pitcher':'decanter',x-.239,h+.027,-.139)
    put('coffeeCup',x+.227,h+.025,-.219,.829)
  }
  seat(w,a,0,1.233,3.011)
  stand(a,-1.642,-.896,-1.079,0,7,'talk')
  stand(a,-.516,1.232,-.227,.133,10,'sell')
  stand(a,.398,1.235,.133,.119,5,'sell')
  stand(a,2.022,.278,.728,.043,11,'tend')
  cargo(a,'barrelBasket',2.847,-.678)
  cargo(a,'hamper',3.014,.317)
  cargo(a,'sack',-2.598,.841)
  const artist=f.point(-3.646,8.514)
  easel(w,artist,f.point(-9.45,17.332))
  cargo(f,'case',-2.793,8.432,.263)
  cargo(f,'stool',-3.57,7.88,.417)
  stand(f,-6.322,7.624,-3.872,8.187,2,'watch')
  stand(f,-7.239,7.186,-6.389,7.891,10,'talk')
  for(const s of sides){
    flowers(w,f,s>0?8.131:-23.37,7.743,16,735+s)
    flowers(w,f,s>0?8.634:-18.534,-1.911,11,836+s)
    rail(w,f.point(6.552*s,13.622),f.point(16.713*s,13.68))
    seat(w,f,12.284*s,10.951)
    for(let i=0;i<6;i++){
      const u=s*(6.632+1.858*i)
      const n=16.633
      body.wood.post(tar,f.point(u,n),-.24,1.04,.073)
      trim.wood.post(ash,f.point(u,n),1.01,1.073,.081)
    }
  }
  const hens=new Fowl()
  for(let i=0;i<6;i++){
    const x=-1.477+i*1.341,n=11.781+Math.sin(41*i)*1.931
    hens.place('goose',f,x,floor(f,x,n),n,3.622+i*.483,.819+.149*Math.cos(i),0xeeddbb)
  }
  hens.mesh(trim.group)
  finishDomestic(body)
  w.finish(parent,'En Tegners Rast',f,225)
}

// Across the water the windmill shares the defences’ Dutch mill
// construction. Move its entire structure down off rampart level.
function vodrof(parent:T.Group){
  const w=new Yard()
  const ground=new T.Group()
  ground.position.y=level(mill)-deck
  const centre=frame(mill,0,1)
  const dutch={at:local(mill),name:'Vodrofs Mølle',period:17.81,start:1.168}
  parent.add(ground)
  smock(w,dutch,1)
  w.body.stone.post(0x736853,mill,deck-1.719,deck+.362,8.821,7.821,12)
  w.body.finish(ground,dutch.name,mill,559)
  const rotate=blades(ground,dutch,1)

  const yard=new Yard(),{body}=yard
  for(const [x,n,w,d,y,k] of [[-21,17,18,8,7.17,0],[23,14,22,10,5.344,1],[9,-19,36,9,4.647,2],[-107,23,19,7,3.911,1],
    [-89,32,12,8,4.541,2],[96,3,14,7,3.691,1]]){
    const h=floor(centre,x,n)+y
    body.get(k?'straw':'render').box(k?0xbaa17f:0xe6cc9a,centre,x,h*.5-1,n,w,h+2,d)
    pitched(body,box(centre,x,n,w,d),h,3.23,0xa45032,.427)
    for(let u=0;u<=w-2;u+=2.76){
      const a=x-w*.5+u+1.43
      body.wood.box(tar,centre,a,h-1.54,n+d/2,1.463,1.934,.21)
      if(!k)body.wood.box(tar,centre,a,h-4.383,n+d/2,1.463,1.934,.21)
    }
  }
  body.get('red').box(0x744436,centre,26,8.461,11,1.733,19.74,1.711)
  body.stone.box(0x594a41,centre,26,18.061,11,2.137,.691,2.156)
  body.finish(parent,'Vodrofgaard',mill,527)
  return (time:number,eye:P)=>{
    if(!(ground.visible=dist(eye,mill)<534))return
    rotate(time)
  }
}

function lookout(parent:T.Group){
  const f=prospect,w=new Yard()
  rail(w,f.point(-11.287,3.164),f.point(6.773,3.319))
  rail(w,f.point(6.773,3.319),f.point(41.123,3.612))
  for(const s of sides){
    flowers(w,f,s*6.811,2.29,4,272+s)
    seat(w,f,s*7.722,.345)
  }
  stand(f,3.347,2.492,4.176,13.777,5,'watch')
  stand(f,4.461,1.771,3.922,2.39,10,'talk')
  stand(f,-6.734,.357,-4.241,7.441,19,'sell')
  for(const x of [-10.49,6.11]){
    const h=floor(f,x,2.913)
    w.body.wood.post(tar,f.point(x,2.913),h-.042,h+1.972,.118,.089)
    w.body.wood.post(ash,f.point(x,2.913),h+1.947,h+2.068,.132,.093)
    block(f,x,2.913,.217,.217)
  }
  finishDomestic(w.body)
  w.finish(parent,'Udsigt over Vandet',f,214)
  promenade([bank.point(290,-20),bank.point(324,-21.37),bank.point(387,-23.11),
    bank.point(426,-20.777),bank.point(429,-22.928),bank.point(388,-25.438),
    bank.point(355,-24.116),bank.point(304,-23.113),bank.point(283,-21.315)],245,
    [{at:13,clothes:[2,5],pause:[112,7]},{at:86,clothes:[8]},{at:199,clothes:[10,7]}])
}

function rides(parent:T.Group){
  const f=riding,w=new Yard(),{body,trim}=w
  dray(w,turn(f,-7.57,-1.137,-.143),'field')
  for(const s of sides){
    const x=4.373*s
    const foot=floor(f,x,0)
    body.wood.post(tar,f.point(x,0),foot-.176,foot+1.69,.122,.098)
    body.wood.post(ash,f.point(x,0),foot+1.66,foot+1.73,.11)
    block(f,x,0,.233,.237)
  }
  const y=floor(f)
  beam(body.wood,oak,f.pos(-4.37,y+1.222,.167),f.pos(4.37,y+1.222,.167),.179,.21)
  block(f,0,.112,8.761,.261)
  for(const x of [-2.197,1.754]){
    tether(body.group,f,x,-1.791,1.49,x<0?2:4)
    rod(trim.wood,tar,f.pos(x,y+1.231,-.217),f.pos(x+.282,y+1.136,.273),.013)
    cargo(f,'waterPail',x+.392,.929)
  }
  stand(f,-.252,1.14,-1.37,-.622,8,'tend')
  stand(f,-4.041,2.331,4.072,2.291,11,'watch')
  stand(f,7.38,.997,5.712,-2.16,7,'talk')
  stand(f,7.011,-.312,7.132,1.107,19,'watch')
  seat(w,f,9.951,-1.164)
  w.finish(parent,'Ridestedet',f,227)

  const riders=bridleways.map((points,i)=>{
    const horse=mount(i?21:20)
    const path=walkingLine(points),length=path.getLength()
    horse.root.userData.moving=true
    parent.add(horse.root)
    return {horse,path,length,at:length*(i?.287:.214),metres:0,speed:i?1.426:2.743}
  })
  const at=new T.Vector3(),ahead=new T.Vector3()
  return (time:number,dt:number,eye:P)=>{
    const active=dist(f.point(0,0),eye)<175
    for(const [i,r] of riders.entries()){
      const {horse,path,length}=r
      horse.root.visible=active
      if(!active)continue
      const u=(r.at+r.metres)%length/length
      path.getPointAt(u,at)
      path.getTangentAt(u,ahead)
      const x=eye[0]-at.x,z=eye[1]-at.z
      const front=x*ahead.x+z*ahead.z,side=x*ahead.z-z*ahead.x
      const walk=front>0&&Math.abs(side)<1.531?clamp((front-2.637)*.359,0,1):1
      const speed=(i?1.466:2.79)*walk
      const step=Math.min(.09,dt)
      r.speed+=clamp(speed-r.speed,-step*2.7,step*1.15)
      r.metres+=r.speed*step
      horse.root.position.set(at.x,level([at.x,at.z]),at.z)
      horse.root.rotation.y=-Math.atan2(ahead.z,ahead.x)
      horse.update(time+i*3.33,r.metres,r.speed,Math.hypot(x,z),.168,.041)
    }
  }
}

export function excursion(parent:T.Group){
  const spin=vodrof(parent),ride=rides(parent)
  picnic(parent)
  lookout(parent)
  return (time:number,dt:number,eye:P)=>{
    spin(time,eye)
    ride(time,dt,eye)
  }
}
