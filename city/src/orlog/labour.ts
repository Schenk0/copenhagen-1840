import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {Batch,along,type Frame,type P,random} from '../geometry'
import {grasses} from '../holmen/garden'
import {onDuty} from '../holmen/yard/exterior'
import {anchor} from '../holmen/yard/forge'
import {rectangle} from '../holmen/yard/plan'
import {shrubs} from '../latin/planting'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {stand} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import {spread} from '../wilders/earth'
import {tree} from '../wilders/timber'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {carriage} from './christian'
import {at,bank,brad,island,lofts,parade,park,platform,pump,quay,s,school} from './site'

type District=(name:string,point:P,near:number,build:(w:YardWork)=>void,far?:number)=>void
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)
const oak=0x735236,wood=0x845d39,tar=0x443329

function footprint(f:Frame,width:number,depth:number){
  prop(rectangle(f,-width/2,width/2,-depth/2,depth/2))
  groundContact(f.point(0,0),heading(f),width,depth)
}

function powder(w:YardWork,f:Frame){
  const put=dress(f)
  carriage(w,f)
  footprint(f,2.079,1.462)
  for(const s of sides)w.trim.wood.box(tar,f,.927,.125,.662*s,.279,.24,.247)
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)for(let l=0;l<3-j;l++){
    sphere(w.trim.iron,0x423e38,f,-1.871+i*.237+j*.118,.117+j*.177,-.264+l*.237+j*.118,.121,6)
  }
  put('hawser',-1.727,.009,.737,.334,.719)
}

function scene(f:Frame,id:number){
  const put=dress(f),set=stand(f)
  switch(id%4){
    case 0:
      set('case',0,0)
      put('board',0,.352,0,-.116)
      put('saw',.031,.396,.061,.118)
      set('cask',.833,.034)
      put('hawser',.833,.894,.032,.396,.911)
      set('pail',-1.296,.205,.317)
      break
    case 1:
      set('roundwood',0,0,.097)
      set('lumber',0,1.524,-.046)
      put('deals',0,1.053,1.524,.043,.733)
      set('bundle',2.24,1.185)
      break
    case 2:
      for(const d of sides){
        set('cask',d*.593,.21)
        set('cask',d*1.116,1.202)
      }
      put('hawser',-.593,.898,.211,.106,.826)
      set('case',0,1.288,.237)
      put('bundle',0,.352,1.289)
      break
    case 3:
      set('table',0,0)
      put('pitcher',-.391,.804,.025)
      put('board',.104,.809,0,.192)
      put('rye',.1,.852,.049,.119,.872)
      set('tub',1.117,.414)
      set('stool',-.876,.293,-.228)
      break
  }
  const d=id%4===1?2.894:id%4===2?2.196:1.101
  const p=f.point(.036,d)
  onDuty(p,f.point(.023,.055),id%4===3?4:3,id%4===0?'stoop':'talk')
  if(id%3!==0)onDuty(f.point(1.187,d+.238),p,id%2?5:3,'watch')
}

function cover(w:YardWork,f:Frame,colour:number){
  const cloth=new MarketCloth()
  const b=w.body.wood
  const width=7.445
  for(const s of sides){
    const x=width*.5*s
    for(const n of [-2.114,0,2.114])b.box(oak,f,x,n?1.203:1.651,n,.129,n?2.481:3.376,.138)
    beam(b,tar,f.pos(-x,2.417,s*2.114),f.pos(x,2.417,s*2.114),.116,.123)
    cloth.patch(26,12,width,{field:colour,trim:0x724337,braid:1},(u,v)=>{
      const x=(u-.5)*width
      const fold=.245*Math.sin(Math.PI*u)+.096*Math.sin(v*Math.PI)+.027*Math.sin(u*19.778)
      const y=3.337-.898*v-fold
      return {p:f.pos(x,y,s*2.24*v),grain:[u*width,v*2.24],slack:.494*v,hem:2.24*(1-v)}
    })
  }
  b.box(wood,f,0,3.257,0,width,.124,.129)
  cloth.mesh(w.body.group)
  scene(f,3)
}

