import * as T from 'three'
import {Batch,frame,type Frame,type P} from '../geometry'
import {shifted,sides,wall} from '../mason'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import {texture} from '../surfaces'
import type {YardWork} from '../wing'
import {deck} from './site'
import {platform,plank,gallery,storey} from './undermill'
import {dimensions,windward} from './wind'
import type {Mill} from './avenue'
import thatch from '../../assets/defence/thatch.webp'
import reed from '../../assets/defence/thatch-n.webp'

const covering=new T.MeshStandardMaterial({map:texture(thatch,true),normalMap:texture(reed),
  side:T.DoubleSide,roughness:.974,vertexColors:true,normalScale:new T.Vector2(.961,.961)})
const wood=0x59402a,tar=0x403229,slate=0x594938,bone=0xb9a577
const skirt=platform+2.227
const seat=deck+18.328
const {cos,sin,PI}=Math

function panel(f:Frame,i:number){
  const a=i*PI/4
  return frame([f.x,f.z],f.dx*cos(a)+f.dz*sin(a),f.dz*cos(a)-f.dx*sin(a))
}
function light({body,trim}:YardWork,f:Frame,y:number){
  const pine=body.wood
  pine.box(tar,f,0,y,.048,.908,1.116,.286)
  pine.box(0x282521,f,0,y,.206,.774,.922,.076)
  for(const s of sides){
    pine.box(bone,f,.389*s,y,.233,.072,1.001,.121)
    pine.box(0xa58f6e,f,0,y+s*.5,.249,.823,.096,.167)
  }
  trim.wood.box(wood,f,0,y,.264,.04,.961,.038)
  trim.wood.box(wood,f,0,y,.264,.726,.038,.038)
  pine.box(slate,f,0,y+.587,.118,1.023,.124,.456)
}

function skirtBoards(work:YardWork,f:Frame,door:boolean){
  const {body}=work
  const w=Math.tan(PI/8)*5.116
  wall(body.wood,tar,f,-w,w,platform-.11,skirt)
  for(let i=0;i<13;i++){
    const y=platform+.073+i*.168
    body.wood.box(i%2?0x664c39:0x5c4331,f,0,y,.028,w*2,.174,.059)
  }
  if(door)plank(work,shifted(f,0,.053),platform,1.138,2.033,0x77523d)
  else light(work,f,platform+1.168)
  body.wood.box(tar,f,0,skirt-.133,.101,w*2+.133,.19,.228)
  body.wood.box(0x86745f,f,0,skirt-.092,.221,w*2+.19,.055,.046)
}

// The reed mantle sweeps out over the boarded storey. Keep the
// thatcher’s courses vertical, with a separate cut edge at the foot.
function mantle(work:YardWork,f:Frame,reed:Batch,colour:number,id:number){
  const shape:P[]=[[skirt-.066,5.576],[skirt+.091,5.536],[skirt+.437,5.369],
    [skirt+1.194,5.158],[seat-.84,3.407],[seat-.176,3.371],[seat,3.388]]
  const section=(i:number,s:number)=>{
    const g=panel(f,i),slope=Math.tan(PI/8)
    return (h:number,r:number)=>g.pos(slope*r*s,h,r)
  }
  for(let i=0;i<8;i++){
    const g=panel(f,i)
    const l=section(i,-1),r=section(i,1)
    skirtBoards(work,shifted(g,0,5.116),i%4===0)
    work.body.wood.quad(tar,l(skirt-.104,4.963),l(skirt-.066,5.576),r(skirt-.066,5.576),r(skirt-.104,4.963))
    for(let j=1;j<shape.length;j++){
      const [y,a]=shape[j-1],[h,b]=shape[j]
      const v=(y-skirt)*.288,u=(h-skirt)*.288
      const x=a*.122,z=b*.122
      const c=j===1?0xb19c79:colour
      reed.tri(c,l(y,a),l(h,b),r(h,b),[-x,v],[-z,u],[z,u])
      reed.tri(c,l(y,a),r(h,b),r(y,a),[-x,v],[z,u],[x,v])
    }
    const y=(i+id)%2?skirt+2.831:seat-2.583
    if(i!==0&&i!==4){
      const size=5.158-(y-skirt-1.194)*1.751/(seat-.84-skirt-1.194)
      light(work,shifted(g,0,size-.017),y)
    }
    const e=3.393
    work.body.wood.box(0x46382b,g,0,seat-.121,e,2*e*Math.tan(PI/8)+.089,.247,.218)
  }
}

