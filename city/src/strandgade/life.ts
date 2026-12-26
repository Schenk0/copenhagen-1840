import {barrow} from '../carts'
import {errands} from '../errands'
import {gun} from '../exercise/camp'
import {marketCart} from '../farm'
import {path,pt,rect} from '../frelsers/site'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {anchor} from '../holmen/yard/forge'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {bench} from '../nikolaj/station'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {trestles} from '../wilders/timber'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {biscuit,hoarding,sacks,spot,sunning} from './site'
import {barrels,heading} from './wharf'

const rope=0x9a784e,oak=0x6d5036,iron=0x413830

function chat(f:Frame,a:number,b:number){
  const first=f.point(-.612,0),second=f.point(.628,.136)
  onDuty(first,second,a,'talk')
  onDuty(second,first,b,'watch')
}

function cart(f:Frame,coat:number,cargo:'bundles'|'tubs'|'wicker'|'greens'){
  marketCart(f.point(0,0),heading(f),coat,cargo)
  onDuty(f.point(2.893,.911),f.point(3.233,0),coat%2?3:4,'tend')
}

function stock(f:Frame,kind:'sack'|'case'|'cask',width:number,deep=2){
  const rnd=random(Math.abs(Math.round(f.x*324))),put=dress(f)
  const [dx,dn,h]=kind==='cask'?[.854,.867,.871]:kind==='case'?[.924,.482,.35]:[.493,.461,.609]
  const l=width*dx,d=deep*dn
  for(let i=0;i<width;i++)for(let j=0;j<deep;j++){
    const u=dx*(i-(width-1)*.5),n=dn*(j-(deep-1)*.5)
    const k=kind==='case'?1.049:.979+rnd()*.067
    const a=kind==='case'?.067:.263
    put(kind,u,.001,n,(rnd()-.5)*a,k)
    if(kind==='cask'&&j===0&&i!==1)continue
    if(kind==='sack'&&j>0&&rnd()<.567){
      const offset=rnd()*.082-.041
      put('sack',u+offset,k*h*.831+.153,n+.166,.339*rnd()-.144,.921,1.617,offset,
        i%3?0xe1caaa:0xd9d3bb)
    }
    if(kind!=='sack'&&rnd()<.751){
      put(kind,u,k*h,n,(rnd()-.5)*a*.862,k*.976)
      if(kind==='case'&&j&&i%3===0)put('case',u,k*h*1.976,n,-.017,k)
    }
  }
  prop(rect(f,-l*.496,l*.496,-d*.487,d*.487))
  groundContact(f.point(0,0),heading(f),l,d,.778)
}

function sentry(w:YardWork,f:Frame){
  const p=f.point(0,0),q=f.point(.114,1.202)
  sentryBox(w.body,p,Math.atan2(q[0]-p[0],q[1]-p[1]))
  onDuty(q,f.point(.097,3.126),12,'sentry')
}

// Work up the wash on the lines between yards rather than along the
// street itself. The fabric moves independently on the pegs.
function drying(w:YardWork,f:Frame,length:number){
  const p=f.pos,put=dress(f)
  for(const x of [0,length]){
    rod(w.body.wood,oak,p(x,.027,0),p(x,3.674,0),.068,7)
    prop(rect(f,x-.08,x+.08,-.08,.08))
  }
  const sag=(u:number)=>3.467-.53*Math.sin(Math.PI*u/length)
  for(let i=0;i<30;i++){
    const u=length*i/30,v=length*(i+1)/30
    rod(w.trim.wood,rope,p(u,sag(u),0),p(v,sag(v),0),.017,5)
  }
  const count=Math.floor(length/1.552)
  for(let i=0;i<count;i++){
    const x=(i+.5)*length/count,a=sag(x+.5)-sag(x-.5)
    put(i%3===0?'towel':'sheet',x,sag(x),0,0,[.977,1.238+.275*(i%3),1.116],0,a,
      [0xeddfbd,0xf8e8d1,0xc0ccd6,0xfffcf6,0xbda387,0xeee4d0][i%6])
    for(const s of sides)w.trim.wood.box(0x876542,f,x+s*.411,sag(x+s*.411),0,.063,.151,.078)
  }
}

