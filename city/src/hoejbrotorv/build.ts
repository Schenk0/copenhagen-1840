import type {Group} from 'three'
import {finishDomestic} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {resident} from '../crowd'
import {marketCart} from '../farm'
import {frame,type Frame} from '../geometry'
import {Chapel} from '../latin/craft'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {hamper} from '../nytorv/baskets'
import type {Activity} from '../people'
import {rectangle,stand} from '../placement'
import {post} from '../waterwork'
import {prop} from '../world'
import {flowerCart,greensCart} from './barrow'
import {schade} from './schade'

// A pitch runs along the row of baskets. Positive depth faces the buyer.
function pitch(x:number,z:number,yaw:number){
  return frame([x,z],-Math.cos(yaw),Math.sin(yaw))
}

function shoppers(f:Frame){
  const put=dress(f)
  function person(u:number,n:number,id:number,action:Activity,to=0,depth=0){
    const p=f.point(u,n),q=f.point(to,depth)
    resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),id,action)
  }
  function seller(id:Seller,flowers=false){
    if(id===14||id===15||id===16){
      put('trestle',0,0,-.967,Math.PI,[.724,1,.781])
      prop(rectangle(f,0,-.823,.522,.719))
      person(0,-.967,id,flowers?'flowers':'sell')
    }else person(0,-.788,id,'tend',-.25,1)
  }
  return {person,seller}
}

type Seller=6|8|14|15|16|17|18
type Tray='asparagus'|'greens'|'pilekurv'|'potatoes'|'roekurv'|'daisies'|'roseTray'|'radishes'|'roots'
type Counter=[left:Tray,middle:Tray,right:Tray]

// Keep the baskets slightly out of line. Some are down on the stones,
// others on the narrow, waisted willow stands visible in the paintings.
function row(f:Frame,id:Seller,goods:Counter,high:0|1|2){
  const set=stand(f),put=dress(f)
  const {seller,person}=shoppers(f)
  seller(id,goods.includes('roseTray'))
  for(const [i,name] of goods.entries()){
    const s=i-1,u=s*.842,n=-.183*s*s+.081*s
    const a=.43*s+.19*Math.sin(f.x+i)
    const size=.984+.063*Math.cos(f.z+i)
    const scale=i===high?1.154:i===1?.92:0
    if(scale){
      set('stand',u,n,a,scale)
      put(name,u,scale*.482,n,a-.137,size)
    }else set(name,u,n,a,size)
  }
  return {set,person}
}

// Broad shallow willow flats on low trestles. Keep the reed and straw
// work close to the eye, with the mixed load readable from the street.
function flat(w:Chapel,cloth:MarketCloth,f:Frame,id:Seller){
  const put=dress(f),set=stand(f)
  const {seller,person}=shoppers(f)
  const h=.433
  for(const s of [-1,1])put('trestle',s*.474,0,0,Math.PI/2)
  w.body.wood.box(0x835234,f,0,h-.017,0,1.621,.042,.821)
  prop(rectangle(f,0,0,1.631,.833))
  cloth.throw(f,id===14?.24:-.321,h+.008,.131,.753,.313,id)
  hamper(w,f,h+.011,1.514,.747,.161,71*id)
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=(i-2)*.288,n=s*.161
      const turn=.92*i+.341*s
      put(i%2?'spidskaal':'cabbage',x,h+.067,n,turn,.933)
    }
  }
  for(const x of [-.436,.132,.428])put('spidskaal',x,h+.271,.023,7*x,.954)
  put('radisebundt',-.132,h+.298,-.071,.9)
  set('greens',1.294,-.113,.147,1.048)
  set('roekurv',-1.145,-.079,-.76,1.132)
  seller(id)
  return person
}

function atTheLamps(w:Chapel,cloth:MarketCloth){
  // The crossing in Holm's drawing. The open channel north of the lamps
  // carries the traffic between Vimmelskaftet and Østergade.
  post([51.21,-134.657],-.37)
  post([59.59,-134.924],-.37)
  barrow([53.17,-137.679],-.29,'food')
  {
    const {set,person}=row(pitch(52.857,-134.322,-.215),16,['roseTray','daisies','greens'],0)
    set('wicker',1.267,-.914,.1)
    set('pilekurv',-1.313,-.834,.92)
    person(-.713,.916,7,'browse',-.627)
    person(.362,1.269,10,'talk',0,-.914)
  }
  const customer=flat(w,cloth,pitch(55.976,-134.021,.096),8)
  customer(.336,1.079,18,'stoop',.279)
  customer(-.86,1.152,19,'watch',-.907)
  {
    const {person,set}=row(pitch(58.788,-135.874,1.46),14,['roots','asparagus','radishes'],0)
    set('sack',.934,-.884,.623)
    set('pail',-.761,-.884,.96)
    person(.002,1.171,11,'talk',0,-.89)
  }
  {
    const {set,person}=row(pitch(51.96,-129.012,1.664),17,['greens','potatoes','pilekurv'],2)
    set('sack',.574,-.716,.421,1.024)
    set('sack',1.079,-.641,.681,.918)
    person(-.597,1.062,6,'browse',-.8)
  }
}

