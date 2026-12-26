import * as T from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {turn} from '../faelled/site'
import {Yard,dray,floor,stand} from '../faelled/yard'
import {Batch,dist,frame,random,type Frame,type P} from '../geometry'
import {waterline} from '../landing'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {passenger} from '../nyhavn/ferryman'
import {Fowl} from '../nytorv/fowl'
import {timber} from '../siding'
import {ash,block,cargo,iron,oak,rack,tar} from '../stadsgrav/kit'
import {beam,ring} from '../timbers'
import {skiff} from '../udenfor/strand'
import {bank,pebling,reeds,springs} from './site'

const {sin,cos,PI}=Math

function sedge(w:Yard,f:Frame,x:number,n:number,l:number,seed:number){
  const r=random(seed)
  const tones=[0x756833,0x657134,0x948448,0x525d2e]
  for(let i=0;i<Math.floor(l*2.83);i++){
    const u=x+l*r(),d=n+1.93*r()
    const foot=floor(f,u,d)
    const height=.571+r()*1.04
    if(i%3===0)leafy(w.body,f,u,d,foot,.812,height*.541,0x9dae68)
    for(let j=0;j<7;j++){
      const a=6.28*r(),v=u+.509*cos(a),t=d+.488*sin(a)
      const h=height*(.798+.34*r()),y=floor(f,v,t)
      const lean=.052+.341*r()
      const key=(k:number,s:number)=>f.pos(v+k*k*lean*cos(a)+s*.035*sin(a),y+k*h,t+k*k*lean*sin(a)-s*.035*cos(a))
      const b=j<3?w.body.wood:w.trim.wood
      const c=tones[i%4]
      b.quad(c,key(-.094,-1),key(.631,-.813),key(.631,.813),key(-.094,1))
      b.tri(c,key(.631,-.813),key(1,0),key(.631,.813))
      if(j===0&&i%2===0)rod(w.trim.wood,0x695033,key(.861,0),key(1.002,0),.026,5)
    }
  }
}