function seat(w:YardWork,f:Frame){
  bench(w.trim,f,0,0,.013,2.673,0x495346)
  prop(rect(f,-1.333,1.333,-.357,.337))
  groundContact(f.point(0,0),heading(f),2.847,.747)
}

function stockAnchor(w:YardWork,f:Frame){
  anchor(w,f,0,0)
  prop(rect(f,-1.341,1.341,-.837,1.141))
  groundContact(f.point(0,.177),heading(f),2.753,1.838,.786)
  const b=w.trim.iron
  for(let i=0;i<16;i++){
    const u=(i-7.5)*.177
    ring(b,iron,f,u,.139,1.279+.098*Math.sin(i*.429),.129,.032,i%2?1.491:.168,9)
  }
}

function musketStand(w:YardWork,f:Frame){
  const {body,trim}=w,p=f.pos
  for(const s of sides){
    body.wood.box(oak,f,1.817*s,.842,0,.159,1.682,.188)
    body.wood.box(oak,f,1.817*s,.101,0,.181,.207,.957)
    beam(trim.wood,oak,p(1.817*s,.197,.366),p(1.817*s,.865,.045),.092,.096)
  }
  for(const h of [.216,1.25])body.wood.box(oak,f,0,h,0,3.917,.141,.174)
  for(let i=0;i<12;i++){
    if(i===3||i===8)continue
    const x=(i-5.5)*.274
    beam(trim.wood,0x563526,p(x,.016,.372),p(x,.644,.207),.065,.118)
    beam(trim.wood,oak,p(x,.625,.228),p(x,1.45,.117),.055,.065)
    rod(trim.iron,iron,p(x,.406,.281),p(x,1.628,.154),.032,7)
    trim.iron.box(0xaf8243,f,x,.453,.313,.104,.129,.054)
  }
  prop(rect(f,-1.958,1.95,-.23,.472))
  groundContact(f.point(0,.135),heading(f),3.929,.658)
}

export function artilleryLife(w:YardWork){
  sentry(w,spot(51.317,283.826,.02))
  sentry(w,spot(59.236,283.916,.02))
  chat(spot(43.527,283.943,.746),13,10)
  seat(w,spot(66.987,284.216,.026))
  for(const [x,n]of [[61.431,257.279],[65.746,257.362]]){
    const f=spot(x,n,-1.457)
    gun(w,f,0)
    prop(rect(f,-2.478,1.385,-1.046,1.039))
  }
  onDuty(pt(63.379,257.608),pt(61.763,256.981),13,'tend')
  chat(spot(59.726,253.877,.147),12,2)
  musketStand(w,spot(64.811,245.51,.021))
  stand(spot(60.022,260.316))('pail',0,0)
  stand(spot(62.763,264.418))('wheel',0,0,.279)
  stock(spot(66.068,264.474),'case',3)
  seat(w,spot(37.179,247.432,.027))
  drying(w,spot(32.164,250.996,.014),8.112)
  stand(spot(37.356,249.917))('washTub',0,0)
  chat(spot(37.483,248.922,.212),6,9)
  onDuty(pt(42.104,264.131),pt(42.733,262.97),13,'wait')
  errands(path([53.681,248.997],[56.185,247.187],[61.037,247.982],[67.555,249.197],
    [67.371,254.416],[67.226,260.833],[65.294,262.728],[58.234,263.811],[54.862,265.164],[53.376,259.464]),
    [12,13,12,5,13],1.107)
}

