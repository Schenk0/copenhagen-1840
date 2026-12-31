import type {Group} from 'three'
import {hens} from '../backyards/domesticMotion'
import {finishDomestic,leafy,occupy,rose} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {promenade} from '../company'
import {line,turn} from '../faelled/site'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rows} from '../nyboder/site'
import {woodenPump} from '../nytorv/waterpost'
import {stand} from '../placement'
import {drying} from '../raeve77/drying'
import {rinse} from '../raeve77/rinse'
import {beam} from '../timbers'
import {runoff} from '../traffic'
import type {YardWork} from '../wing'
import {basin,corner as street} from './site'

const {sin,cos,PI}=Math
const walnut=0x59402b,ash=0x956b44,oxide=0x864532

// Sloping sailcloth, held taut down the sides and over the crosspiece.
// The front is loose. Its doubled hem casts a ripple of shade on the fish.
function fish({body,trim}:YardWork,cloth:MarketCloth,f:Frame){
  const put=dress(f),set=stand(f),p=f.pos
  const spec={field:0xe9cf9f,trim:0x8c4231,braid:2}
  const width=3.128
  for(const s of sides){
    const x=s*1.418
    rod(body.wood,ash,p(x,-.02,-.489),p(x,2.525,-.543),.064,8)
    rod(body.wood,walnut,p(x,.418,-.469),p(x,2.224,.815),.042)
    rod(body.wood,ash,p(x,2.248,.941),p(x,2.637,-1.147),.035)
    for(let i=0;i<5;i++)
      trim.wood.post(0x926e44,f.point(x,-.54),2.431+.022*i,2.451+.022*i,.079,.075)
    body.wood.box(walnut,f,x,.078,-.219,.216,.153,1.45)
    occupy(f,x,-.219,.212,1.429)
    for(const n of sides)beam(body.wood,walnut,p(s*.92,.038,n*.379),p(s*.92,.864,-n*.222),.079,.077)
  }
  rod(body.wood,ash,p(-1.59,2.193,.836),p(1.59,2.193,.836),.046)
  rod(body.wood,walnut,p(-1.57,2.599,-1.096),p(1.57,2.599,-1.096),.045)
  const edge=(u:number)=>2.252+.014*sin(39*u)-.062*sin(PI*u)
  cloth.patch(40,13,width,spec,(u,v)=>{
    const sag=sin(PI*v)*sin(PI*u)
    const y=2.648*(1-v)+v*edge(u)-.148*sag+.021*sin(u*49.81)*sag
    return {p:p((u-.5)*width,y,1.982*v-1.11),grain:[u*width,v*2.013],
      slack:.23*sag,hem:.168+(1-v)*1.982}
  })
  cloth.patch(40,6,width,spec,(u,v)=>{
    const fold=sin(u*36.687+.61*v)+.326*sin(24*PI*u)
    const drop=v*(.174+.037*fold+.04*sin(PI*u))
    return {p:p((u-.5)*width,edge(u)-drop,.872+v*(.049*fold+.044)),
      grain:[u*width,2.013+drop],slack:.491*v,hem:.196*(1-v)}
  })
  body.wood.box(ash,f,0,.833,0,2.637,.086,.851)
  body.wood.box(oxide,f,0,.802,.439,2.646,.167,.041)
  occupy(f,0,0,2.634,.854)
  cloth.throw(f,-.485,.892,.179,1.176,.541,3)
  for(const [i,x] of [-.968,-.533,-.121].entries()){
    put('cod',x,.897,.162,.956+.22*i,1.075)
    put('plaice',x+.028,.899,-.138,.32)
  }
  put('herring',.277,.882,.159,-.419,1.141)
  put('balance',.924,.879,-.147,.29,.841)
  put('knife',.831,.892,.256,-.18)
  set('tub',-2.118,-.064,.27,1.378)
  put('eel',-2.089,.387,-.021,.739,1.223)
  set('wicker',-2.052,.604,.219)
  put('herring',-2.054,.253,.595,-.253)
  set('case',2.021,-.253,-.171)
  put('pilekurv',2.017,.354,-.246,-.336)
  set('waterPail',1.866,.366,.284)
  onDuty(f.point(-.132,-.791),f.point(-.015,.82),16,'sell')
  onDuty(f.point(.297,.969),f.point(-.338,-.21),7,'browse')
  runoff(line(f,[-1.972,.197],[-1.687,.913],[-1.132,1.55],[-1.329,2.4]))
}

function greens({trim}:YardWork,f:Frame){
  const put=dress(f),set=stand(f)
  marketCart(f.point(0,0),Math.atan2(f.dz,f.dx),1,'greens')
  set('case',-.875,-1.323,.172,1.18)
  set('case',.183,-1.357,-.163,1.17)
  put('roekurv',-.984,.416,-1.356,.221)
  put('pilekurv',.101,.414,-1.349,-.125)
  set('greens',-.397,-2.049,.387,.895)
  set('stand',-1.279,-1.981,.331)
  put('radisebundt',-1.291,.494,-1.993,.428)
  set('spidskaal',.519,-2.043,-.831)
  onDuty(f.point(.987,-1.567),f.point(-.286,-1.952),17,'talk')
  onDuty(f.point(-.651,-2.928),f.point(.65,-1.48),9,'choose')
  onDuty(f.point(3.008,1.14),f.point(3.488,.312),3,'tend')
  hens(trim,f,-1.232,1.756,4.7)
}

