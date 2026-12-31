import {PlaneGeometry,type Group} from 'three'
import sedge from '../../assets/rosenborg/hedgerow0.webp'
import {promenade} from '../company'
import {bankLevel} from '../defence/bank'
import {errands} from '../errands'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import {along,Batch,type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides,Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {Lettering} from '../nyhavn/lettering'
import {rectangle,stand} from '../placement'
import {propertyLines} from '../properties'
import {foliage,Row} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import {lettering} from '../shop'
import {blade} from '../shopSigns'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {grainTraffic,millstone} from './millers'
import {frontage,road,verge} from './verge'

const oak=0x77543b,ash=0xb08a5a,iron=0x433d36
const p=road.point
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)
function house(lot:number){
  const [,[a,b]]=propertyLines.find(([key])=>key==='Nørre:'+lot)!
  return along(a,b)
}

// At 222 the directory puts a carter, a wheelwright and a smith on the
// same premises. One forewheel is off the axle and a jack takes its load.
function wheelwright({body,trim}:YardWork,signs:Lettering){
  const shop=house(222)
  const u=28.547
  signs.board('HJULMAGER',shop,u,3.966,3.834,.413,true)
  const sign=dress(shop)
  rod(trim.iron,iron,shop.pos(u+2.595,4.173,.03),shop.pos(u+2.595,4.173,1.311),.036)
  rod(trim.iron,iron,shop.pos(u+2.595,3.667,.037),shop.pos(u+2.595,4.173,.791),.022)
  sign('forewheel',u+2.595,3.591,.817,Math.PI*.5,.962,0,0,0xefaf6a)
  rod(trim.iron,iron,shop.pos(u+2.595,4.177,.817),shop.pos(u+2.595,4.023,.817),.023)
  const f=turn(road,-205.318,32.742,.142),put=dress(f)
  put('wain',0,.023,0)
  for(const s of sides)put('hindwheel',-.973,.657,s*.769,s<0?0:Math.PI)
  put('forewheel',.976,.54,.769,Math.PI)
  for(let i=0;i<3;i++)body.wood.box(i===2?ash:oak,f,.97,.094+i*.137,-.521,.694,.137,.222)
  body.iron.box(iron,f,.978,.467,-.524,.176,.094,.164)
  prop(rectangle(f,0,0,2.964,1.831))
  groundContact(f.point(0,0),heading(f),3.22,1.894)
  onDuty(f.point(.873,-1.562),f.point(.973,-.641),5,'stoop')
  // Spare wheels lean against the long rails of a timber horse.
  const rack=turn(f,3.594,.438,-.134),set=dress(rack)
  for(const s of sides){
    for(const k of sides)beam(body.wood,oak,rack.pos(s*1.72,.019,k*.477),rack.pos(s*1.72,1.419,-k*.063),.084,.109)
  }
  body.wood.box(ash,rack,0,1.237,0,3.994,.119,.113)
  for(let i=0;i<3;i++)set('hindwheel',1.291*(i-1),.651,-.391,.012,1,.246,0,i===1?0xe5b37f:0xffeac5)
  prop(rectangle(rack,0,-.021,3.897,1.069))
  const g=turn(f,7.539,-1.662,.517)
  const a=g.point(0,0)
  body.wood.post(oak,a,.016,.613,.306,.246,12)
  for(const h of [.113,.418])trim.iron.post(iron,a,h,h+.049,.308-h*.081,.301-h*.081,12)
  body.iron.box(iron,g,0,.628,0,.312,.082,.469)
  body.iron.box(iron,g,0,.719,0,.152,.151,.323)
  body.iron.box(0x887569,g,0,.814,0,.222,.082,.512)
  rod(body.iron,iron,g.pos(0,.777,.17),g.pos(0,.781,.424),.051)
  prop(rectangle(g,-.031,0,.463,.592))
  onDuty(g.point(.674,0),a,1,'forge')
  ring(trim.iron,iron,g,-1.456,.117,.142,.656,.033,Math.PI*.5+.061,28)
  ring(trim.iron,iron,g,-1.506,.093,.198,.581,.027,Math.PI*.5-.049,28)
  stand(g)('tub',1.72,.017,.412,1.191)
  onDuty(p(-210.764,31.516),p(-209.741,32.134),2,'talk')
  onDuty(p(-209.741,32.134),p(-210.764,31.516),4,'watch')
}

