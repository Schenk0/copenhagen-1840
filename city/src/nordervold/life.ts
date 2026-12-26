import {barrow} from '../carts'
import {promenade} from '../company'
import {along,random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {woodenPump} from '../nytorv/waterpost'
import {rectangle,stand} from '../placement'
import {front,outline,pt} from '../rosenborg/site'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {bay,ananas,type Plants} from './plants'
import {glass,sideRoad} from './site'

function potting(w:YardWork,plants:Plants,f:Frame,sample:boolean){
  const put=dress(f)
  for(const x of [-2.167,0,2.167]){
    for(const n of [-.358,.358])w.body.wood.box(0x5d452b,f,x,.434,n,.094,.838,.109)
    w.body.wood.box(0x8c6e47,f,x,.743,0,.104,.116,1.116)
  }
  for(let i=0;i<5;i++)w.body.wood.box(i%2?0x93724d:0x9a7756,f,0,.828,(i-2)*.199,5.173,.062,.191)
  prop(rectangle(f,0,0,5.173,.996))
  if(sample){
    for(let i=0;i<3;i++)ananas(w,f,1.944-.622*i,.858,-.039,.411,i,i>0)
    put('oranges',-.133,.861,-.186,.104)
    put('wicker',-2.055,.861,.08)
    put('plantpot',-.684,.863,-.214,.473)
    put('plantpot',-.715,.863,.106,.23,.858)
    put('knife',.322,.865,.228,.662)
    onDuty(f.point(.54,.863),f.point(.713,.134),4,'browse')
    onDuty(f.point(-.27,1.453),f.point(.626,.76),2,'talk')
  }else{
    for(const x of [-1.982,-.244,1.41])put(x===-.244?'daisies':'roseTray',x,.861,-.027,x-.82)
    for(const x of [-1.329,-.937,.432,.806,2.184])bay(w,plants,f,x,.862,.169*Math.cos(x),.314,Math.round((x+3)*11))
    onDuty(f.point(-.383,-.816),f.point(-.199,-.043),17,'browse')
    onDuty(f.point(.442,1.11),f.point(-.383,-.273),8,'watch')
  }
  stand(f)('waterPail',-2.47,1.165,.214)
}

function serviceYard(w:YardWork,plants:Plants){
  const r=random(1834)
  // The wash-house, the watering place and stacked winter fuel are
  // deliberately on the shaded side of the folded garden wall.
  const wash=front(-58.71,114.45,-83)
  const put=dress(wash)
  const high=(x:number)=>3.144-.341*Math.sin(x*.309)
  for(const x of [0,10.17]){
    w.body.wood.post(0x63442b,wash.point(x,0),-.023,3.376,.057,.046,6)
    prop(rectangle(wash,x,0,.129,.124))
  }
  for(let i=0;i<19;i++){
    const p=(j:number)=>wash.pos(.535*j,high(.535*j),0)
    rod(w.trim.wood,0x645131,p(i),p(i+1),.012,4)
  }
  for(let i=0;i<7;i++){
    const x=.867+1.411*i
    put(i%3?'sheet':'towel',x,high(x),0,0,[.833+r()*.122,1.276+r()*.897,1.283],0,
      -.094*Math.cos(.309*x),[0xe9ddd2,0xdfd7c3,0xe6e1d3,0xccc0a5][i%4])
  }
  stand(wash)('washTub',2.621,1.361,-.127)
  stand(wash)('pail',3.371,1.151)
  stand(wash)('nested',.517,-1.34,.216)
  onDuty(wash.point(2.07,1.813),wash.point(2.612,1.32),7,'stoop')
  woodenPump(front(-49.77,142.67,135),4)
  const wood=front(-48.531,181.93,13.61)
  for(const u of [-2.737,2.737]){
    w.body.wood.box(0x583f30,wood,u,.821,0,.171,1.679,.188)
    beam(w.body.wood,0x664a36,wood.pos(u,.161,-.756),wood.pos(u,1.426,0),.087,.077)
  }
  for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
    const x=i*1.782
    for(let k=0;k<8;k++){
      const n=(k-3.5)*.177
      const p=wood.pos
      const y=.126+.169*j*2
      rod(w.body.wood,k%3?0x785435:0x4f3424,p(x-.898,y,n),p(x+.921,y+.072*r(),n),.095,5)
      const u=x-.799+.224*k
      rod(w.body.wood,0x896344,p(u,y+.17,-.783),p(u,y+.18,.811),.117,6)
    }
  }
  prop(rectangle(wood,0,0,5.758,1.58))
  stand(wood)('ladder',4.412,1.071,.347,1.183)
  stand(wood)('chest',6.412,.021,.141,1.399)
  onDuty(wood.point(-2.282,-1.224),wood.point(-2.544,.22),3,'watch')
  // An espalier, seen across the channels between the glass frames.
  const esp=along(pt(...sideRoad(-28.659)),pt(...sideRoad(11.141)))
  for(let i=0;i<8;i++){
    const x=2.374+i*5.014
    w.body.wood.post(0x55452f,esp.point(x,-.744),.016,1.973,.063,.029)
    for(const s of [-1,1]){
      const arm=esp.pos(x+1.419*s,1.373,-.711)
      rod(w.body.wood,0x6a4c32,esp.pos(x,.511,-.723),arm,.043,5)
      rod(w.body.wood,0x614831,arm,esp.pos(x+1.823*s,2.294,-.761),.034,5)
      plants.plant(esp,x+s*1.37,1.139,-.763,.816,.872,true)
      plants.plant(esp,x+s*.695,.512,-.741,.92,.791)
    }
    plants.plant(esp,x,1.41,-.712,.924,.976)
    prop(rectangle(esp,x,-.744,.133,.119))
  }
  for(let j=0;j<4;j++)rod(w.trim.iron,0x4a4031,esp.pos(0,.866+j*.489,-.473),esp.pos(40,.866+j*.489,-.472),.019,4)
}