// Use the actual end walls. The later rows have either a shutter low
// down or a blank return, so keep the tall growth to the flanks.
export function households({body,trim}:YardWork,cloth:MarketCloth,ids:number[]){
  const r=random(1738)
  for(const seed of ids){
    const row=rows[seed]
    const end=seed>=35?seed%2===0:seed%2===1
    const f=turn(row.f,end?row.width:0,-row.deep/2,end?-PI/2:PI/2)
    if(seed===32||seed===34||seed===37){
      drying(body,cloth,{...row,f},0,seed)
      stand(f)('wicker',.803,.766,-.183,1.44)
      dress(f)('rugs',.827,.431,.783,.229,1.064,0,0,0xbec5b9)
      stand(f)('washTub',-.711,.748,.149)
      continue
    }
    const p=f.pos
    for(const s of sides){
      const x=s*2.523,height=1.727+1.104*r()
      for(const d of sides)rod(body.wood,walnut,p(x+d*.511,.183,.246),p(x+d*.511,height,.246),.033,5)
      for(let j=0;j<6;j++){
        const y=.341+(height-.51)*j/5
        trim.wood.box(ash,f,x,y,.264,1.158,.036,.047)
        const u=x+.544*sin(2.28*j+s)
        leafy(body,f,u,.279,y-.115,.992,.569+r()*.393)
        if(j>0)rose(trim,f,u+.056,.576,y+.262,.069+r()*.034,j%2?0xa13328:0xd9b7a3)
      }
      body.wood.box(0x736047,f,x,.15,.423,1.774,.289,.656)
      for(let j=0;j<6;j++)leafy(body,f,x+.263*j-.721,.492,.246,.521,.38+.551*r())
      occupy(f,x,.43,1.772,.652)
    }
    if(seed%3===0)continue
    body.wood.box(ash,f,0,.472,.413,2.458,.082,.427)
    for(const s of sides)body.wood.box(walnut,f,s*.983,.243,.421,.123,.446,.357)
    occupy(f,0,.418,2.453,.417)
    stand(f)('roseTray',1.106,1.126,.237)
    stand(f)('daisies',-1.291,1.033,.234,.913)
  }
  finishDomestic(body)
}

// Paved footing and a low runnel for the pump. Feet and buckets meet
// the same floor as the street. No kerb crosses the walking line.
function post({body}:YardWork,f:Frame){
  const r=random(362)
  woodenPump(f,0)
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
    const u=i*.344+(j%2)*.172,n=j*.319
    if(u*u+n*n*1.284>2.65+.54*r())continue
    body.stone.box(i%3?0x94897b:0xab9f8b,f,u,-.034,n,.336,.111+r()*.021,.312)
  }
  for(const s of sides){
    for(let i=0;i<8;i++){
      const n=.19+.037*sin(i*.88)
      body.stone.box(0x827264,f,-1.478-.418*i,-.034,n+s*.232,.397,.134,.161)
    }
  }
  runoff(line(f,[-1.663,.154],[-3.359,.202],[-4.776,.215],[-6.228,-.157]))
}

export function families(parent:Group,w:YardWork){
  const f=street,p=f.point,cloth=new MarketCloth()
  fish(w,cloth,turn(f,9.931,4.862,2.396))
  greens(w,turn(f,14.387,-6.695,2.517))
  households(w,cloth,[32,33,34])
  cloth.mesh(w.body.group)
  post(w,turn(f,28.117,2.966,-.462))
  const wash=rinse(parent,basin)
  const linen=turn(f,31.924,7.919,.551)
  barrow(linen.point(0,0),Math.atan2(linen.dz,linen.dx),'cloth')
  onDuty(linen.point(.011,-1.281),linen.point(.217,0),5,'browse')
  onDuty(linen.point(-.217,1.396),linen.point(.417,-1.28),19,'talk')
  const a=turn(f,44.218,-10.378,-.332)
  barrow(a.point(0,0),Math.atan2(a.dz,a.dx),'food')
  onDuty(a.point(.178,1.352),a.point(.074,0),10,'stoop')
  onDuty(a.point(-1.123,1.498),a.point(.178,1.351),3,'watch')
  hens(w.trim,f,23.142,6.279,2.4)
  onDuty(p(51.151,16.527),p(52.727,15.791),7,'tend')
  promenade(line(f,[-1.587,-1.643],[5.171,-1.434],[15.28,-1.356],[22.432,-2.364],
    [33.617,-3.221],[44.74,-5.612],[52.68,-8.224],[56.344,-8.889],[57.21,-7.42],
    [53.14,-5.346],[47.527,-2.226],[41.483,2.591],[38.247,7.631],[33.74,13.448],
    [29.047,13.87],[20.316,11.632],[15.97,7.27],[14.12,3.137],[10.124,1.218],
    [5.66,1.246],[.22,.814],[-2.462,.146]),111,[
      {at:14.48,clothes:[4]},{at:34.79,clothes:[7,11]},{at:61.44,clothes:[12]},
      {at:77.09,clothes:[8,5]},{at:94.83,clothes:[3]},{at:118.1,clothes:[19,6],pause:[116.94,3.9]}
    ])
  return wash
}