function sluice(parent:T.Group){
  const w=new Yard(),f=springs,p=f.pos,{body,trim}=w
  const water=body.get('water')
  const h=floor(f)
  const edge=(x:number,n:number)=>p(x,floor(f,x,n)+.26,n)
  const colours=[0x797367,0x776b59,0x796d5d,0x655e57,0x908679]
  // Follow the slope in short courses. The visible run disappears
  // under the timber coverings at both ends of this small branch.
  for(let i=0;i<14;i++){
    const a=-12+1.764*i,b=a+1.764
    if(i>0&&i<13)water.quad(0x536457,edge(-.963,a),edge(-.963,b),edge(.963,b),edge(.963,a),1.744,.965)
    for(const s of sides){
      const x=1.177*s
      const y=floor(f,x,(a+b)*.5)
      body.stone.box(0x534d48,f,x,y+.111,(a+b)*.5,.521,.733,1.793)
      body.stone.box(colours[i%5],f,x,y+.073,(a+b)*.5,.589,.448,1.741)
      for(let j=0;j<2;j++)body.stone.box(colours[(i*3+j)%5],f,x,y+.429,a+.44+.88*j,.613,.244,.858)
      body.wood.box(tar,f,s*.906,y+.204,(a+b)*.5,.091,.561,1.832)
      body.wood.box(oak,f,x,y+.546,(a+b)*.5,.379,.14,1.781)
      body.wood.post(tar,f.point(s*1.152,a),y-.259,y+.796,.108,.103,7)
      if(i%3===0)trim.iron.post(iron,f.point(s*1.152,a),y+.658,y+.734,.118)
    }
  }
  for(const s of sides){
    const end=s>0?12.277:-11.817
    const y=floor(f,0,end)
    body.wood.box(tar,f,0,y+.142,end,2.263,.981,.281)
    for(let i=-5;i<=5;i++)body.wood.box(i%2?oak:tar,f,.191*i,y+.18,end+.17*s,.184,.841,.085)
    body.wood.box(oak,f,0,y+.621,end,2.693,.198,.408)
    body.iron.box(iron,f,0,y+.372,end+.237*s,2.178,.073,.047)
    for(let i=-3;i<=3;i++)body.wood.box(i%2?tar:oak,f,0,y+.668,end-s*(.187+.276*(i+3)),2.911,.134,.267)
    body.wood.box(tar,f,s*1.061,h+1.928,0,.231,4.114,.248)
    beam(body.wood,oak,p(s*1.167,h+.51,3.257),p(s*1.091,h+3.475,0),.176,.176)
    beam(body.wood,tar,p(s*1.167,h+.677,-2.841),p(s*1.091,h+3.57,0),.178,.134)
    beam(body.wood,ash,p(s*1.09,h+2.771,-.037),p(s*.294,h+3.683,-.037),.111,.14)
    body.iron.box(iron,f,s*.867,h+1.482,.278,.091,2.643,.12)
    trim.iron.box(iron,f,s*1.072,h+3.681,0,.563,.313,.283)
    body.wood.box(ash,f,s*1.066,h+3.996,0,.326,.153,.317)
    for(let k=0;k<8;k++){
      const a=k*PI/4
      rod(trim.iron,iron,p(s*1.371,h+3.672,0),p(s*1.374,h+3.672+cos(a)*.287,sin(a)*.287),.031)
    }
  }
  body.wood.box(oak,f,0,h+3.837,0,3.022,.231,.254)
  rod(body.iron,iron,p(-1.672,h+3.519,0),p(1.672,h+3.519,0),.073,9)
  for(const x of [-1.485,1.485]){
    const face=turn(f,x,0,PI/2)
    ring(body.wood,tar,face,0,h+3.517,0,.422,.076,0,14)
    ring(trim.iron,iron,face,0,h+3.517,0,.496,.019,0,14)
  }
  for(let i=0;i<4;i++)ring(trim.wood,ash,turn(f,0,0,PI/2),0,h+3.517,-.077+i*.049,.119,.024,0,10)
  const m=new T.Group(),panel=new Batch(),drum=new Batch()
  const local=frame([0,0],1,0),disk=frame([0,0],0,1)
  for(let j=0;j<6;j++)panel.box(j%2?oak:tar,local,0,.117+.223*j,.063,1.763,.216,.166)
  for(const s of sides)panel.box(ash,local,.681*s,.72,.167,.101,1.361,.137)
  panel.box(tar,local,0,1.374,.086,1.911,.134,.287)
  const stop=panel.mesh(m,timber)!
  rod(drum,tar,[-.653,0,0],[.653,0,0],.193,10)
  for(const s of sides){
    const n=s*.644
    ring(drum,ash,disk,0,0,n,.551,.061,0,16)
    ring(drum,tar,disk,0,0,n,.472,.047,0,16)
    for(let i=0;i<6;i++){
      const a=i*PI/3
      rod(drum,oak,[n,.09*cos(a),.09*sin(a)],[n,.543*cos(a),.543*sin(a)],.038)
      if(s>0)rod(drum,ash,[n,.542*cos(a),.542*sin(a)],[n,.746*cos(a),.746*sin(a)],.037)
    }
  }
  for(let i=0;i<13;i++)ring(drum,ash,disk,0,0,-.335+i*.052,.214,.027,0,10)
  const wheel=drum.mesh(m,timber)!
  wheel.position.set(...p(-2.328,h+1.037,-1.272))
  wheel.rotation.order='YXZ'
  wheel.rotation.y=stop.rotation.y=-Math.atan2(f.dz,f.dx)
  block(f,-2.33,-1.273,1.513,1.271)
  for(const s of sides){
    const x=-2.328+s*.467
    body.wood.box(tar,f,x,h+.459,-1.272,.128,1.242,.176)
    beam(body.wood,oak,p(x,h-.16,-2.119),p(x,h+.78,-1.312),.101,.104)
  }
  const cable=new Batch()
  rod(cable,ash,[0,0,0],[0,1,0],.028)
  const rope=cable.mesh(m,timber)!
  rope.position.set(...p(0,h+1.416,.116))
  rod(body.wood,ash,p(-2.358,h+1.123,-1.269),p(-1.397,h+3.897,-.021),.027)
  m.userData.moving=true
  m.name='Ladegaards Aa · Sluseværk'
  parent.add(m)
  for(const x of [-5.816,5.723])sedge(w,f,x,-8.332,2.916,1200+x)
  sedge(w,f,2.138,6.418,5.34,1796)
  cargo(f,'hawser',-3.356,-3.764,.716)
  cargo(f,'case',-2.552,-5.985)
  cargo(f,'lumber',5.416,-1.511,.218)
  cargo(f,'pail',-2.479,3.465)
  stand(f,-3.556,-1.205,-2.337,-1.252,3,'ram')
  stand(f,-3.671,3.682,-2.253,3.136,11,'tend')
  stand(f,2.167,.834,.873,.799,8,'watch')
  finishDomestic(body)
  w.finish(parent,'Ladegaards Aa · stigbord',f,244)
  return (time:number,[x,z]:P)=>{
    if(!(m.visible=(x-f.x)**2+(z-f.z)**2<154*154))return
    const lift=.108+.76*(.5+.5*sin(time*.479))
    stop.position.set(...p(0,h+lift,0))
    wheel.rotation.x=lift/.193
    rope.position.y=h+lift+1.416
    rope.scale.y=3.518-lift-1.416
  }
}