export function barrackLife(w:YardWork){
  sentry(w,spot(9.237,192.446,3.167))
  sentry(w,spot(16.043,192.631,3.165))
  cart(spot(26.386,214.113,-.019),4,'bundles')
  musketStand(w,spot(2.306,191.911,3.154))
  musketStand(w,spot(6.67,192.05,3.171))
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
    const x=1.317+i*1.624,n=187.212-1.742*j
    onDuty(pt(x,n),pt(x,181),i===0?13:12,'sentry')
  }
  onDuty(pt(4.128,182.063),pt(4.698,186.5),13,'talk')
  drying(w,spot(16.337,165.794,.054),12.413)
  drying(w,spot(17.263,168.903,.031),8.413)
  stand(spot(26.763,169.184))('washTub',0,0)
  stand(spot(27.714,169.029))('pail',0,0)
  onDuty(pt(26.948,170.127),pt(26.757,169.144),6,'stoop')
  onDuty(pt(23.684,169.937),pt(23,168.97),8,'talk')
  chat(spot(6.867,166.517,.161),13,18)
  stock(spot(-1.981,164.858,.037),'case',5)
  seat(w,spot(29.791,191.487,3.177))
  seat(w,spot(-2.154,181.411,1.571))
  cart(spot(50.71,168.184,.198),2,'tubs')
  tally(spot(66.329,167.134,.447))
  barrels(w,spot(74.96,166.711,.17),7,2)
  stock(spot(66.623,197.123,-.033),'case',7,2)
  stock(spot(49.764,196.418,-.138),'cask',4,3)
  barrow(pt(46.369,183.797),heading(spot(46,184,.732)),'cargo')
  chat(spot(45.481,185.486),3,5)
  onDuty(pt(67.184,195.784),pt(67.413,197.322),4,'watch')
  stand(spot(65.037,194.211))('lumber',0,0,.106)
  barrels(w,spot(16.114,149.11,.031),6,2)
  stock(spot(26.871,138.485),'case',3,2)
  tally(spot(60.237,149.357,3.04))
  stock(spot(68.127,149.773,.032),'cask',4,2)
  cart(spot(75.611,144.73,-.091),0,'bundles')
  stock(spot(56.009,138.196,.053),'sack',7,3)
  onDuty(pt(55.718,139.325),pt(55.931,138.619),3,'stoop')
  chat(spot(45.663,148.661),4,7)
  onDuty(pt(-2.469,137.636),pt(-2.416,135.311),3,'watch')
  stand(spot(-3.618,137.632))('hawser',0,0)
  errands(path([15.372,190.288],[13.213,181.217],[6.523,176.412],[.343,174.442],[.236,170.644],
    [9.293,168.783],[13.061,170.529],[18.512,173.195],[29.113,173.687],[36.816,172.592],
    [39.873,178.644],[34.551,182.211],[26.418,182.641],[21.378,189.764]),[13,10,12,3,13,14,12],1.213)
  errands(path([51.71,177.236],[55.49,172.213],[66.734,172.317],[74.137,177.489],[75.464,189.338],
    [70.846,192.713],[62.78,189.618],[57.252,187.223]),[2,3,4,11],1.024,[2])
}

export function merchantsLife(w:YardWork){
  chat(spot(120.244,285.897,-.377),5,7)
  stock(spot(126.643,285.186,.027),'case',4)
  barrow(pt(96.39,284.663),heading(spot(96,286,.074)),'cloth')
  stockAnchor(w,spot(119.812,265.581,1.08))
  stock(spot(114.839,268.948,.047),'case',5)
  stand(spot(114.664,265.637))('wheel',0,0,.92)
  cart(spot(103.493,265.178,-1.571),1,'bundles')
  tally(spot(105.748,239.541,-1.339))
  seat(w,spot(119.191,260.537,1.486))
  barrels(w,spot(116.911,244.329,1.69),5,2)
  stand(spot(105.422,244.761))('deals',0,0,1.684)
  onDuty(pt(117.549,263.924),pt(119.397,264.981),4,'tend')
  chat(spot(106.342,268.431,.439),2,8)
  onDuty(pt(114.863,242.877),pt(116.911,244.329),3,'stoop')
  onDuty(pt(134.747,256.187),pt(138.321,259.574),4,'wait')
  stand(spot(127.988,178.814))('hawser',0,0,1.406,.793)
  errands(path([108.146,264.841],[109.071,256.912],[109.514,248.723],[108.894,242.216],
    [111.439,236.928],[113.544,239.983],[113.321,249.652],[113.757,258.43],[113.754,262.567],[110.638,267.734]),
    [4,10,5,3],.981)
}