function mealDealer(w:YardWork,signs:Lettering){
  millstone(w)
  const f=house(46),at=f.point
  signs.board('MEEL OG GRYN',f,6.192,3.66,4.436,.461,true)
  const devices=new Batch()
  blade(w.trim.wood,devices,f,4.936,3.113,'wheat',0x773b2a)
  devices.mesh(w.trim.group,lettering,false)
  const put=dress(f)
  for(let i=0;i<6;i++)put('sack',5.786+.531*(i%3),.002,.392+.449*Math.floor(i/3),i*1.428,1.227+.103*Math.sin(i))
  prop(rectangle(f,6.326,.571,1.543,.926))
  put('case',7.593,.011,.59,.041)
  put('balance',7.578,.357,.59,.019)
  prop(rectangle(f,7.584,.588,.832,.42))
  onDuty(at(7.59,1.486),at(7.575,.581),3,'tend')
  onDuty(at(6.139,1.752),at(7.621,1.441),7,'talk')
  const wagon=turn(road,111.97,18.066,Math.PI+.158)
  marketCart(wagon.point(0,0),heading(wagon),4,'bundles')
  const load=stand(wagon)
  load('case',-2.494,.211,.155)
  load('sack',-2.981,-.583,.165,1.494)
  load('sack',-2.281,-.742,.194,1.392)
  onDuty(wagon.point(-1.921,1.128),wagon.point(-2.482,.201),5,'stoop')
  onDuty(wagon.point(3.393,1.146),wagon.point(4.115,.027),17,'watch')
}

function walking(){
  const route=(...points:P[])=>points.map(a=>p(...a))
  // Families coming off the walk pass the first team on the town side.
  promenade(route([-94.213,14.319],[-81.216,15.419],[-60.19,13.687],[-40.221,11.316],
    [-24.31,13.232],[-7.124,12.363],[4.312,10.816],[8.741,8.118],[4.334,5.755],
    [-27.662,6.986],[-49.617,9.247],[-75.23,9.683],[-95.347,11.051],[-97.21,12.633]),174,[
    {at:3.413,clothes:[2,10]},{at:32.161,clothes:[3]},{at:51.293,clothes:[9,17]},
    {at:76.026,clothes:[19]},{at:94.671,clothes:[7]},{at:121.874,clothes:[5,6]},
    {at:155.81,clothes:[8]},{at:196.147,clothes:[11,15]}
  ])
  const foot=(x:number,n:number):P=>[x,frontage(x)+n]
  errands(route(foot(-238,5.137),foot(-217,4.608),foot(-195,5.693),foot(-167,6.441),
    foot(-152,6.261),foot(-149,8.316),foot(-159,8.601),foot(-193,8.153),foot(-224,8.198),
    foot(-241,7.144),foot(-242,5.148)),[10,5,7,17,2,11,3,8],1.174,[1,6])
}

// Interrupted banks of nettles and sedges. The low ground in the swale
// catches tufts, with the tall scrub on the far shoulder of the ditch.
function growth(group:Group,lo:number,hi:number){
  const r=random(882+lo)
  const patches:P[]=[]
  for(let x=lo;x<hi;x+=3.14+r()*7.37){
    if((bankLevel(p(x,verge(x)+5))??0)<.141)continue
    for(let i=0;i<13;i++)patches.push([x+(r()-.5)*5.679,1.631+r()*4.334])
  }
  const geo=new PlaneGeometry(2.079,1.926).translate(0,.779,0)
  const stems=new Row(group,'Grøftekant',geo,foliage(sedge,.181,true),patches.length*2,false)
  for(const [x,k] of patches){
    const q=p(x,verge(x)+k)
    const y=bankLevel(q)
    if(y===undefined||y<.193||x> -36&&x<18||x>98&&x<125)continue
    const [u,n]=local(q)
    const a=6.283*r(),w=.417+r()*.728,h=(.19+.327*r())*(k<3?.69:1)
    const colour=r()<.713?0xa9b67f:0xc2b872
    stems.add(u,n,a,w,h,colour,.897+.312*r(),y-.042)
    stems.add(u,n,a+1.527,.924*w,1.149*h,colour,.791+.341*r(),y-.042)
  }
  stems.upload()
}

export function buildNorrevej(parent:Group){
  for(const [name,x,start,end,scene] of [
    ['Hjulmanden',-190,-245,-109,wheelwright],
    ['Vejen til Ny Mølle',-29,-109,53,grainTraffic],
    ['Meel og Gryn',123,53,202,mealDealer]
  ] as const){
    const w={body:new Work(),trim:new Work()}
    const signs=new Lettering(w)
    scene(w,signs)
    signs.finish()
    growth(w.body.group,start,end)
    const at=p(x,verge(x))
    w.body.finish(parent,name,at,284)
    w.trim.finish(parent,name+' · Værktøj',at,132)
  }
  walking()
}