function sheaves(w:Yard,f:Frame,x:number,n:number,k:number,index:number){
  const y=floor(f,x,n),p=f.pos,r=random(index+1382)
  const straw=index%3?0xb29b5b:0x968243
  const b=w.body.wood
  b.post(0x9c813f,f.point(x,n),y-.064,y+.72*k,.29*k,.15*k,8)
  b.post(straw,f.point(x,n),y+.71*k,y+1.522*k,.138*k,.193*k,8)
  for(let j=0;j<19;j++){
    const a=j*6.28/19,c=cos(a),s=sin(a)
    const tan=[0x886e3d,0xb8a35d,0xb29652,0xc0ad77,0x7d793a][(j+index+38)%5],h=k*(1.419+r()*.671)
    const stalk=(d:number,t:number)=>p(x+k*d*c,y+t,n+k*d*s)
    const base=stalk(.299+r()*.114,-.037),knot=stalk(.159,.738*k),tip=stalk(.197+r()*.184,h)
    rod(w.trim.wood,tan,base,knot,.021,4)
    rod(w.trim.wood,tan,knot,tip,.017,4)
    if(j%3===0)rod(w.trim.wood,0x705038,tip,stalk(.407,h+.115),.022,4)
    const foot=stalk(.205,.984*k)
    w.trim.wood.tri(tan,knot,[foot[0]+s*.054,foot[1],foot[2]-c*.054],stalk(.29+r()*.154,h-.091))
  }
  for(const v of [.744,1.149])ring(b,tar,f,x,y+v*k,n,(v>.9?.243:.173)*k,.021,PI/2,10)
  block(f,x,n,.592*k,.573*k)
}