export function forgeLife(w:YardWork){
  stockAnchor(w,spot(104.123,211.601,.031))
  stock(spot(116.742,211.637,-.013),'case',4)
  stock(spot(121.227,220.541,.073),'cask',4,1)
  cart(spot(96.744,220.585,-.009),2,'tubs')
  chat(spot(106.986,211.821),1,5)
  onDuty(pt(116.237,214.548),pt(117.819,212.514),3,'watch')
  stockAnchor(w,spot(117.095,194.957,1.297))
  stockAnchor(w,spot(108.277,166.394,-1.566))
  stand(spot(105.145,170.635))('pail',0,0)
  stand(spot(106.419,172.949))('tub',0,0)
  stand(spot(108.366,187.339))('lumber',0,0,.131)
  stand(spot(102.912,162.216))('case',0,0,1.213)
  onDuty(pt(106.119,165.644),pt(108.276,166.317),3,'stoop')
  onDuty(pt(105.327,183.758),pt(103,183),1,'watch')
  onDuty(pt(116.88,192.833),pt(117,194.715),2,'talk')
  stand(spot(109.164,179.953))('wheel',0,0,.132)
  stock(spot(104.772,186.091),'sack',1,1)
  stock(spot(105.036,150.816,-.112),'case',5)
  onDuty(pt(108.136,151.692),pt(106.619,151.635),4,'watch')
  errands(path([110.612,162.593],[110.49,168.888],[109.67,174.126],[110.872,181.336],
    [112.427,190.464],[113.621,195.628],[114.429,197.21],[114.933,189.754],[114.836,182.723],
    [113.815,175.935],[112.311,169.248],[112.483,162.642]),[1,3,4,5],1.091)
}

function woodcut(w:YardWork,f:Frame,length:number,bark:boolean){
  trestles(w.body.wood,f,length,bark)
  const put=dress(f)
  put(bark?'axe':'saw',length*.673,bark?1.311:1.216,.025,.201,1.173)
  const rng=random(Math.abs(364*f.x))
  for(let i=0;i<32;i++){
    const u=rng()*length,n=(rng()-.5)*2.87
    const width=.043+rng()*.078
    const angle=rng()*6.28,dx=width*Math.sin(angle),dz=width*Math.cos(angle)
    const p=f.pos
    w.trim.wood.tri(i%2?0xa4764c:0xc19661,p(u,.018,n),p(u+dx,.033,n+dz),p(u+.39*dz,.022,n-.38*dx))
  }
  onDuty(f.point(length*.393,.949),f.point(length*.447,0),3,'tend')
  onDuty(f.point(length*.661,-.946),f.point(length*.617,0),bark?1:4,'watch')
}

function porter(f:Frame,cargo:'cloth'|'food'|'cargo'|'empty'){
  barrow(f.point(0,0),heading(f),cargo)
  onDuty(f.point(-.532,1.236),f.point(-.239,0),cargo==='food'?8:4,'tend')
}

function boatman(f:Frame){
  const put=stand(f)
  put('pail',-1.071,-.208,.103)
  put('tub',1.112,-.184,.143,1.142)
  onDuty(f.point(0,0),f.point(.229,1.673),4,'net')
}

