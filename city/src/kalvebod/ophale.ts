import {type V} from '../geometry'
import {gabled,onDuty} from '../holmen/yard/exterior'
import {hull,lines} from '../holmen/yard/hull'
import {house} from '../holmen/yard/plan'
import {stocks,type Slip} from '../holmen/yard/slips'
import {windlass} from '../holmen/yard/winch'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {beam,Docks,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {count,cradle,hall,high,rise,run,tower,vessel} from './site'

const tar=0x43332a,oak=0x765136,iron=0x302b26,flax=0x977649,spar=0x926f48

// A capstan on the covered upper floor, with the drum driving the
// purchase below it. The treadway and front gallery form a loop.
export function machine(w:YardWork){
  const f=tower,p=f.pos,b=w.body.wood
  const centre=8.5,n=-4.5
  const x0=at(f,centre,n)
  gabled(w,house(hall(0,0),hall(17,0),9),8.093,3.737,0x8e4933,0x71523a)
  for(const z of [-8.864,-.139]){
    for(const y of [.196,high-.337,high,high+.988,high+3.475]){
      const heavy=y<high
      b.box(heavy?tar:oak,f,8.5,y,z,17.1,heavy?.282:.144,heavy?.381:.196)
    }
    for(let i=0;i<=4;i++){
      const x=.146+i*4.178
      b.box(tar,f,x,4.039,z,.272,8.129,.264)
      for(const s of sides)if(x+s*1.392>0&&x+s*1.392<17){
        for(const y of [high-.462,7.844])beam(b,oak,p(x,y-1.071,z),p(x+s*1.336,y,z),.148,.161)
      }
      if(i===4)break
      if(z< -4||i===0||i===3){
        b.box(0x684d35,f,x+2.091,1.952,z,4.052,3.901,.218)
        for(let j=1;j<16;j++){
          w.trim.wood.box(0x4c392d,f,x+j*.261,1.952,z+(z< -4?-.111:.111),.023,3.799,.036)
        }
      }
      for(let j=1;j<4;j++)b.box(oak,f,x+j*1.047,high+.479,z,.082,.92,.089)
    }
  }
  for(const s of sides){
    const u=s>0?16.872:.128
    b.box(0x654e3a,f,u,high/2-.138,n,.243,high-.275,8.913)
    for(const z of [-1.368,-7.605]){
      b.box(oak,f,u,high+.973,z,.129,.117,2.669)
      b.box(oak,f,u,high+1.743,z< -4?-6.289:-2.662,.123,3.606,.141)
    }
    b.box(oak,f,u,high+3.425,n,.189,.263,8.964)
  }
  b.box(oak,f,.128,high+.973,n,.179,.13,3.924)
  b.box(oak,f,8.5,high-.121,n,17,.235,9)
  w.body.get('floorboards').quad(0xc3a17b,p(0,high,0),p(0,high,-9),p(17,high,-9),p(17,high,0),6.87,3.8)
  b.box(tar,f,8.5,8.071,n,17.109,.162,9.1)
  for(let i=0;i<8;i++){
    const u=.343+2.33*i
    b.box(0x5e4433,f,u,7.861,n,.17,.241,8.937)
    b.box(tar,f,u,high-.33,n,.255,.259,8.937)
  }
  // Light through the winch openings brings out the lower gear.
  w.body.stone.box(0x766858,f,8.5,.161,n,15.913,.352,8.911)
  for(const z of [-1.837,-7.112])for(const x of [3.936,13.07])b.box(tar,f,x,2.21,z,.398,4.422,.394)
  b.post(0x412f22,hall(centre,n),.299,high+.989,.549)
  for(let i=0;i<11;i++)ring(b,flax,f,centre,1.45+i*.085,n,1.083,.076,Math.PI/2,24)
  for(const y of [1.328,2.381]){
    b.post(oak,hall(centre,n),y-.113,y+.113,1.29,1.293,21)
    ring(w.trim.iron,iron,f,centre,y,n,1.301,.056,Math.PI/2,21)
  }
  const cap=high+1.268
  turnings(b,0x744932,x0,0,0,[[high,.97],[high+.247,.939],[high+.365,.756],
    [cap-.347,.689],[cap-.113,1.034],[cap+.31,1.036],[cap+.36,.864],[cap+.369,0]],16)
  for(const h of [high+.237,cap-.048,cap+.255])ring(w.body.iron,iron,f,centre,h,n,h>high+.3?1.044:.965,.058,Math.PI/2,18)
  for(let i=0;i<8;i++){
    const a=at(x0,0,0,Math.PI*i/4)
    beam(b,spar,a.pos(.84,cap+.117,0),a.pos(2.694,cap-.055,0),.124,.137,.021)
    b.box(0x875239,a,.689,high+.583,0,.256,.737,.169)
    w.trim.iron.box(iron,a,1.131,cap+.087,0,.127,.159,.158)
  }
  const tread=run/count
  for(let i=0;i<count;i++){
    const x=17+(i+.5)*tread
    b.box(spar,f,x,high-i*rise-.056,-4.43,tread+.021,.113,3.643)
    b.box(tar,f,x+tread*.5-.027,high-(i+.55)*rise,-4.43,.061,rise,3.601)
  }
  for(const z of [-2.661,-6.212]){
    const edge=(x:number,y:number)=>p(17+x*run,high*(1-x)+y,z)
    for(const y of [-.228,.931])beam(b,y<0?tar:oak,edge(0,y),edge(1,y),.182,y<0?.341:.137)
    for(let i=0;i<=6;i++)beam(b,oak,edge(i/6,-.291),edge(i/6,1.031),.128,.134,.009,f)
  }
  onDuty(hall(3.836,-1.882),hall(3,3),4,'watch')
  onDuty(hall(4.244,-4.77),hall(7,-4.774),3,'tend')
}

function masts(w:YardWork,q:Slip){
  const {f,bed}=q,p=f.pos
  const tops:V[]=[]
  for(const [x,height] of [[14.8,23.36],[26.46,27.28]]){
    const peak=height*.768,h=bed(x)+3.04,b=w.body.wood
    b.post(spar,f.point(x,0),h,peak,.279,.184,11)
    b.post(oak,f.point(x,-.248),peak-2.618,height,.144,.064)
    b.box(tar,f,x,peak-.488,-.083,1.794,.113,2.071)
    for(const u of [peak-.018,height])tops.push(p(x,u,-.153))
    const span=height*.239
    for(const s of sides){
      const foot=(d:number)=>p(x+1.198+d*2.514,h+1.332,s*3.364)
      const head=p(x,peak-.537,s*.631)
      for(const i of [0,.5,1])rod(b,tar,foot(i),head,.036)
      const step=(d:number,t:number):V=>{
        const a=foot(d)
        return [a[0]*(1-t)+head[0]*t,a[1]*(1-t)+head[1]*t,a[2]*(1-t)+head[2]*t]
      }
      for(let i=1;i<26;i++)rod(w.trim.wood,tar,step(0,i/27),step(1,i/27),.017,4)
      rod(b,tar,p(x,height-.421,-.237),p(x+5,h+1.298,s*3.434),.033)
    }
    for(const [y,width] of [[peak-1.546,span],[height-.922,span*.716]]){
      rod(b,tar,p(x-.275,y,-width),p(x-.275,y,width),.125,7)
      for(const s of sides)rod(b,tar,p(x-.275,y,width*s),p(x,height,-.139),.023)
    }
  }
  for(const i of [0,1]){
    rod(w.body.wood,tar,tops[i],tops[i+2],.034)
    rod(w.body.wood,tar,tops[i],p(1,6.73,-.074),.036)
  }
  const cloth=new MarketCloth()
  cloth.patch(18,6,2.773,{field:0xa74535,trim:0xefdcb8,braid:1},(u,v)=>({
    p:p(26.46+2.793*u,27.171-v*(.636-.434*u)-u*.337,-.284+.136*Math.sin(6*u)),
    grain:[u*2.793,v*.731],slack:u,hem:.718*(1-v)
  }))
  cloth.mesh(w.body.group)
}

export function railways(w:YardWork,haul:boolean){
  const way=new Docks(),b=way.pine
  const f=haul?cradle:vessel,p=f.pos
  const water=haul?53.192:59.144,shore=haul?47.05:51.69,edge=haul?6.131:5.826
  const bed=(x:number)=>haul?1.644-.03*x:1.324-.02*x
  const q:Slip={...stocks,f,water,edge,shore,bed,corvette:!haul,
    bow:haul?12.479:5.956,length:haul?25.678:29.183,half:4.074,rise:haul?3.443:5.216}
  hull(w,q,b)
  if(haul)windlass(w,f,0,.256)
  else masts(w,q)
  const section=lines(q)
  for(let i=0;i<30;i++){
    const x=1+(shore-1)*i/30
    b.box(oak,f,x,bed(x)*.5-.133,0,.342,bed(x)-.152,9.445)
    for(const s of sides){
      const n=s*2.034
      b.box(tar,f,x,bed(x)-.113,n,.462,.218,.441)
    }
  }
  for(const s of sides){
    for(const n of [s*2.033,s*4.184]){
      beam(b,tar,p(.261,bed(.261),n),p(water,bed(water),n),.294,.282)
      beam(b,oak,p(water,bed(water),n),p(water+8,-1.503,n),.361,.411)
    }
    const start=p(0,1.381,s*1.177)
    rod(w.body.iron,iron,start,p(q.bow,bed(q.bow)+.612,s*1.201),.068)
    for(let j=1;j<11;j++){
      const u=j/11,x=q.bow+u*q.length,y=bed(x)
      beam(b,oak,p(x,y,s*5.237),section(u,.624,s),.189,.23)
      b.box(tar,f,x,y+.027,s*5.11,.641,.293,.916)
      if(!haul)continue
      const wheel=p(x,y+.153,2.034*s)
      sphere(w.trim.iron,iron,f,x,y+.221,s*2.034,.254)
      rod(w.trim.iron,iron,wheel,p(x,y+.153,2.41*s),.159,9)
      b.box(spar,f,x,y+.373,0,.248,.232,8.811)
    }
    onDuty(f.point(haul?17:24,7.14*s),f.point(16,0),3,s===1?'tend':'watch')
  }
  groundContact(f.point(shore*.5,0),Math.atan2(f.dz,f.dx),shore,11.771)
  way.finish(w.body.group)
}