function byTheCarts(w:Chapel,cloth:MarketCloth){
  marketCart([56.04,-114.887],-1.801,4,'greens')
  {
    const {person,set}=row(pitch(58.364,-115.234,1.462),15,['asparagus','pilekurv','roekurv'],0)
    set('stand',1.423,-.193,-.084)
    person(-.051,1.115,7,'talk',0,-.954)
  }
  {
    const {person,set}=row(pitch(63.419,-109.511,-1.827),8,['greens','roots','radishes'],2)
    set('sack',1.31,-.694,.187)
    person(.319,1.137,3,'stoop',.334)
  }
  marketCart([57.429,-95.613],-1.852,1,'bundles')
  {
    const {set,person}=row(pitch(59.584,-97.336,1.284),17,['roekurv','greens','potatoes'],0)
    set('wicker',-1.264,-.69,.011)
    person(.501,.942,9,'talk',-.062,-.787)
    person(-.589,1.253,11,'browse',-.396)
  }
  const customer=flat(w,cloth,pitch(60.188,-93.877,1.167),14)
  customer(-.178,1.071,10,'talk',.214,-.971)
  greensCart(cloth)
  {
    const {set,person}=row(pitch(69.342,-86.997,1.192),15,['roots','asparagus','pilekurv'],2)
    set('sack',.826,-.861,.18)
    person(-.572,1.064,17,'stoop',-.506)
  }
}

function byLilleKirkestraede(w:Chapel,cloth:MarketCloth){
  // A boy leaning in at one end while the grower is talking to a buyer.
  flowerCart(w.body,cloth,[71.893,-79.287],.039)
  {
    const {set,person}=row(pitch(71.89,-81.885,2.875),16,['daisies','roseTray','asparagus'],1)
    set('waterPail',.589,-.799,-.066)
    set('wicker',1.176,-.773,-.802,.862)
    person(-.496,1.212,9,'talk',0,-.954)
    person(.546,1.427,11,'browse',.019)
    person(1.48,.224,19,'stoop',.81,-.067)
  }
  {
    const {person,set}=row(pitch(75.573,-77.712,1.414),6,['radishes','greens','roekurv'],2)
    set('stand',.897,-.747,.246,.811)
    person(.297,1.109,7,'browse',.212)
  }
  {
    const {set,person}=row(pitch(74.237,-74.033,-1.944),15,['asparagus','roots','greens'],0)
    set('basket',.933,-.718,.829)
    set('pilekurv',-.967,-.863,.348)
    person(.149,1.31,18,'talk',0,-.92)
  }
  marketCart([83.517,-83.24],-1.733,2,'wicker')
  {
    const {set,person}=row(pitch(81.04,-88.948,-1.752),14,['greens','roekurv','asparagus'],1)
    set('wicker',1.587,-.158,.187)
    person(-.161,.92,11,'talk',0,-.94)
  }
  {
    const {person,set}=row(pitch(81.329,-93.266,-1.717),17,['potatoes','roots','pilekurv'],0)
    set('sack',.827,-.612,.532,1.162)
    person(-.359,.967,2,'browse',-.523)
    person(.562,1.156,10,'wait',.871)
  }
}

function nearTheWater(){
  {
    const {person,set}=row(pitch(62.284,-74.449,1.315),15,['roots','daisies','pilekurv'],0)
    set('sack',.831,-.722,-.351)
    person(-.398,1.058,18,'talk',0,-.938)
  }
  barrow([63.632,-68.647],1.214,'food')
  {
    const {person,set}=row(pitch(66.189,-67.427,1.109),8,['greens','roekurv','asparagus'],1)
    set('roots',1.667,.103,.341)
    person(.101,1.139,7,'browse')
  }
  {
    const {person,set}=row(pitch(85.643,-55.65,-1.969),16,['pilekurv','asparagus','potatoes'],2)
    set('waterPail',1.161,-.911,-.541)
    set('wicker',-.694,-.836,-.219,1.105)
    person(.88,1.002,11,'talk',0,-.955)
    person(-.179,1.348,17,'stoop',-.107)
  }
  {
    const {person,set}=row(pitch(87.101,-52.965,-2.116),18,['roseTray','daisies','roekurv'],2)
    set('stand',.926,-.681,-.872)
    person(.338,1.137,6,'talk',0,-.851)
  }
}

export function buildHoejbrotorv(parent:Group){
  schade(parent)
  const w=new Chapel(),cloth=new MarketCloth()
  atTheLamps(w,cloth)
  byTheCarts(w,cloth)
  byLilleKirkestraede(w,cloth)
  nearTheWater()
  cloth.mesh(w.body.group)
  finishDomestic(w.body)
  w.body.finish(parent,'Højbro Plads · Blomstervogn',[67,-99],124)
  w.trim.finish(parent,'Højbro Plads · Torvekurve',[58,-114],85)
  w.fine.finish(parent,'Højbro Plads · Vidjer',[58,-114],64)
}