export function quayLife(w:YardWork){
  // West of the sawyers the edge of the yard is narrow. Leave a path
  // between the porters and the standing stock.
  stock(spot(151.336,142.174,.062),'case',4)
  onDuty(pt(153.741,142.96),pt(151.666,142.057),4,'watch')
  stand(spot(164.176,142.024,.104))('hawser',0,0)
  barrels(w,spot(185.391,152.755,.097),7,1)
  porter(spot(199.791,152.426,.078),'cargo')
  woodcut(w,spot(208.049,159.961,.063),11.183,true)
  stand(spot(233.469,163.827,.174))('roundwood',0,0,0,1.347)
  stand(spot(239.026,160.808,.083))('lumber',0,0,0,1.212)
  stock(spot(242.364,151.608,.142),'case',3)
  onDuty(pt(246.247,149.676),pt(244.445,146.148),4,'wait')
  // Refinished timber and the scale clerk under the cloth.
  woodcut(w,at(hoarding,-7.236,-.529),7.968,false)
  tally(at(hoarding,4.267,.038))
  stand(hoarding)('ladder',7.428,1.439,-.203)
  stand(hoarding)('case',6.841,-1.637,.159)
  stand(hoarding)('pail',-6.264,-1.641,.121)
  stand(hoarding)('lumber',-5.327,1.508)
  stand(spot(274.115,162.814))('wheel',0,0,-.256)
  cart(spot(279.427,162.981,.042),3,'bundles')
  chat(spot(281.945,160.41,.194),5,4)
  stand(spot(288.448,154.338,.193))('deals',0,0,0,1.226)
  // In the long shadow below the timber stacks. The trestle faces the
  // water so the sawn end of the deal is visible from the street.
  cart(spot(292.162,165.887,-.031),0,'tubs')
  stock(spot(296.329,163.17,.08),'case',3)
  woodcut(w,spot(303.142,162.774,.032),10.174,true)
  stand(spot(306.011,165.133))('lumber',0,0,.088)
  stand(spot(316.816,164.194,.197))('roundwood',0,0)
  chat(spot(318.428,162.431,.981),3,5)
  onDuty(pt(309.884,154.579),pt(309.149,152.698),4,'wait')
  stand(spot(312.674,154.915,.007))('hawser',0,0)
  stand(spot(316.114,155.202))('tub',0,0)
  onDuty(pt(333.411,157.446),pt(331.477,155.972),3,'tend')
  stock(spot(336.713,157.76,.091),'case',4)
  barrels(w,spot(337.881,165.92,.133),6,1)
  porter(spot(349.965,165.47,.118),'cargo')
  stand(spot(357.738,159.738))('hawser',0,0)
  chat(spot(376.771,167.944,-.031),11,3)
  stock(spot(389.189,163.346,.031),'cask',5,1)
  woodcut(w,spot(410.233,172.069,.164),8.43,false)
  stock(spot(428.732,166.225,.083),'sack',5,2)
  cart(spot(446.352,175.363,.062),3,'tubs')
  barrels(w,spot(468.339,169.128,.103),5,2)
  porter(spot(490.122,179.019,.083),'cloth')
  chat(spot(505.614,173.163,.113),4,2)
  stock(spot(520.33,172.281,.087),'case',6)
  boatman(spot(536.268,172.336,3.221))
  stand(spot(554.627,181.956))('deals',0,0,-.031)
  errands(path([156.881,146.164],[179.416,148.483],[198.441,149.746],[215.942,151.368],[235.114,153.721],
    [249.182,155.735],[263.734,157.218],[278.664,158.779],[292.758,159.971],[302.442,159.665],[306.263,158.79],
    [306.331,156.842],[299.461,155.554],[287.921,156.481],[273.231,155.076],[252.341,152.545],[241.274,149.831],
    [221.479,148.427],[193.892,146.282],[163.541,143.461]),[3,5,4,11,3,7,4,3,1,10,3,4],1.107,[0,4,7,10])
  errands(path([308.461,160.691],[315.328,159.544],[339.188,161.451],[370.414,164.151],[398.121,166.612],
    [415.341,167.527],[448.192,170.277],[482.91,173.267],[509.76,175.643],[531.457,177.745],
    [555.427,179.416],[565.371,180.639],[564.147,183.252],[527.348,180.713],[500.343,178.275],
    [484.415,176.185],[475.263,175.419],[458.89,174.142],[438.631,171.962],[419.254,169.355],
    [413.289,167.681],[402.316,168.83],[375.974,166.123],[360.024,164.268],[337.115,163.523],[314.044,160.932]),
    [4,2,3,11,5,4,3,6,3,8,7,2,3,4,5,1,3],1.172,[2,6,12,16])
  errands(path([276.531,167.674],[268.131,170.376],[263.112,177.613],[271.721,184.672],[276.541,194.366],
    [284.54,200.227],[295.741,197.944],[298.549,181.211],[297.797,173.783],[293.338,170.072]),
    [2,3,4,1,14,3],1.194,[1,5])
}

