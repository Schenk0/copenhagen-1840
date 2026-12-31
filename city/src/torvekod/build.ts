import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {resident} from '../crowd'
import {marketCart} from '../farm'
import type {Frame} from '../geometry'
import {Chapel} from '../latin/craft'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {pitch} from '../nytorv/fair'
import {pt,route} from '../nytorv/site'
import {woodenPump} from '../nytorv/waterpost'
import type {Activity} from '../people'
import {stand} from '../placement'
import {boards,cuttingBoard,hooks} from './boards'
import {fly,parasol,wagonTilt} from './linen'
import {counterTop as h,weigher} from './scale'
import {carriers,flitches,salting,south,weighing} from './signals'

function customers(f:Frame){
  return (x:number,n:number,id:number,action:Activity,u:number,v:number)=>{
    const p=f.point(x,n),to=f.point(u,v)
    resident(p,Math.atan2(to[0]-p[0],to[1]-p[1]),id,action)
  }
}
function hitch(f:Frame,coat:number,load:Parameters<typeof marketCart>[3]){
  return marketCart([f.x,f.z],Math.atan2(f.dz,f.dx),coat,load)
}

function byTheScales(w:Chapel,cloth:MarketCloth){
  const f=weighing,put=dress(f),set=stand(f),at=customers(f)
  boards(w,f,4.185)
  fly(w,cloth,f)
  hooks(w,f)
  cloth.throw(f,-.454,h+.005,.136,2.486,.54,3)
  cuttingBoard(f,-1.23,.041)
  put('bowl',-1.744,h,-.093,-1.34,.916)
  put('board',.913,h,-.081,.206,1.043)
  put('bacon',.931,h+.042,-.067,.157,1.126)
  put('wicker',1.572,h,.062,-.392)
  put('bacon',1.548,h+.176,.049,.097,1.183)
  put('bacon',1.51,h+.272,.074,-.27,.917)
  set('cask',-2.552,-.44,-.049,1.035)
  put('pail',-2.589,.891,-.423,-.47,.833)
  set('washTub',2.621,-.15,.42,.887)
  set('sack',2.506,-.803,.349)
  at(.988,1.257,7,'browse',.11,-.463)
  at(1.758,1.664,19,'watch',.394,-.126)
  at(-1.416,-1.076,5,'tend',-2.913,-1.787)
  at(-2.868,-1.753,11,'talk',-1.416,-1.076)
  const cart=hitch(pitch(-41.673,41.457,2.708),2,'tubs')
  wagonTilt(w,cloth,cart)
  const groom=customers(cart)
  groom(2.851,-1.189,3,'watch',3.423,0)
  groom(-2.12,.295,8,'wait',-.74,.036)
}

function underTheShade(w:Chapel,cloth:MarketCloth){
  const f=flitches,put=dress(f),set=stand(f),at=customers(f)
  boards(w,f,3.126)
  parasol(w,cloth,f)
  cloth.throw(f,.749,h+.006,.135,1.149,.446,0)
  put('balance',-.933,h,-.089,.096,.932)
  put('board',-.201,h,.037,-.121)
  put('knife',-.238,h+.042,.041,.219,1.08)
  put('bacon',.25,h,.031,.408,.961)
  put('bacon',.394,h+.091,.038,-.049,.921)
  cuttingBoard(f,1.025,-.103)
  set('barrelBasket',1.97,-.113,.621)
  set('stand',-1.973,-.083,-.374)
  put('bowl',-1.982,.481,-.068,.083,1.206)
  at(-.374,-.85,1,'tend',.112,1.12)
  at(.152,1.11,9,'talk',-.374,-.85)
  at(-1.063,1.032,4,'browse',-.89,-.206)
  at(2.267,.793,10,'stoop',1.97,-.113)
  const cart=hitch(pitch(-27.421,16.403,-.028),4,'bundles')
  customers(cart)(1.861,1.172,2,'watch',2.898,.163)
  stand(cart)('case',-1.981,.037,-.12)
  dress(cart)('wicker',-2.022,.348,.079,.263)
}

