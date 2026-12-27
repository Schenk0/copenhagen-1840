import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {floor,type Yard} from '../faelled/yard'
import {random} from '../geometry'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {common,rug,trunk} from './site'

const {sin,cos,PI}=Math

function meal({cloth,trim}:Yard){
  const put=dress(rug),base=(x:number,n:number)=>floor(rug,x,n)+.021
  cloth.patch(32,23,2.528,{field:0xf2e5bf,trim:0x9d3e2d,braid:2},(u,v)=>{
    const x=(u-.5)*2.528,n=(.5-v)*1.667
    const fold=sin(21*u-19*v)*sin(2.31+12*u+9*v)
    const hem=Math.min(v,1-v)*1.667
    const hemmed=Math.max(0,1-Math.min(hem,Math.min(u,1-u)*2.528)*3.478)
    const ripple=.007*cos(18*x+v)+.007*fold+.017*fold*fold*hemmed
    return {p:rug.pos(x+.026*fold,base(x,n)+ripple,n+.029*cos(19*u+2*v)),
      grain:[u*2.528,v*1.667],hem,slack:hemmed*.121}
  })
  put('board',-.322,base(-.322,-.291),-.291,-.231,1.231)
  put('rye',-.417,base(-.417,-.305)+.046,-.305,-.414,.862)
  put('cheese',-.133,base(-.133,-.248)+.047,-.248,.486,.667)
  put('knife',-.328,base(-.328,-.523),-.523,.211)
  put('pitcher',-.422,base(-.422,.144),.144,-1.361,1.223)
  put('apple',-.868,base(-.868,-.351),-.351,.666,.866)
  put('apple',-.772,base(-.772,-.394),-.394,-.41,.907)

  // A pair of bottles wrapped in linen. The napkin creases over the lip
  // of the hamper and hides a length of its bent willow handle.
  const x=-.854,n=.152,h=base(x,n)
  put('hamper',x,h,n,-.192,2.107)
  put('flagon',x-.067,h+.248,n+.081,.49,1.035)
  put('flagon',x+.054,h+.216,n+.057,.992,1.083)
  const bail=(a:number)=>rug.pos(x-.195*cos(a),h+.392+.233*sin(a),n+.023)
  for(let i=0;i<16;i++)rod(trim.wood,0xb78645,bail(i*PI/16),bail((i+1)*PI/16),.017,7)
  cloth.patch(14,11,.287,{field:0xfff2d9,trim:0x526581,braid:0},(u,v)=>{
    const d=.241*(u-.5),bend=Math.max(0,v-.464)
    const lift=.408+.027*sin(v*PI)+.013*sin(23*u+4*v)-bend*.428
    return {p:rug.pos(x+d,h+lift,n-.047-Math.min(v,.527)*.363+2*d*d-.061*bend),
      grain:[u*.287,v*.38],slack:.332*bend,hem:.38*(1-v)}
  })
}

function musket({body,trim}:Yard){
  const x=trunk[0]-common.x,n=common.z-trunk[1]
  const h=floor(common,x-.475,n-.634)
  const point=(t:number,d=0,b=0)=>common.pos(x-.475+.351*t+b,h+1.406*t,n-.634+.379*t+d)
  const brass=0xbb9454
  beam(body.wood,0x704128,point(.11),point(.986),.051,.059,.009)
  beam(body.wood,0x5d3525,point(.001,-.043),point(.217),.058,.114,.011)
  beam(trim.iron,brass,point(0,-.043),point(.015,-.043),.061,.124,.006)
  rod(body.iron,0x565656,point(.286,.039),point(1.039,.039),.019,8)
  for(const t of [.349,.695,.949])rod(trim.iron,brass,point(t,.012),point(t+.017,.012),.044,8)
  rod(trim.iron,0x3e3a34,point(.292,0,.026),point(.667,0,.026),.008)
  const guard=(a:number)=>point(.258+cos(a)*.046,-.024-.056*sin(a))
  for(let i=0;i<8;i++)rod(trim.iron,brass,guard(i*PI/8),guard((i+1)*PI/8),.007)
  const sling=(u:number)=>point(.327+.602*u,-.041-.093*sin(u*PI),.026)
  for(let i=0;i<10;i++)beam(trim.wood,0xc3ac83,sling(i/10),sling((i+1)/10),.026,.006,.003)
}

function meadowFlower({trim}:Yard,x:number,n:number,y:number,h:number,r:number,pale:boolean){
  const b=trim.get('chips')
  const a=17.37*x-5.93*n
  const point=(t:number,u=0,v=0)=>common.pos(x+u-.22*h*cos(a)*(1-t),y+t*h,n+v-.28*h*sin(a)*(1-t))
  b.quad(0x677433,point(0,-.005),point(0,.005),point(1,.003),point(1,-.003))
  b.quad(0x708343,point(0,0,-.005),point(0,0,.005),point(1,0,.003),point(1,0,-.003))
  b.tri(0x82923a,point(.45),point(.58,.051,.041),point(.73,.094,.035))
  b.tri(0x61772a,point(.32),point(.49,-.053,-.031),point(.598,-.086,-.073))
  const tip=(angle:number,length:number,lift:number)=>{
    const u=r*length*cos(angle),v=r*length*sin(angle)
    return common.pos(x+u,y+h+lift*r+.561*v+.313*u*sin(a),n+v)
  }
  const petals=pale?9:5,step=2*PI/petals
  for(let i=0;i<petals;i++){
    const t=a+i*step
    const inner=tip(t,.28,.044)
    const reach=.894+.115*sin(i+2*a)
    const curl=pale?.131+.053*cos(a+i):.492
    b.tri(0xe4a32b,tip(t,0,.292),inner,tip(t+step,.28,.044))
    b.quad(pale?0xffffe1:0xfbc326,inner,tip(t+.081*step,reach,curl),
      tip(t+.833*step,reach,curl+.1),tip(t+step,.28,.044))
  }
}

export function meadow(yard:Yard){
  meal(yard)
  musket(yard)
  const r=random(1836059)
  // Scattered pale flower heads. Leave the patch the dancers have
  // trampled almost bare, and the distance open pasture.
  for(const [x,n,w,count]of [
    [-16.327,-.037,4,19],[-11.474,-1.823,1.1,12],[-8.37,-2.085,1.924,16],
    [-7.123,2.392,2.49,22],[-4.134,4.822,4.134,21],[-2.534,-1.66,1.347,8],
    [1.672,5.017,4.943,28],[4.371,-.966,2.801,18],[6.506,-3.067,3.588,11],
    [6.956,5.174,7.166,24],[-8.47,-9.327,2.384,18],[-18.634,-17.283,2.594,16]
  ])for(let i=0;i<count;i++){
    const u=x+w*r(),v=n+.796*sin(u*1.611)+r()*.821
    const h=floor(common,u,v)
    if(i%3===0)leafy(yard.trim,common,u,v,h,.528+.43*r(),.205+.16*r(),0xcede84)
    meadowFlower(yard,u,v,h,.188+.266*r(),.026+.018*r(),i%4!==0)
  }
  finishDomestic(yard.trim)
}