function hood({body,trim}:YardWork,f:Frame,reed:Batch,{hub,nose,tilt}:ReturnType<typeof dimensions>,id:number){
  const p=f.pos
  const rise=id%3===0?1.12:id%3===1?.975:1.04
  const form:P[]=[[seat-.217,3.89],[seat-.056,3.903],[seat+.327,3.718],[seat+.823,3.482],
    [seat+1.244,3.181],[seat+1.73,2.717],[seat+2.056,2.22],[seat+2.473,1.48],
    [seat+2.882,.704],[seat+3.083,.165]]
  const capPoint=(a:number,y:number,r:number)=>{
    const h=Math.max(0,y-seat)
    return p(r*sin(a),y+(rise-1)*h+.029*sin(7*a+id)*Math.min(r,1),r*cos(a)*1.054+.123-h*.147)
  }
  for(let i=0;i<32;i++){
    const a=PI*i/16,b=PI*(i+1)/16
    for(let k=1;k<form.length;k++){
      const [y,r]=form[k-1],[h,z]=form[k]
      const l=capPoint(a,y,r),m=capPoint(a,h,z),n=capPoint(b,h,z),q=capPoint(b,y,r)
      const u=i*.194,v=(i+1)*.194
      const d=(y-seat)*.461,e=(h-seat)*.461
      const shade=k===1?0xb99562:k===2?0xa38a66:k===form.length-1?0x74664d:
        [0xcbb392,0xad9776,0xc0ad8e,0xb5a179][id%4]
      reed.tri(shade,l,m,n,[u,d],[u,e],[v,e])
      reed.tri(shade,l,n,q,[u,d],[v,e],[v,d])
    }
    beam(body.wood,tar,capPoint(a,seat-.223,3.817),capPoint(b,seat-.223,3.817),.183,.214,0)
    body.wood.quad(0x352720,capPoint(a,seat-.215,3.891),capPoint(b,seat-.215,3.891),
      capPoint(b,seat-.28,3.036),capPoint(a,seat-.28,3.036))
  }
  const crown=seat+3.083*rise
  body.iron.post(0x574636,f.point(0,-.331),crown-.136,crown+.179,.392,.237,12)
  body.wood.post(0x896a45,f.point(0,-.331),crown+.16,crown+.531,.147,.088,8)
  body.iron.post(0xad8548,f.point(0,-.331),crown+.451,crown+.66,.136,.075,8)
  // Facing under the snout and a small arched cap over the shaft.
  const h=seat-.29
  body.wood.box(tar,f,0,(h+hub)*.5,3.456,1.873,hub-h,1.35)
  for(let i=0;i<18;i++){
    const a=PI*i/18,b=PI*(i+1)/18
    const end=(t:number,d:number)=>p(.969*cos(t),hub+.883*sin(t),d)
    body.wood.tri(wood,p(0,hub,4.136),end(a,4.136),end(b,4.136))
    body.wood.quad(i%2?wood:tar,end(a,4.137),end(a,2.414),end(b,2.414),end(b,4.137))
    rod(trim.wood,0x997756,end(a,4.144),end(b,4.144),.064)
  }
  rod(body.iron,0x312c29,p(0,hub-(nose-3.552)*Math.tan(tilt),3.552),p(0,hub,nose),.475,12)
  for(const s of sides){
    beam(body.wood,wood,p(s*.797,h+.09,4.053),p(s*.795,hub+.054,4.053),.223,.281)
    beam(body.wood,tar,p(s*2.15,h,3.15),p(s*.838,hub-.134,3.89),.204,.155)
  }
  beam(body.wood,tar,p(-1.16,h,4.093),p(1.16,h,4.093),.254,.26)
  // Two spreaders, the tail and the braces used to turn the cap.
  for(const [n,reach] of [[-2.994,4.711],[1.45,7.045]]){
    body.wood.box(0x654b35,f,0,seat-.159,n,reach*2,.292,.283)
    for(const s of sides){
      const u=reach*s
      beam(body.wood,wood,p(u,seat+.248,n),p(.18*s,platform+1.592,-7.521),.211,.244)
      beam(trim.iron,0x403933,p(u-.14,seat+.16,n),p(u+.14,seat+.16,n),.336,.068)
    }
  }
  beam(body.wood,tar,p(0,seat+.413,-3.491),p(0,platform+.212,-7.929),.43,.414)
  const crank=shifted(f,0,-8.311)
  ring(body.wood,0x77583e,crank,0,platform+1.27,0,1.09,.071,.194,27)
  for(let j=0;j<4;j++){
    const a=j*PI/4
    const at=(s:number)=>crank.pos(s*1.164*cos(a),platform+1.27+s*1.141*sin(a),.219*s*sin(a))
    rod(body.wood,wood,at(-1),at(1),.064)
  }
  rod(body.iron,0x46372b,crank.pos(0,platform+1.27,-.223),crank.pos(0,platform+1.27,1.09),.136,10)

  // The hand brake projects through the back of the cap. Its line
  // hangs clear of the braces, within reach of the gallery.
  // Keep the opposite side free for Rosenborg's grain hoist and porter.
  const x=id===1?1.263:-1.263
  const slot=seat+1.16
  body.wood.box(tar,f,x,slot,-3.302,.557,.881,.958)
  body.wood.box(0x251e19,f,x,slot,-3.787,.319,.641,.046)
  beam(body.wood,0x8e6e47,p(x,slot,-3.69),p(x,slot+.371,-7.428),.167,.191)
  beam(body.iron,0x524032,p(x,slot+.34,-7.074),p(x,slot+.354,-7.219),.189,.216)
  const end=p(x-.071,platform+1.74,-7.384)
  rod(body.wood,0x866444,p(x,slot+.34,-7.15),end,.031,5)
  rod(body.wood,wood,end,p(x-.073,platform+1.313,-7.392),.062,6)
  for(const s of sides){
    const hitch=p(s*.453,platform+1.101,-7.665)
    const low=p(s*1.448,platform+.53,-7.73)
    rod(body.iron,0x4a3929,p(0,platform+1.27,-7.584),hitch,.039,4)
    rod(body.iron,0x56432f,hitch,low,.039,4)
    rod(body.iron,0x56432f,low,p(s*3.277,platform+.21,-7.903),.039,4)
  }
}

export function smock(work:YardWork,mill:Mill,id:number,base=storey){
  const f=windward(mill.at)
  const skin=new Batch()
  base(work,f,id)
  gallery(work,f,base!==storey)
  mantle(work,f,skin,[0xd2c7af,0xe6d6ba,0xbfb5a4,0,0xf2e5d1,0,0xc0ad96,0x8c867c,0,0xdfd7bd][id],id)
  hood(work,f,skin,dimensions(mill),id)
  skin.mesh(work.body.group,covering)
}