function rail(w:Chapel,cloth:MarketCloth){
  const f=carriers,put=dress(f),set=stand(f),at=customers(f)
  boards(w,f,2.743)
  hooks(w,f,true)
  cloth.throw(f,-.666,h+.003,.135,1.019,.31,4)
  put('case',-.804,h,-.054,-.057)
  put('bacon',-.928,h+.242,-.045,.202,.97)
  put('bacon',-.727,h+.312,-.078,-.127,.912)
  cuttingBoard(f,.223,-.056)
  put('ewer',.973,h,-.067,.476,1.123)
  put('bowl',.864,h,.22,-.046,.956)
  set('pail',-1.68,-.462,.774)
  set('wicker',1.874,-.04,-.198)
  set('sack',1.74,-.591,.766,1.201)
  at(.104,-.819,3,'tend',-.591,1.042)
  at(-.553,.998,11,'talk',.104,-.819)
  at(-1.865,.876,6,'browse',-1.14,.043)
  at(1.016,1.558,17,'watch',.414,-.114)
  const cart=hitch(pitch(-53.763,10.403,.4),1,'wicker')
  customers(cart)(-1.959,-.212,5,'watch',-.19,-.026)
}

function delivery(){
  const f=salting,put=dress(f),set=stand(f),at=customers(f)
  barrow([f.x,f.z],Math.atan2(f.dz,f.dx),'empty')
  for(const s of [-1,1]){
    put('case',-.51,.717,s*.229,s*.026)
    put('bacon',-.692,.967,s*.221,-.22,.922)
    put('bacon',-.327,.988,s*.231,.14,1.092)
  }
  put('wicker',.328,.717,.243,.18,1.122)
  put('sack',.699,.717,-.178,-.132,1.122)
  put('bundle',.149,.718,-.212,.184)
  set('cask',-1.581,.076,.184)
  set('cask',-1.938,-.673,-.071,.914)
  set('stand',-2.563,-.256,.345,1.104)
  put('wicker',-1.573,.862,.031,.386,.929)
  at(-1.936,1.073,1,'tend',-.638,1.692)
  at(-.698,1.701,8,'talk',-1.936,1.073)
  at(-1.187,-1.324,2,'stoop',-.843,-.091)
  woodenPump(pitch(-12.516,46.122,1.254),2)
}

function byThePrison(w:Chapel,cloth:MarketCloth){
  const f=south,set=stand(f),put=dress(f),at=customers(f)
  boards(w,f,2.235)
  parasol(w,cloth,f,true)
  cloth.throw(f,-.128,h+.002,.136,1.774,.626,3)
  put('balance',.559,h,-.107,-.082,.894)
  put('bacon',-.249,h+.007,.091,.157,1.149)
  put('bacon',-.417,h+.106,.089,.51,.978)
  put('bowl',-.848,h,.128,-.038,.947)
  set('nested',-1.641,.011,.147,.903)
  set('wicker',1.593,-.191,1.132,1.277)
  at(.01,-.967,6,'tend',-.522,1.088)
  at(-.616,1.064,7,'talk',.01,-.967)
  at(.647,1.138,2,'browse',.56,-.113)
  const cart=hitch(pitch(-5.782,21.012,2.973),0,'tubs')
  customers(cart)(1.973,1.056,5,'watch',3.315,.17)
}

export function buildTorvekod(parent:Group){
  const w=new Chapel(),cloth=new MarketCloth(),centre=pt(-24,28)
  byTheScales(w,cloth)
  underTheShade(w,cloth)
  rail(w,cloth)
  delivery()
  byThePrison(w,cloth)
  const weigh=weigher(parent)
  promenade(route([-43.64,31.672],[-39.721,30.872],[-34.34,29.52],[-27.091,37.475],[-15,38.85],
    [-10.14,31.515],[-13.031,23.874],[-24.159,21.466],[-38.226,21.165],
    [-49.661,21.956],[-48.429,28.357]),74.23,[
    {at:13.12,clothes:[11],pause:[5.08,4.79]},
    {at:37.41,clothes:[4,8]},
    {at:72.74,clothes:[9],pause:[65.73,3.9]}
  ])
  cloth.mesh(w.body.group)
  w.body.finish(parent,'Nytorv · Torvedag',centre,204)
  w.trim.finish(parent,'Nytorv · Bøjler og beslag',centre,96)
  return weigh
}
