import {frame,type Frame} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {stand} from '../../placement'
import {beam,ring} from '../../timbers'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {iron} from '../stonework'
import {onDuty,pine,soot,tar} from './exterior'
import {crane} from './perimeter'

const hemp=0x8e744e

// A purchase to wind in the warp on the stocks or lift cargo on the quay.
export function windlass({body,trim}:YardWork,f:Frame,n:number,y=0){
  const p=f.pos,h=1.162+y
  const side=frame(f.point(0,n),f.dz,-f.dx)
  rod(body.wood,tar,p(-1.029,h,n),p(1.029,h,n),.188,12)
  rod(body.iron,iron,p(-1.616,h,n),p(1.594,h,n),.066,8)
  for(const s of sides){
    const u=s*.893
    body.wood.box(tar,f,u,y+.178,n-.192,.334,.222,.984)
    body.wood.box(soot,f,u,.792+y,n,.274,1.261,.333)
    beam(body.wood,pine,p(u,.203+y,n-.506),p(u,.993+y,n),.203,.187)
    trim.iron.box(iron,f,u,h+.103,n,.306,.117,.357)
    rod(body.wood,pine,p(s*.65,h,n),p(s*.717,h,n),.36,14)
    ring(trim.iron,iron,side,0,h,-s*.691,.357,.028,0,18)
    const spoke=(a:number,r:number)=>p(s*1.319,h+Math.cos(a)*r,n+Math.sin(a)*r)
    for(let i=0;i<8;i++){
      const a=i*Math.PI*.25
      rod(trim.wood,pine,spoke(a,.023),spoke(a,.777),.041,7)
      if(i%2===1)continue
      const grip=spoke(a,.717)
      rod(trim.wood,tar,grip,p(s*1.553,grip[1],n+Math.sin(a)*.717),.036,7)
    }
    ring(body.wood,tar,side,0,h,-s*1.319,.647,.063,0,16)
    ring(trim.iron,0x443d33,side,0,h,-s*1.319,.702,.022,0,16)
  }
  rod(body.wood,hemp,p(-.639,h,n),p(.643,h,n),.279,12)
  for(let i=0;i<19;i++)ring(trim.wood,hemp,side,0,h,i*.066-.605,.278,.029,0,12)
}

export function weighHouse(work:YardWork){
  const {body,trim}=work
  const f=crane,p=f.pos
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),4.561,2.079,.579)
  body.stone.box(0x756e60,f,0,.098,.096,4.353,.284,1.862)
  for(const v of [-.568,.748])body.wood.box(tar,f,0,.357,v,4.192,.243,.293)
  for(const u of [-1.937,0,1.937])body.wood.box(0x514339,f,u,.318,.074,.331,.337,1.863)
  body.wood.box(0x5c4532,f,0,4.847,-.11,.594,9.183,.566)
  for(const s of sides){
    const u=1.903*s
    for(const n of [-.568,.748])beam(body.wood,0x694e37,p(u,.383,n),p(s*.213,4.206,-.112),.301,.353)
    beam(body.wood,0x8b6940,p(s*.43,1.919,-.093),p(s*.176,6.879,-4.839),.237,.339)
    beam(body.wood,tar,p(s*.41,4.921,-.141),p(s*.199,6.753,-4.761),.189,.216)
    rod(body.iron,iron,p(s*.217,8.981,-.102),p(s*.166,6.735,-4.719),.031)
    rod(body.iron,iron,p(s*.261,8.942,-.069),p(u,.39,.758),.022)
    trim.iron.box(iron,f,u,.531,-.559,.316,.172,.364)
  }
  for(const y of [.611,1.828,2.133,3.913,4.341,4.816,8.78,9.281]){
    body.iron.box(iron,f,0,y,-.11,.669,.119,.639)
    for(const s of sides)trim.iron.post(0x766856,f.point(.202*s,-.418),y-.036,y+.033,.042)
  }
  body.wood.box(tar,f,0,9.436,-.11,.713,.188,.683)
  const tip=-4.716
  rod(body.iron,iron,p(-.367,6.738,tip),p(.366,6.738,tip),.101,10)
  const axis=frame(f.point(0,0),f.dz,-f.dx)
  ring(trim.wood,tar,axis,tip,6.738,0,.203,.069)
  windlass(work,f,.64)
  // Two falls around the lower block. The hand chain is secured on the quay.
  rod(body.wood,hemp,p(.41,1.161,.921),p(.406,8.921,.136),.028)
  rod(body.wood,hemp,p(.406,8.921,.136),p(.268,6.991,tip),.028)
  for(const s of sides)rod(body.wood,hemp,p(.26,6.907,tip+s*.121),p(.26,2.217,tip+s*.117),.024)
  body.wood.box(soot,f,.26,2.192,tip,.161,.347,.313)
  ring(body.iron,iron,axis,tip,1.897,-.26,.142,.037)
  const cargo=stand(f),at=dress(f)
  cargo('deals',5.273,.105,.047,1.076)
  cargo('cask',7.668,.231,.211)
  at('hawser',5.082,.823,.109,.232)
  cargo('case',-5.832,.213,.083)
  at('case',-5.664,.358,.196,-.078)
  cargo('cask',-4.684,.199,.88,1.16)
  onDuty(f.point(-2.648,.403),f.point(-1.032,.644),3,'watch')
  onDuty(f.point(4.093,1.786),f.point(3.12,1.103),4,'talk')
  onDuty(f.point(2.993,1.063),f.point(4.093,1.786),2,'watch')
}
