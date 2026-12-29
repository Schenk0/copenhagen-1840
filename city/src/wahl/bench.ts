import type {Group} from 'three'
import {frame,type Batch,type Frame} from '../geometry'
import {sides,Work} from '../mason'
import {rod} from '../moulding'
import {wahl} from '../shopfront'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {marbled} from './bindings'
import {buildPress} from './press'
import {left} from './room'

const {f,pt,floor}=wahl
const oak=0xa06a42,beech=0xd49d61,heart=0x87512d,elm=0xbc804b
const brown=0x673a23,iron=0x4d4641,linen=0xe6ca96,ivory=0xffe6b9
const x=3.58,n=-2.745,h=floor+.84

// Samples of the paper used on the sides of the books, folded over
// the rail. The return is short and the outside edge keeps its curl.
function samples(backs:Batch,u:number,id:number,length:number){
  const y=floor+1.329,w=id?.374:.406
  const at=(s:number,t:number)=>{
    const bend=Math.PI*Math.min(1,t/.12)
    const drop=Math.max(0,t-.12)/.88
    const edge=(.067+.028*s)*drop**5
    return left.pos(u+w*s*.5+drop*(id?-.027:.019),
      y+.023*Math.sin(bend)-length*drop+edge*.35+.011*s*drop,
      .119-.023*Math.cos(bend)+edge+.012*drop*Math.sin(6*drop+s))
  }
  for(let i=0;i<18;i++){
    const a=i/18,b=(i+1)/18
    marbled(backs,id,at(-1,b),at(-1,a),at(1,a),at(1,b),1-b,1-a)
  }
}

export function finishingRack({wood,iron:metal}:Work,backs:Batch){
  const y=floor+1.322,p=left.pos,gold=0xd9a652
  beam(wood,heart,p(.646,y,.028),p(3.736,y,.028),.071,.149,.007)
  rod(wood,elm,p(1.48,y+.007,.119),p(2.539,y+.007,.119),.019,10)
  for(const u of [1.507,2.52])wood.box(oak,left,u,y-.019,.095,.044,.086,.144)
  samples(backs,1.779,1,.571)
  samples(backs,2.247,0,.487)
  // Brass wheels, stamps and a broad pallet. Their heads rest across
  // pairs of pegs, leaving the wooden handles within easy reach.
  for(const [i,u] of [2.67,2.826,2.922,3.073,3.28,3.431,3.545].entries()){
    const z=.112,t=y-.361-.036*Math.sin(i*2.7),wheel=i===0||i===4
    const width=wheel?.036:.021
    for(const s of sides)rod(wood,elm,p(u+s*width,y-.024,.05),p(u+s*width,y-.024,.152),.008)
    turnings(wood,i%2?beech:oak,left,u,z,[
      [t,0],[t+.014,.021],[t+.053,.024],[t+.134,.016],[t+.163,.021],[t+.183,.015]
    ],9)
    metal.post(gold,left.point(u,z),t+.169,t+.198,.017,.016,9)
    metal.post(iron,left.point(u,z),t+.19,y-.017,.009,.009,8)
    if(wheel){
      ring(metal,gold,left,u,y+.016,z,.048,.009,0,14)
      for(const s of sides)rod(metal,gold,p(u-.034,y+.016+s*.034,z),p(u+.034,y+.016-s*.034,z),.006)
      sphere(metal,iron,left,u,y+.016,z,.014)
    }else{
      const w=i===3?.188:.059
      metal.box(gold,left,u,y-.001,z,w,.031,.028)
      metal.box(0xb17935,left,u,y+.019,z,w+.005,.008,.036)
    }
  }
}

function bench(b:Work){
  const {wood}=b,p=f.pos
  for(let i=0;i<4;i++){
    const z=n+(i-1.5)*.2175
    beam(wood,[0xb88554,elm,0xc58a57,0xc89261][i],p(2.84,h-.032,z),p(4.32,h-.032,z),.217,.064,.003)
  }
  for(const s of sides){
    const u=x+.611*s,z=n+.322*s
    for(const t of sides){
      const v=n+.322*t
      beam(wood,oak,p(u,floor,v),p(u,h-.055,v),.099,.109,.009,f)
      rod(wood,brown,p(u,h-.123,v),p(u,h-.123,v+t*.059),.011,8)
      wood.post(heart,pt(u,v),h-.004,h+.001,.009,.009,7)
    }
    beam(wood,heart,p(u,floor+.116,n-.322),p(u,floor+.116,n+.322),.073,.089)
    wood.box(oak,f,u,h-.143,n,.073,.163,.699)
    wood.box(heart,f,x,h-.143,z,1.238,.146,.069)
    wood.box(heart,f,x,floor+.11,z,1.236,.091,.069)
    wood.box(elm,f,x,floor+.17,n+.167*s,1.203,.053,.331)
    wood.box(oak,f,x+s*.265,h-.143,n+.37,.507,.123,.032)
    sphere(wood,brown,f,x+s*.265,h-.142,n+.399,.023)
  }
  // Spare boards below the bench, with rolls of calfskin on the right.
  for(let i=0;i<7;i++){
    wood.box(i%2?beech:elm,f,3.319+.018*Math.sin(i),floor+.211+i*.029,n,.475,.027,.421)
  }
  for(const [u,y,c] of [[3.736,.268,0x885236],[3.873,.261,0x5d3925],[3.817,.373,0x9f4b2f]]){
    const t=floor+y
    rod(wood,c,p(u,t,n-.31),p(u,t,n+.26),.068,14)
    for(const s of sides)rod(wood,linen,p(u,t,n+s*.142),p(u,t,n+s*.142+.018),.071,14)
    rod(wood,brown,p(u,t,n-.31),p(u,t,n-.194),.056,13)
  }
}

