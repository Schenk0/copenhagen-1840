import type {Plan} from '../courts'
import {Group} from 'three'
import {barrow} from '../carts'
import {postMill} from '../defence/post'
import {blades} from '../defence/sails'
import {deck} from '../defence/site'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {dist,random,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {local} from '../rosenborg/walks'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {aisle,angle,brass,green,iron,oak,pine,rails,tar} from './rural'
import {boilers,cottage,drying,mill,works} from './site'

function trays({body,trim}:YardWork,f:Frame,seed:number){
  const r=random(seed)
  const p=f.pos
  contact(f,0,0,4.538,1.479)
  prop(box(f,0,0,4.151,1.194))
  for(const s of sides){
    for(const x of [-1.94,0,1.94]){
      body.wood.box(tar,f,x,1.124,.546*s,.088,2.24,.088)
      trim.iron.box(iron,f,x,1.961,.545*s,.097,.14,.103)
    }
    beam(trim.wood,oak,p(1.932*s,.23,-.512),p(1.932*s,1.93,.487),.079,.088)
  }
  for(let j=0;j<5;j++){
    const y=.38+j*.419
    body.wood.box(oak,f,0,y,0,4.17,.063,1.181)
    for(const s of sides)trim.wood.box(pine,f,0,y+.031,.576*s,4.18,.076,.044)
    for(let i=0;i<8;i++){
      const count=Math.floor(2.84*r())
      if(!count)continue
      const x=-1.783+.511*i
      for(let k=0;k<count;k++){
        const c=[0xc78337,0x964a14,0xb35e16][Math.floor(r()*3)]
        trim.get('chips').box(c,f,x,y+.047+.041*k,.02*r(),.468,.034,1.04)
      }
    }
  }
}

function offices(w:YardWork,f:Frame,oven:boolean){
  const width=oven?16.323:21.146,depth=oven?6.137:7.143,bays=oven?7:9
  const p:Plan=[f.point(-width/2,depth/2),f.point(width/2,depth/2),f.point(width/2,-depth/2),f.point(-width/2,-depth/2)]
  const face:Exterior={family:oven?'straw':'render',colour:oven?0xc19761:0xe5c891,wood:green,sash:0xe0d4b8,
    rows:[[.687,2.424]],bays,door:oven?[2,5]:[4],shutter:oven?[]:[0,1,7,8]}
  const high=oven?3.684:3.296
  buildWing(w,{p},{front:face,back:{...face,door:[1]},end:{...face,bays:2,door:[]},otherEnd:{...face,bays:2,door:[]},
    roof:{high,rise:3.121,tile:oven?0x854433:0xa44c2d,dormers:oven?[]:[.511],stacks:oven?[.215,.704]:[.229,.751],hip:.174}},8052)
  if(oven){
    for(const x of [-4.117,3.825]){
      w.body.get('red').box(0xaa7456,f,x,6.947,0,.837,5.291,.917)
      w.body.stone.box(0x887569,f,x,9.547,0,1.027,.149,1.028)
      w.body.get('red').box(0x845d49,f,x,9.718,0,.87,.342,.935)
    }
  }else{
    legend(w.trim,f,0,2.847,depth/2+.116,3.777,.359,['L I M F A B R I K'],true)
    const n=depth/2
    for(let i=0;i<=bays;i++)w.body.wood.box(tar,f,(i/bays-.5)*width,1.646,n,.122,3.152,.129)
    for(const s of sides)dress(f)('lantern',s*1.335,1.923,n+.248,0,1.163)
  }
}

function vat({body,trim}:YardWork,f:Frame){
  const p=f.pos
  prop(box(f,0,0,1.857,1.846))
  contact(f,0,0,2.188,2.188)
  const wood=body.wood
  turnings(wood,oak,f,0,0,[[0,.781],[.887,.889],[1.197,.94],[1.213,.882],[.88,.831]],18)
  for(const y of [.107,.816,1.103]){
    const r=.791+.135*y
    turnings(trim.iron,iron,f,0,0,[[y,r],[y+.073,r+.011]],18)
  }
  wood.post(0x59311b,f.point(0,0),.829,.894,.828,.833,18)
  rod(trim.wood,pine,p(-.316,.798,-.367),p(.698,1.727,.757),.034)
  for(const s of sides)rod(wood,tar,p(.911*s,.82,-.174),p(.911*s,.821,.17),.077)
}

export function factory(w:YardWork){
  const f=works,place=stand(f),put=dress(f)
  aisle(w,drying,'dry')
  offices(w,cottage,false)
  offices(w,boilers,true)
  for(const s of sides){
    trays(w,at(f,6.942*s,-2.36),s+9)
    trays(w,at(f,6.891*s,2.446),s+16)
    place('cask',8.496*s,.254)
    place('tub',7.831*s,-.418)
    onDuty(f.point(5.43*s,-1.23),f.point(5.735*s,-2.28),s>0?4:1,'tend')
    place('case',3.76*s,2.879,.132*s)
    put('case',3.714*s,.361,2.889,.011)
  }
  put('table',-3.917,.057,.118,Math.PI/2,[1.912,1.074,1.112])
  prop(box(f,-3.917,.118,.716,2.221))
  for(let j=0;j<5;j++)w.trim.get('chips').box(j%2?0xa95017:0xd68131,
    f,-3.917,.948+.027*j,.417,.542,.026,.754)
  put('axe',-3.967,.927,-.56,1.64)
  onDuty(f.point(-3.039,.327),f.point(-3.961,.312),3,'tend')
  onDuty(f.point(-5.011,.471),f.point(-3.224,.416),5,'talk')
  onDuty(f.point(8.186,1.192),f.point(8.413,.134),4,'stoop')
  for(const x of [-6.244,-3.271,3.939,6.972])vat(w,at(f,x,-21.145))
  place('barrelBasket',-4.556,-20.879)
  place('cask',-4.831,-21.767)
  onDuty(f.point(4.689,-19.795),f.point(4.147,-21.167),3,'tend')
  onDuty(f.point(-5.579,-19.561),f.point(-6.224,-21.224),1,'talk')
  onDuty(f.point(-4.596,-19.614),f.point(-5.539,-19.517),4,'watch')
  tally(at(f,6.192,-12.739,-Math.PI/2))
  const cart=at(f,-8.332,-9.244,.226)
  marketCart(cart.point(0,0),angle(cart),0,'tubs')
  onDuty(cart.point(-.136,1.339),cart.point(-.291,.591),4,'tend')
  place('cask',-6.186,5.132)
  place('tub',-5.221,5.266)
  place('chest',-7.308,5.546,1.461)
  onDuty(f.point(-6.142,6.13),f.point(-5.854,5.419),1,'stoop')
  onDuty(f.point(4.414,5.482),f.point(3.886,6.174),2,'talk')
  onDuty(f.point(3.678,6.286),f.point(4.596,5.38),4,'watch')
  barrow(f.point(6.411,7.873),angle(f)-.284,'cargo')
}

// Store Mølle was a post mill before the 1844 fire. Reuse the city's
// trestle, timber body and rotor, lowering the rampart datum to the field.
export function storeMill(w:YardWork,parent:Group){
  const yard=new Group(),at:P=[mill.x,mill.z]
  yard.position.y=.024-deck
  parent.add(yard)
  const spec={name:'Store Mølle',post:true,at:local(at),period:19.643,start:1.961}
  postMill(w,spec,3)
  for(const q of [w.body,w.trim]){
    q.group.position.y=yard.position.y
    q.group.updateMatrix()
  }
  const rotor=blades(yard,spec,6)
  return (time:number,p:P)=>{
    yard.visible=dist(p,at)<421
    if(yard.visible)rotor(time)
  }
}

export function delivery(w:YardWork){
  const f=mill,place=stand(f),put=dress(f)
  const cart=at(f,-7.415,-4.376,-1.519)
  marketCart(cart.point(0,0),angle(cart),3,'bundles')
  rails(w,at(f,-10.511,-5.443,Math.PI/2),9.416,.961)
  const p=f.pos
  rod(w.body.wood,tar,p(3.079,0,-8.739),p(3.117,4.391,-8.722),.146)
  rod(w.body.wood,oak,p(3.081,3.883,-8.719),p(5.806,3.881,-8.689),.113)
  rod(w.body.wood,oak,p(3.081,2.416,-8.719),p(4.701,3.867,-8.689),.099)
  rod(w.trim.wood,brass,p(5.451,3.911,-8.689),p(5.462,2.181,-8.671),.026)
  prop(box(f,3.085,-8.721,.321,.321))
  put('sack',5.462,1.511,-8.671,.16,1.162)
  const rand=random(104)
  for(let i=0;i<7;i++)place('sack',2.241+.716*(i%3),-6.172-Math.floor(i/3)*.775,rand()*2.13,1.138)
  place('case',-5.089,-8.182,.231)
  place('cask',-5.92,-8.21)
  onDuty(f.point(5.871,-8.289),f.point(5.433,-8.749),4,'tend')
  onDuty(f.point(3.133,-5.317),f.point(2.844,-6.084),1,'stoop')
  onDuty(cart.point(.151,1.281),cart.point(-.262,.436),3,'tend')
  onDuty(f.point(6.914,1.047),f.point(7.824,1.374),2,'talk')
  onDuty(f.point(7.87,1.372),f.point(6.914,1.047),7,'watch')
}