// Cart tracks run between the open artillery grounds, the open-sided
// gunboat sheds and the mast ranges. The large fields are deliberate.
function parkland(w:YardWork){
  const lawn=new Batch()
  const rng=random(115)
  const border=shrubs(w.trim,park,330)
  const stems=grasses(w,park,rng)
  for(const [a,b,x,y] of [[5,34,75,222],[-35,-5,75,229],[-85,-41,101,227],
    [-112,74,259,380],[-205,-121,245,368],[-177,-109,177,226],[42,78,95,221]]){
    const q=rectangle(park,a,b,-x,-y)
    lawn.surface(0xe4ddbb,q,()=>.012)
    for(const s of sides)for(let t=x;t<y-5;t+=3.326){
      const u=s<0?a:b
      stems.tussock(u,-t,.819+rng()*.681)
      if(rng()<.106)border.plant(u,-t,.522+rng()*.93,1.848)
    }
  }
  lawn.mesh(w.body.group,grass,false)
  stems.finish()
  border.finish()
  for(const d of sides){
    for(let i=0;i<6;i++)powder(w,at(park,d*26.87,-19.649-i*5.285,d*Math.PI/2))
    for(const t of [84,136,188]){
      const f=at(park,19.743*d,-t,Math.PI*.5)
      const lumber=w.body.wood
      for(let j=0;j<2;j++)lumber.box(tar,f,11.132*j-5.784,.212,0,.47,.424,5.449)
      for(let j=0;j<6;j++){
        tree(lumber,j%2?oak:wood,f,-8.351-rng(),9.474+rng(),(j-2.5)*.795,.724,.401)
      }
      footprint(f,18.954,4.997)
    }
    const x=d*12.028
    onDuty(park.point(x,2.571),park.point(0,7.867),12,'sentry')
    scene(at(park,d*35.414,-62.12),d<0?2:0)
  }
  marketCart(parade(18.192,52.364),heading(park)-.151,1,'tubs')
  scene(at(park,17.152,-48.167),2)
  for(const x of [-11.11,-6.283])powder(w,at(park,x,-47.236,Math.PI*.476))
  marketCart(parade(-17.693,52.988),heading(park),2,'bundles')
  cover(w,at(park,24.162,-112.568),0xd6c6a9)
  cover(w,at(park,-53.81,-180.685),0xcaba94)
  for(const x of [-168.645,-149.351,-124.817,-102.819,-72.811,-51.842]){
    const f=at(park,x,-319.64,Math.PI*.5)
    for(let j=-1;j<2;j++){
      w.body.wood.box(oak,f,j*16,.213,0,.67,.412,7.16)
    }
    for(let i=0;i<9;i++)tree(w.body.wood,oak,f,-19-rng()*3,19+rng()*3,i*.77-3.08,.738,.386)
    footprint(f,42.01,6.927)
  }
  for(const [x,y,k] of [[42,368,3],[-106,205,1],[-219,295,2],[-38,242,5],[-138,369,8]]){
    scene(at(park,x,-y),k)
  }
  marketCart(parade(-7,213),heading(park)+1.85,4,'tubs')
  barrow(parade(-132,231),heading(park)+.29,'cargo')
  spread(w.body.group,'Kuglegaarden',park,-53,-81,54,42,[[0,-42,33,19],[0,-23,14,18]])
  errands([parade(9,53),parade(4,80),parade(.7,176),parade(-2,240),parade(-42,247),
    parade(-91,241),parade(-95,226),parade(-99,167),parade(-89,113),parade(-45,98),parade(-22,67),
    parade(-3,48),parade(-1,37),parade(2,37)],[4,3,7,3,5,4,8,2,13,3,4],1.164,[1,3,9])
  errands([parade(-9,33),parade(-25,7),parade(-15,3),parade(-3,6),parade(1,9),
    parade(14,4),parade(25,6),parade(17,14),parade(16,43),parade(8,51)],
    [13,4,3,8,3,5,12],1.109,[2,4])
}