// Biscuit boards under the shed. Flats of bread, parcels in canvas
// and empty chests mark the change from milling to packing.
function biscuits(w:YardWork,f:Frame){
  const put=dress(f)
  put('table',0,0,0,0,[2.541,1.026,1.226])
  prop(rect(f,-1.44,1.44,-.434,.434))
  for(let j=0;j<3;j++){
    const x=(j-1)*.92
    w.trim.wood.box(0x986633,f,x,.848,0,.856,.057,.684)
    for(const s of sides)for(const d of sides){
      const h=j===2&&s===1?2:1
      for(let i=0;i<h;i++)put('biscuits',x+s*.201,.879+i*.088,d*.157,i+j+d,.955)
    }
  }
  stand(f)('case',1.981,0,-.221)
  put('bundle',2.021,.354,.013,.162)
  stand(f)('sack',-1.796,.101,.481)
  onDuty(f.point(-.736,.928),f.point(-.581,0),8,'tend')
  onDuty(f.point(1.047,-.892),f.point(.773,.081),3,'talk')
}

export function shoreLife(w:YardWork){
  // People from the naval hospital and their neighbours share the walk.
  seat(w,spot(132.53,102.642,.017))
  seat(w,spot(182.622,103.343,.021))
  seat(w,spot(209.871,102.713,.033))
  chat(spot(147.418,103.654,.092),2,11)
  chat(spot(173.262,104.035,.436),6,19)
  stand(spot(182.071,112.753))('nested',0,0)
  stand(spot(196.54,113.604))('hawser',0,0)
  onDuty(pt(195.38,112.981),pt(195.974,115.196),3,'watch')
  boatman(spot(214.564,114.428,.015))
  chat(spot(224.291,103.372,.163),17,4)
  seat(w,spot(239.421,102.661,.021))
  porter(spot(242.811,104.353,.117),'food')
  stock(spot(250.814,113.627,.053),'case',4,1)
  onDuty(pt(248.144,113.728),pt(248.918,115.514),4,'tend')
  // Steam mill and the bank of the cut.
  barrels(w,spot(266.196,112.225,.027),6,2)
  tally(spot(280.885,108.148,-.327))
  stand(spot(285.674,109.992))('ladder',0,0,.193)
  stock(spot(289.801,110.793,.017),'sack',8,3)
  onDuty(pt(290.669,109.562),pt(290.728,110.539),3,'stoop')
  cart(spot(293.386,105.353,-.028),1,'bundles')
  stock(spot(288.361,115.806,.167),'sack',7,3)
  onDuty(pt(298.717,116.449),pt(297.111,117.618),4,'tend')
  stand(spot(306.184,117.131))('hawser',0,0,.073)
  stock(at(sacks,-2.962,1.077),'sack',8,3)
  stock(at(sacks,3.773,.816),'sack',6,3)
  stand(sacks)('tub',5.899,.381)
  onDuty(sacks.point(-2.836,-.161),sacks.point(-2.986,.991),3,'stoop')
  onDuty(sacks.point(3.553,-.387),sacks.point(2.293,.913),5,'watch')
  onDuty(pt(317.328,92.394),pt(318.823,93.019),4,'watch')
  stand(spot(317.532,88.168))('cask',0,0,.482)
  barrels(w,spot(291.483,89.319,.129),8,3)
  chat(spot(290.771,87.816,.331),2,8)
  barrels(w,spot(289.674,78.532,-1.299),9,2)
  barrels(w,spot(307.312,10.668,-1.31),10,2)
  stock(spot(322.191,17.796,.327),'sack',8,3)
  porter(spot(315.16,4.847,-.385),'cargo')
  cart(spot(332.794,13.117,1.437),3,'tubs')
  onDuty(pt(320.021,19.41),pt(322.589,17.023),3,'watch')
  // A low bakery porch and a row of casks, facing the outer water.
  biscuits(w,at(biscuit,2.638,-.181))
  stock(at(biscuit,-4.241,.777),'case',3,2)
  stock(at(biscuit,-2.886,-1.038),'sack',7,2)
  barrels(w,spot(312.831,-20.359,-.068),10,1)
  barrels(w,spot(324.145,-25.936,1.633),5,2)
  cart(spot(329.973,-12.616,-.041),2,'bundles')
  stock(spot(327.696,-18.942,.213),'case',4,3)
  chat(spot(326.538,-16.741,.847),5,7)
  drying(w,spot(300.031,-10.913,-.021),10.968)
  stand(spot(295.681,-12.867))('washTub',0,0,.104)
  onDuty(pt(296.459,-12.138),pt(295.681,-12.867),8,'stoop')
  // Hand cargo, fishermen and ropemakers at the narrow water gate.
  stock(spot(349.831,-28.673,.094),'cask',5,1)
  boatman(spot(344.544,-30.974,3.272))
  onDuty(pt(352.664,-28.685),pt(354.328,-30.142),4,'watch')
  stand(spot(357.689,-26.441))('hawser',0,0,.131)
  barrels(w,spot(357.25,-16.333,1.567),6,1)
  stock(spot(358.613,-7.351,1.614),'case',5)
  onDuty(pt(358.041,-12.232),pt(359.044,-13.513),3,'tend')
  stand(spot(358.192,-.081))('lumber',0,0,1.448)
  stock(spot(346.438,28.755,-.033),'cask',4,1)
  stand(spot(346.438,43.211))('roundwood',0,0,1.38)
  porter(spot(338.431,43.211,-.074),'cargo')
  chat(spot(353.139,43.771,.338),4,2)
  boatman(spot(342.314,48.91,.039))
  errands(path([260.005,107.131],[273.623,108.793],[278.382,111.325],[288.216,108.033],[299.937,110.273],
    [302.117,109.242],[301.136,102.741],[300.571,95.431],[296.073,93.216],[283.023,92.636],
    [273.661,95.826],[271.914,103.197]),[11,5,3,6,4,3,2,8],1.076)
  errands(path([282.748,91.482],[286.415,87.031],[292.786,82.066],[296.251,70.417],[301.926,54.127],[305.193,44.292],[307.393,29.859],
    [310.347,22.404],[312.298,11.418],[312.359,2.127],[309.437,-5.459],[305.047,-8.681],[299.412,-9.173],[294.321,-9.249],
    [293.524,-4.741],[288.417,15.331],[281.421,38.592],[275.219,58.908],[269.492,84.943],[274.255,94.783]),
    [3,11,4,8,3,5,6,4,1,3,4,11],1.22)
  errands(path([323.349,-20.147],[326.127,-15.217],[332.814,-15.376],[336.981,-11.889],[338.445,1.533],[338.437,18.691],
    [342.127,30.429],[350.719,33.887],[356.872,37.772],[353.583,38.264],[340.764,36.773],[331.623,22.214],
    [329.541,5.673],[323.089,-8.448],[316.682,-17.381],[320.742,-20.944]),
    [4,3,6,10,5,4,11,3,5,19],1.148)
  errands(path([345.732,-27.316],[351.01,-25.212],[353.914,-14.629],[356.742,-1.848],
    [357.241,11.86],[357.431,19.443],[359.019,15.719],[359.644,6.127],[360.159,-9.928],
    [359.322,-21.894],[353.113,-25.971]),[5,3,4,3,4],1.074)
}

