import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {frame,random} from '../geometry'
import {straw} from '../gutter'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle,stand} from '../placement'
import {hay} from '../porte/hay'
import {stableHorse} from '../rider'
import {sentryBox} from '../sentry'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {shore} from './bank'
import {at,axis,gates,line,pt,route,signs} from './site'

const angle=Math.atan2(axis.dz,axis.dx),timber=0x694331,iron=0x40382e

function rail(w:YardWork,u:number,v:number,length:number){
  const n=Math.ceil(length/3.054)
  for(let i=0;i<=n;i++){
    const p=pt(u+i*length/n,v)
    w.body.wood.post(timber,p,-.021,1.441,.104,.094)
    w.trim.iron.post(iron,p,1.334,1.389,.106)
    groundContact(p,angle,.24,.218)
  }
  rod(w.body.wood,0x806344,axis.pos(u-.291,1.178,v),axis.pos(u+length+.291,1.178,v),.078,9)
  prop(rectangle(axis,u+length/2,v,length+.553,.181))
}

function hitch(w:YardWork,parent:Group,start:number,count:number,coat:number){
  const scatter=random(2961+coat),set=stand(axis)
  const v=line(start)-5.137
  rail(w,start-.97,v,2.369*count)
  for(let i=0;i<count;i++){
    const x=start+2.369*i,heading=Math.atan2(-axis.dx,-axis.dz)+.26*(scatter()-.5)
    stableHorse(parent,pt(x,v+1.897),.031,heading,(coat+i)%7)
    for(let j=0;j<6;j++)straw(w.trim.get('chips'),axis,x,v+1.819,2.437,scatter)
    if(i===0){
      const p=pt(x-1.144,v+1.213)
      onDuty(p,pt(x,v+1.573),3,'tend')
      set('pail',x-1.874,v+1.15,.71)
    }
  }
}

function yard(w:YardWork,parent:Group){
  const set=stand(axis)
  const hut=pt(414.928,17.963)
  sentryBox(w.body,hut,Math.atan2(axis.dx,axis.dz)+.301)
  onDuty(pt(415.474,16.844),pt(422,14),12,'sentry')
  onDuty(pt(413.987,9.266),pt(420,11),13,'sentry')
  onDuty(pt(405.996,14.438),pt(405.374,15.682),3,'watch')
  onDuty(pt(405.374,15.682),pt(405.996,14.438),13,'talk')
  hitch(w,parent,326.962,3,2)
  hitch(w,parent,365.661,3,5)
  hitch(w,parent,308.814,2,1)
  hitch(w,parent,389.081,3,3)
  const load=marketCart(pt(343.416,32.449),angle+.17,3,'bundles')
  hay(w,load,4495)
  onDuty(load.point(.42,1.431),load.point(.28,.11),1,'tend')
  set('tub',346.222,29.073)
  set('sack',345.191,29.121)
  set('sack',345.323,29.766,.317,.893)
  set('cask',296.992,20.941)
  set('washTub',298.534,21.643,.274)
  set('pail',297.73,21.727)
  onDuty(pt(298.832,22.633),pt(298.534,21.643),1,'stoop')
  onDuty(pt(297.713,23.054),pt(298.832,22.633),19,'watch')
  barrow(pt(286.633,10.03),angle-.182,'cargo')
  set('wheel',273.792,26.722,.273)
  set('roundwood',270.471,31.624,-.18,.827)
  set('table',266.798,29.385,.11)
  dress(axis)('ledger',266.777,.801,29.349,.571)
  onDuty(pt(266.939,30.281),pt(266.798,29.385),3,'tend')

  errands(route([365,20],[374,22],[388,30],[395,35],[399,26],[395,19],[380,17],[367,16]),[3,13,1],1.103)
  errands(route([299,18],[309,17],[329,19],[340,21],[336,26],[323,28],[312,26],[304,23]),[2,12,4,13],1.051)
  errands(route([22,-9],[43,-8],[147,-9],[165,-6],[146,-4],[77,-4],[15,-4],[8,-6]),[5,12,3,10,7,6,19])
  errands(route([159,-11],[246,-12],[348,-12],[402,-11],[411,-7],[397,-6],[324,-6],[177,-6],[164,-7]),
    [12,2,6,14,13,5,7,12,2,1,18])
}