function training(w:YardWork){
  spread(w.body.group,'Christiansholm',island,11,-93,54,43,[[69,-52,39,26],[88,-72,17,14]])
  const q=(x:number,v:number)=>at(island,x,-v)
  cover(w,q(43,27),0xb39c77)
  for(const x of [36,44,52,60]){
    powder(w,at(island,x,-49,-Math.PI/2))
  }
  for(const [x,v,k] of [[69,27,0],[90,25,1],[96,110,2],[102,152,8],[66,67,4],[119,53,6]])scene(q(x,v),k)
  barrow(quay(101,35),heading(island),'cloth')
  marketCart(quay(111.182,98.717),heading(island)-1.671,3,'bundles')
  scene(q(87,86.67),1)
  onDuty(quay(117,64),quay(109,76),12,'sentry')
  errands([quay(107,158),quay(105,107),quay(102,74),quay(116,65),quay(121,49),
    quay(110,22),quay(89,20),quay(60,25),quay(24,18),quay(14,28),quay(18,55),quay(59,63),
    quay(86,87),quay(91,119),quay(99,159)],[3,4,8,3,7,5,13,3,11,3,4,5],1.137,[0,3,7])
}

function lower(w:YardWork){
  const f=school.f
  for(let j=0;j<7;j++){
    const g=at(f,-8.342+j*8,6.278)
    anchor(w,g,0,0)
    footprint(g,2.184,2.041)
  }
  scene(at(f,1.318,1.444),1)
  scene(at(f,34.232,3.721),3)
  for(const [x,v,k] of [[712,595,4],[845,724,1],[1274,659,2],[1723,592,0],
    [789,1093,8],[832,1192,4],[1155,1118,1],[1146,752,8],[1626,955,4],[1542,1118,3],
    [1501,1204,2],[1782,948,5],[880,1038,4],[1301,922,3],[961,928,5]]){
    scene(along(s(x,v),s(x+6,v)),k)
  }
  cover(w,along(s(999,771),s(1008,771)),0xe7d5ac)
  cover(w,along(s(1366,1121),s(1377,1121)),0xd4c4a2)
  for(const [x,v] of [[923,990],[1240,1263],[1433,776],[1148,1023],[1586,806]]){
    const g=along(s(x,v),s(x+10,v))
    footprint(g,28.13,4.391)
    for(let j=0;j<5;j++)tree(w.body.wood,j%2?oak:wood,g,-13.21,14.57-j*.383,j*.822-1.643,.467,.417)
  }
  for(const [i,h] of lofts.entries()){
    const x=h.w*.5
    marketCart(h.f.point(x,2.398),heading(h.f),i+2,i?'bundles':'tubs')
    for(let j=0;j<5;j++){
      scene(at(h.f,8+j*25,1.326),i+j)
    }
  }
  const spring=along(pump,s(1604,956))
  w.body.stone.post(0x918272,pump,-.13,.77,1.274,1.276,12)
  w.body.stone.post(0xa19781,pump,.74,.925,1.367,1.367,12)
  w.body.get('water').post(0xffffff,pump,.923,.934,1.222,1.222,16)
  footprint(spring,2.67,2.67)
  const set=stand(spring)
  set('waterPail',1.593,.364)
  onDuty(spring.point(1.569,-.432),pump,3,'stoop')
  errands([s(733,591),s(807,591),s(1012,582),s(1264,580),s(1548,581),s(1772,589),
    s(1793,596),s(1794,677),s(1636,680),s(1385,688),s(1029,688),s(730,705),
    s(650,678),s(656,596)],[3,5,4,2,8,3,7,5,19,4,3,4,3,7,2,5,3,4,3,7,3],1.172,[0,5,10,16])
  errands([s(815,737),s(758,975),s(975,1225),s(1251,1255),s(1488,1155),s(1632,1036),s(1503,915),
    s(1167,847),s(975,827)],[3,3,4,3,8,5,2,7,5,3,3,5,4,8,3],1.213,[1,5,10])
  spread(w.body.group,'Smedie',bank,164,-126,41,49,[[205,-77,28,25],[217,-52,19,18]])
  spread(w.body.group,'Delehaver',bank,171,-304,65,41,[[237,-267,45,19],[219,-237,11,14]])
}