function cutting(parent:T.Group){
  const w=new Yard(),f=reeds,{body,trim}=w
  const r=random(183715)
  for(const s of sides){
    const u=s*13.438
    sedge(w,f,u-10.32,7.743,18.42,s*117)
    sedge(w,f,u-6.718,5.164,12.681,s*272)
    for(let i=0;i<8;i++){
      const x=u*.513+.834*(i%4)+.213*r(),n=1.062+1.49*Math.floor(i/4)+.274*r()
      sheaves(w,f,x,n,.73+.439*r(),23*s+i)
    }
  }
  rack(w,f,3.056,4.235,4.917,floor(f,3.056,4.235)+1.841)
  const scythe=(x:number,n:number,angle:number)=>{
    const a=turn(f,x,n,angle),base=floor(a),p=a.pos
    const h=(t:number)=>p(t*.942,base+.14+t*1.626,.019*sin(t*PI))
    rod(body.wood,oak,h(0),h(1.061),.031)
    rod(trim.wood,ash,h(.511),p(.343,base+1.21,.167),.043)
    const blade=(u:number,t:number)=>p(.033-.409*u,base+.117-.048*t*(1-u),.962*u-.022-.088*t*(1-u)+.087*sin(u*PI))
    for(let i=0;i<7;i++)trim.iron.quad(iron,blade(i/7,0),blade(i/7,1),blade((i+1)/7,1),blade((i+1)/7,0))
  }
  scythe(1.74,4.169,.048)
  scythe(2.139,4.126,.057)
  scythe(-.783,2.916,-1.197)
  dray(w,turn(f,6.168,-2.478,PI-.153),'timber')
  cargo(f,'hamper',-.617,-1.169)
  cargo(f,'waterPail',-1.588,-1.332)
  cargo(f,'sack',1.052,-.217)
  const b=dress(f)
  b('bundle',-.588,floor(f,-.617,-1.169)+.363,-1.169,.17,.714)
  stand(f,-1.137,2.571,-.492,3.44,3,'ram')
  stand(f,.264,-1.276,-.694,-1.181,8,'stoop')
  stand(f,4.18,3.352,3.3,4.21,11,'tend')
  stand(f,-3.217,5.928,-1.71,10.278,19,'watch')
  const birds=new Fowl()
  for(let i=0;i<6;i++){
    const x=-9.231-i*.716,n=3.814+2.236*r()
    birds.place('goose',f,x,floor(f,x,n),n,r()*1.47,.815+.134*r(),0xeee7d4)
  }
  birds.mesh(trim.group)
  finishDomestic(body)
  promenade([[-1278,-333],[-1277,-321],[-1276,-309],[-1270,-290],[-1265,-282],[-1266,-291],[-1274,-311],[-1275,-331]],
    92,[{at:4,clothes:[3]},{at:41,clothes:[5,7],pause:[49,6]}])
  w.finish(parent,'Sankt Jørgens Sø · Sivskjærerne',f,187)
}

function boats(parent:T.Group){
  const craft=[bank,pebling,reeds].map((f,i)=>{
    const hull=skiff(i===2?0:1)
    hull.userData.moving=true
    const seat=new T.Group()
    seat.position.set(.785,-.069,0)
    hull.add(seat)
    const sit=passenger(seat,i===1?4:3,true,11+i)
    parent.add(hull)
    return {f,i,hull,sit}
  })
  return (time:number,eye:P)=>{
    for(const {f,i,hull,sit} of craft){
      const t=time+11.531*i
      const a=(i===1?-.0124:.0143)*time+(i===1?1.217:.524)
      const u=i===2?1.842:(i===1?237:303)+(i===1?127:148)*sin(a)
      const n=i===2?17.43:i===1?-55-27*cos(a):55-25*cos(a)
      const pos=f.point(u,n),range=dist(eye,pos)
      if(!(hull.visible=range<274))continue
      const yaw=i===2?-.091:Math.atan2((i===1?-27:25)*sin(a),(i===1?-127:148)*cos(a))
      hull.position.set(pos[0],waterline+.041*sin(t*1.127),pos[1])
      hull.rotation.set(.029*sin(t*1.118),yaw-Math.atan2(f.dz,f.dx),.025*cos(t*1.627),'YXZ')
      sit(t,range)
    }
  }
}

export function waterways(parent:T.Group){
  const lift=sluice(parent),sail=boats(parent)
  cutting(parent)
  return (time:number,eye:P)=>{
    lift(time,eye)
    sail(time,eye)
  }
}