function store(){
  const set=stand(axis)
  for(const [i,x] of gates.entries()){
    if(i===3)continue
    for(const s of signs){
      set(i===1?'case':'cask',x+s*4.771,9.169,.126,.87)
      set('case',x+s*3.761,9.047,.212)
    }
    const p=pt(x-2.773,10.131),q=pt(x-3.916,11.021)
    onDuty(p,q,i?3:12,'talk')
    onDuty(q,p,i?12:2,'watch')
  }
  set('chest',6.435,1.151)
  set('case',7.733,1.067)
  set('case',6.714,1.763,.185)
  onDuty(pt(14.448,5.336),pt(18.301,5.714),12,'watch')
  onDuty(pt(52.059,2.051),pt(46.798,1.947),3,'tend')
  onDuty(pt(199.022,1.952),pt(202.12,1.738),12,'tend')
  for(let i=0;i<5;i++){
    const x=17+i*77
    errands(route([x,3.54],[x+42,3.52],[x+62,3.519],[x+63,3.874],
      [x+58,4.088],[x+12,4.143],[x-3,4.046],[x-5,3.791]),[i%2?3:1,12],.898)
  }
}

// A long exercise circuit leaves clear ground between both lines of
// pennants. The spectators and waiting horses stand beyond the rail.
function drill(w:YardWork,parent:Group){
  const fabric=new Textiles()
  for(const [j,[u,v]] of [[199,68],[226,75],[259,71],[294,73],[319,70],[285,91],[293,91]].entries()){
    const p=pt(u,v),height=j<5?2.394:3.244,size=height*.497
    w.body.wood.post(0x986842,p,0,height+.071,.051,.035)
    w.body.iron.post(0xb49857,p,height,height+.113,.071,.036)
    prop(rectangle(axis,u,v,.107,.107))
    const {pos}=frame(p,.954,-.3)
    fabric.patch(j===1||j===3?0xf9dfac:0xa93224,18,6,[size,.63],(a,b)=>
      pos(a*size,height-(b*(1-a)+.687*a)*size*.478,
        size*.073*Math.sin(10.764*a+b)*a),0,3.6)
  }
  fabric.finish(w.body.group)
  rail(w,283,89.229,13.07)
  for(const s of signs){
    const u=288.781+2.013*s
    stableHorse(parent,pt(u,91.389),.027,Math.atan2(-axis.dx,-axis.dz)+s*.141,s===1?1:4)
    onDuty(pt(u+s*1.382,90.418),pt(u,90.163),12,'watch')
  }
  onDuty(pt(296.831,87.963),pt(295.44,86.438),13,'talk')
  onDuty(pt(295.44,86.438),pt(294.321,74.621),4,'watch')
  onDuty(pt(193.713,58.115),pt(212.25,79),12,'watch')
  onDuty(pt(195.781,57.315),pt(193.713,58.115),13,'talk')
  const s=pt(280.376,88.164)
  onDuty(s,pt(285,91),3,'draw')
}

function promenadeByWater(){
  // Follow the winding crest of the glacis with pairs who occasionally
  // pause at a bend. Their shoes follow the same height field as the player.
  const stations=[50,62,74,85,96,100.48,106.7,117.11,130,137.64,148,157.4,
    160.36,171,178.15,180.8,186,192,198.7,200.8,209,221,240,272,305,331,357,381,389]
  const line=(gap:number)=>stations.map(u=>pt(u,shore(u)-gap))
  promenade([...line(12.331),...line(14.523).reverse()],724,[
    {at:21,clothes:[3,17]},{at:106,clothes:[5,9],pause:[175,8]},{at:186,clothes:[13]},
    {at:238,clothes:[2,15]},{at:278,clothes:[7]},{at:348,clothes:[10,4]},
    {at:413,clothes:[3]},{at:477,clothes:[12,13]},{at:604,clothes:[18,6]},{at:680,clothes:[4]}])
  onDuty(pt(211.913,shore(211.913)-10.721),pt(142.118,198.271),5,'draw')
  onDuty(pt(215.177,shore(215.177)-10.723),pt(211.913,shore(211.913)-10.721),19,'watch')
  onDuty(pt(72.781,shore(72.781)-10.691),pt(71.768,shore(71.768)-9.832),10,'talk')
  onDuty(pt(71.768,shore(71.768)-9.832),pt(72.781,shore(72.781)-10.691),7,'watch')
  errands(route([27,15],[61,17],[113,19.991],[139,24],[147,35],[106,43],[85,42],[70,39.438],[49,29]),
    [2,13,8,7,19,3,6,14],1.108)
  errands(route([156,13],[205,11],[248,14],[244,28],[219,40],[188,35],[151,21]),[2,13,5,1,4,7],1.039)
}

export function duty(w:YardWork,parent:Group){
  yard(w,parent)
  store()
  drill(w,parent)
  promenadeByWater()
}