function northern(w:YardWork){
  spread(w.body.group,'Beddingerne',brad,-186,-86,72,37,[[-120,-49,48,18],[-71,-43,18,24],[-149,-42,29,25]])
  const b=brad.point
  onDuty(b(17,-9.41),b(4,-4.47),3,'talk')
  onDuty(b(15.862,-9.612),b(17,-9.41),5,'watch')
  onDuty(b(100.1,-8.53),b(87,-2),12,'sentry')
  onDuty(b(106.61,-8.21),b(109,-4),13,'sentry')
  for(const [x,v,k] of [[13,-15,2],[27,-5,8],[55,-13,6],[91,-7,4],[118,-17,1],[137,-84,1]]){
    scene(at(brad,x,v),k)
  }
  const guns=along([1620,-1361],[1679,-1390])
  for(let i=0;i<6;i++)powder(w,at(guns,i*9.471+4.397,-1.533,-Math.PI*.5))
  for(let i=0;i<4;i++)powder(w,at(platform,61.35,-15-10.06*i,.271))
  footprint(platform,.636,.636)
  for(const [x,z,i] of [[1631,-823,2],[1640,-869,0],[1717,-932,3],[1711,-984,1],[1667,-1008,6],
    [1736,-1115,2],[1698,-1027,5],[1753,-1146,4],[1756,-1176,8],[1682,-1275,2],[1708,-1341,6],
    [1671,-915,8],[1746,-824,1],[1780,-882,1],[1814,-860,0]]){
    scene(along([x,z],[x+10,z-.148]),i)
  }
  cover(w,at(brad,-98,-54),0xd8bc8f)
  marketCart([1692,-1007],heading(brad),0,'bundles')
  barrow([1722,-1157],heading(brad),'cargo')
  barrow(b(5,-6),heading(brad),'cloth')
  barrow([1638,-915],heading(brad),'empty')
  for(const [a,z] of [[1655,-966],[1698,-946],[1778,-951],[1678,-1191],[1704,-1362]]){
    const f=along([a,z],[a+20,z-1.041])
    for(const j of sides)anchor(w,f,j*2.396,0)
    footprint(f,7.494,2.157)
  }
  errands([b(16,-11),b(18,-4),b(46,-2),b(66,-2),b(109,-3),b(133,-15),b(131,-63),b(120,-42),
    b(92,-36),b(60,-37),b(14,-38),b(-1,-33),b(-1,-14)],[3,3,5,8,4,3,13,5,12,3,4,5],1.173,[1,5,9])
  errands([[1668,-961],[1675,-997],[1688,-1048],[1708,-1063],[1719,-1088],[1723,-1134],[1716,-1175],
    [1702,-1183],[1672,-1181],[1662,-1193],[1714,-1195],[1747,-1182],[1738,-1161],[1724,-1124],[1712,-1073],
    [1705,-1023],[1693,-969]],[3,4,3,4,7,5,8,3,5,2,3,4,7,3,5,3],1.115,[0,7,11,15])
  errands([[1610,-824],[1626,-862],[1649,-927],[1677,-942],[1730,-941],[1778,-954],[1779,-940],[1736,-919],
    [1701,-901],[1669,-877],[1640,-815],[1619,-810]],[3,4,2,3,5,7,5,4,8,3,11],1.079,[3,9])
}

export function bustle(district:District){
  district('Æblealléen',parade(0,176),284,parkland,486)
  district('Barkasser',quay(73,77),156,training,447)
  district('Ankere',s(1233,806),344,lower,619)
  district('Sixtus',brad.point(-74,-52),317,northern,694)
}