// The cords pass through a slot at the edge of the board and loop
// over a crossbar. Adjusting the two nuts below it sets their tension.
function sewingFrame(b:Work,g:Frame){
  const {wood}=b,p=g.pos
  const thread=b.get('chips')
  wood.box(beech,g,0,h+.023,.039,.672,.046,.387)
  wood.box(oak,g,0,h+.023,-.18,.665,.046,.033)
  for(const s of sides){
    const u=s*.269
    wood.post(heart,g.point(u,-.159),h+.012,h+.591,.018,.018,12)
    for(let i=0;i<9;i++)wood.post(elm,g.point(u,-.159),h+.481+i*.012,h+.487+i*.012,.021,.02,10)
    wood.post(heart,g.point(u,-.159),h+.396,h+.432,.042,.042,6)
    wood.box(elm,g,u,h+.413,-.159,.117,.022,.031)
  }
  wood.box(oak,g,0,h+.452,-.159,.657,.041,.045)
  for(let i=-2;i<=2;i++){
    const u=i*.069
    rod(thread,linen,p(u,h+.025,-.159),p(u,h+.435,-.159),.0025)
    for(const s of sides){
      rod(thread,linen,p(u,h+.398,-.159),p(u,h+.476,-.159+s*.026),.002)
    }
    rod(thread,linen,p(u,h+.476,-.185),p(u,h+.476,-.133),.002)
    sphere(thread,linen,g,u,h+.401,-.159,.006)
  }
  for(let i=0;i<12;i++)
    thread.box(i%3?ivory:0xe8cda2,g,.002*Math.cos(i),h+.049+i*.006,-.039,.377,.0058,.223)
  // The unsewn leaves lift off the stack towards their free edges.
  for(let i=0;i<9;i++){
    const leaf=(j:number,s:number)=>p(s*.188,h+.118+.011*Math.sin(j*.35)+.095*(j/9)**3,-.153+j*.023)
    thread.quad(ivory,leaf(i,-1),leaf(i+1,-1),leaf(i+1,1),leaf(i,1))
  }
}

function finishing(b:Work){
  const {wood}=b,goods=b.get('chips'),p=f.pos
  for(let i=0;i<4;i++){
    const c=[0x47605c,0x9c5030,0x684433,0x324852][i],y=h+.057*i
    const u=3.176+.019*Math.cos(2*i)
    goods.box(linen,f,u,y+.028,-2.899,.411,.043,.272)
    for(const s of sides)goods.box(c,f,u,y+.028+s*.024,-2.899,.424,.005,.284)
    beam(wood,c,p(u-.212,y+.028,-3.036),p(u+.212,y+.028,-3.036),.029,.056)
    for(let j=-2;j<=2;j++)goods.box(0xd0a361,f,u+j*.074,y+.028,-3.052,.005,.049,.004)
  }
  // Hammer, bone folder and paste brush.
  rod(wood,elm,p(3.018,h+.021,-2.426),p(3.312,h+.033,-2.583),.016,10)
  beam(b.iron,iron,p(3.275,h+.034,-2.646),p(3.341,h+.034,-2.526),.073,.063)
  rod(goods,ivory,p(3.143,h+.01,-2.621),p(2.956,h+.01,-2.556),.011,9)
  turnings(goods,0x955635,f,4.087,-3.02,[
    [h,.045],[h+.015,.067],[h+.108,.081],[h+.118,.087],[h+.124,.084],[h+.124,.074],[h+.045,.069]
  ],16)
  goods.post(0xd29753,pt(4.087,-3.02),h+.041,h+.058,.071,.071,16)
  rod(wood,heart,p(4.078,h+.075,-3.031),p(4.218,h+.322,-2.991),.011,9)
  rod(goods,linen,p(4.062,h+.052,-3.036),p(4.092,h+.102,-3.026),.019,9)
  for(const [u,z] of [[3.621,-3.044],[3.773,-3.082],[3.876,-3.003]]){
    wood.post(oak,pt(u,z),h,h+.101,.02,.02,10)
    for(const y of [0,.084])wood.post(elm,pt(u,z),h+y,h+y+.014,.049,.049,12)
    goods.post(u>3.81?0xc99d5d:linen,pt(u,z),h+.012,h+.085,.042,.04,14)
  }
}

export function buildBindery(parent:Group){
  const work=new Work()
  bench(work)
  sewingFrame(work,frame(pt(3.862,-2.644),f.dx,f.dz))
  finishing(work)
  const turn=buildPress(parent,work)
  work.finish(parent,'Bogbinderens Værksted',pt(2.92,-2.471),27)
  return turn
}