const round=[
  ...outline([-44.126,106.545],[-42.824,126.162],[-40.028,134.26],[-35.62,136.78]),
  glass.point(26.77,0),glass.point(21.86,0),glass.point(-20.81,0),glass.point(-26.81,0),
  ...outline([-9,193.66],[-4.87,195.154],[-1.59,193.75],[-4.39,184.684],[-12.729,161.764],[-22.569,136.412],
    [-25.16,117.08],[-26.22,108.31],[-30.126,105.97],[-41.563,105.158])
]
export function household(w:YardWork,plants:Plants){
  serviceYard(w,plants)
  tally(front(-61.76,102.419,7.284))
  potting(w,plants,front(-37.512,118.611,92),true)
  potting(w,plants,front(-17.841,118.797,21),false)
  for(let i=0;i<12;i++){
    const u=-37.58+i*2.445,n=103.19+u*.149
    const f=front(u,n,8.48),d=i%4?.842:1.027
    bay(w,plants,f,0,.017,0,d,i+50)
    prop(rectangle(f,0,0,d,d))
  }
  for(const [u,n] of [[-45.156,156.732],[-43.62,159.675],[-42.65,162.44],[-52.22,145.132]]){
    const f=front(u,n)
    bay(w,plants,f,0,.018,0,1.187,18)
    prop(rectangle(f,0,0,1.04,1.04))
  }
  // Summer stands of laurel and myrtle follow the south-facing glazing.
  for(let i=0;i<20;i++){
    if(i===6||i===15)continue
    const x=(i-9.5)*2.241,n=5.988+.272*Math.cos(2.07*i)
    const d=i%4?.825+.097*Math.sin(i):1.082
    bay(w,plants,glass,x,.018,n,d,146+i)
    prop(rectangle(glass,x,n,d,d))
  }
  stand(glass)('waterPail',12.353,6.226,.712)
  onDuty(glass.point(11.733,6.897),glass.point(12.258,6.145),3,'stoop')
  onDuty(glass.point(10.561,7.394),glass.point(11.733,6.897),7,'watch')
  barrow(pt(-51.766,111.469),1.103,'food')
  barrow(pt(53.661,197.444),.949,'empty')
  stand(glass)('case',24.463,-3.091,.119)
  stand(glass)('waterPail',24.025,-3.791)
  onDuty(glass.point(24.068,-2.576),glass.point(24.463,-3.211),5,'stoop')
  onDuty(glass.point(-9.24,1.108),glass.point(-9.154,1.84),3,'browse')
  onDuty(pt(10.576,142.31),pt(11.087,141.41),5,'watch')
  onDuty(pt(11.087,141.41),pt(13.811,144.116),24,'talk')
  promenade(round,141,[{at:4.7,clothes:[3],pause:[21,5.51]},{at:84,clothes:[5],pause:[118.8,4.311]}])
}