export function bankLife(w:YardWork){
  // The pig pens, mid-yard shear legs and most of the stock are built in
  // the eastern Hambro district. Keep the extra work near the water.
  boatman(spot(376.713,4.33,1.704))
  stand(spot(381.173,-16.73))('hawser',0,0)
  chat(spot(386.452,-5.511,.771),3,4)
  stock(spot(388.143,-33.538,-.482),'case',6)
  barrels(w,spot(404.153,-38.171,.229),6,2)
  onDuty(pt(400.944,-36.431),pt(402.811,-36.125),3,'stoop')
  drying(w,spot(409.668,-30.016,.071),9.777)
  cart(spot(419.472,-21.537,.084),1,'bundles')
  tally(spot(440.607,-17.776,-.179))
  stand(spot(439.124,-32.046))('hawser',0,0)
  stand(spot(461.244,-26.517))('deals',0,0,.166)
  onDuty(pt(471.392,-28.876),pt(473.683,-32.215),4,'watch')
  chat(spot(461.831,-17.113,.542),3,7)
  woodcut(w,at(sunning,-8.334,.873),8.278,false)
  stock(at(sunning,4.439,-.784),'case',4,2)
  stand(sunning)('roundwood',4.866,1.129)
  onDuty(sunning.point(1.986,-1.171),sunning.point(3.874,-.861),3,'tend')
  porter(spot(494.611,-7.861,.174),'cargo')
  barrels(w,spot(502.816,42.709,.041),5,1)
  boatman(spot(512.218,53.877,.467))
  cart(spot(536.221,11.384,.213),0,'bundles')
  chat(spot(552.673,9.648,.163),5,3)
  stand(spot(579.774,10.49))('hawser',0,0)
  barrels(w,spot(597.418,21.892,.233),6,1)
  stand(spot(585.364,81.991))('deals',0,0,.144)
  onDuty(pt(581.732,83.477),pt(585.219,81.288),1,'watch')
  boatman(spot(538.624,134.062,.033))
  stand(spot(558.771,122.854))('roundwood',0,0,.222)
  barrels(w,spot(520.75,111.738,1.611),6,1)
  cart(spot(420.892,101.373,-.193),2,'wicker')
  seat(w,spot(409.831,121.461,.043))
  chat(spot(413.467,123.306,.071),8,5)
  onDuty(pt(420.714,123.124),pt(422.744,124.925),4,'tend')
  stock(spot(430.477,122.631,.076),'case',4)
  stand(spot(439.383,92.818))('hawser',0,0,1.326)
  barrels(w,spot(425.749,56.374,1.549),8,1)
  chat(spot(435.874,35.157,.934),5,3)
  errands(path([385.232,15.668],[384.237,-8.437],[384.131,-18.961],[385.171,-29.283],[395.627,-33.261],
    [411.231,-33.26],[431.326,-29.16],[456.461,-23.641],[478.524,-21.481],
    [496.532,-14.446],[499.135,-6.743],[482.732,-3.162],[461.639,-4.673],[444.421,-6.723],
    [436.147,-13.084],[431.169,-20.71],[414.679,-25.147],[406.739,-19.162],[398.308,-7.521],[396.644,1.724],[395.798,6.946]),
    [3,4,6,5,2,3,4,11,1,3,4],1.12,[1,5,10])
  errands(path([560.481,16.263],[570.457,20.088],[582.371,27.942],[591.296,39.274],
    [592.073,59.221],[588.417,83.142],[582.354,105.623],[580.137,113.417],[575.398,120.716],[573.412,116.821],
    [574.749,107.322],[580.416,94.439],[580.452,75.538],[581.192,60.414],[581.268,48.693],[574.982,36.042],[568.516,32.683],[556.243,26.036],[554.417,19.578]),
    [11,3,4,5,8,19,3,2,4,1],1.072)
}
