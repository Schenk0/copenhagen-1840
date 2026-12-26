import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {groundContact} from '../traffic'
import {trestles} from '../wilders/timber'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {cellar,dock,q,road,scale} from './site'

type District=(name:string,x:number,y:number,distance:number,build:(w:YardWork)=>void)=>void
const heading=Math.atan2(dock.dz,dock.dx)
const spot=(x:number,y:number,a=0)=>at(dock,x,-y,a)

function cargo(f:Frame,kind:number,count=4){
  const put=dress(f)
  const set=stand(f)
  const rng=random(Math.round(f.x*791))
  const width=kind===2?.973:kind===1?1.086:.947
  for(let i=0;i<count;i++){
    const u=i*width,tilt=rng()*.16-.08
    if(kind===1){
      set('case',u,0,tilt,1.19)
      set('case',u,.53,tilt,1.19)
      put('case',u,.42,.27,Math.PI*.5+tilt)
      if(i%2)put('bundle',u,.772,.13,.281)
    }else if(kind===2){
      set('sack',u,0,tilt,1.3)
      set('bundle',u,.48,tilt)
      set('sack',u+.458,.24,-tilt)
    }else{
      const k=.989+.164*rng()
      set('cask',u,0,i,k)
      if(i%4!==3)set('cask',u,.98,i*.7,k)
      if(count>=4&&i%3!==2)put('cask',u,.876*k,.003,i*3,k*.941)
    }
  }
  groundContact(f.point((count-1)*width*.5,.356),Math.atan2(f.dz,f.dx),count*width,1.649,.768)
}

function scene(f:Frame,id:number){
  const set=stand(f),put=dress(f)
  const clerk=id===1
  if(clerk||id===2){
    set('table',0,0)
    set('stool',-.947,-.336,.291)
    put(clerk?'ledger':'board',.125,.811,.02,.376)
    put(clerk?'books':'pitcher',-.362,.811,-.043,.038)
    put('coffeeCup',.36,.812,-.224)
    if(!clerk)put('rye',.101,.857,.053,.051)
  }else{
    set('case',0,0)
    put('axe',0,.361,.011,-.14,.91)
    set('pail',-1.071,.102,.049)
    set('cask',1.019,.113)
    put('hawser',1.023,.883,.117,.096,.79)
  }
  onDuty(f.point(-.049,.896),f.point(0,-.071),clerk?4:id===2?5:3,id?'talk':'stoop')
  onDuty(f.point(.217,-.861),f.point(0,.172),id===2?2:3,'watch')
}

function shelter(w:YardWork,f:Frame,colour:number){
  const cloth=new MarketCloth()
  for(const s of sides){
    for(const n of [-2.771,0,2.771]){
      const x=5.1*s,h=n===0?4.387:2.821
      w.body.wood.box(0x64472c,f,x,h*.5,n,.139,h,.145)
      prop(rectangle(f,x-.08,x+.08,n-.08,n+.08))
    }
    w.body.wood.box(0x785734,f,0,2.733,s*2.731,10.329,.162,.169)
    cloth.patch(26,9,10.2,{field:colour,trim:0x744331,braid:1},(u,v)=>{
      const h=4.233-1.613*v-.37*Math.sin(Math.PI*u)-.179*Math.sin(v*Math.PI)+.049*Math.sin(u*29)
      return {p:f.pos(10.2*u-5.1,h,s*v*2.968),grain:[u*10.2,v*2.968],slack:.563*v,hem:2.968*(1-v)}
    })
  }
  cloth.mesh(w.body.group)
  w.body.wood.box(0x65462e,f,0,4.117,0,10.328,.137,.133)
  cargo(at(f,-3.767,.12),2)
  scene(at(f,2.314,.156),1)
}

export function bustle(district:District){
  district('Plankerne',-46,141,256,w=>{
    for(const [x,y,a,l] of [[-111,132,.01,12],[-91,118,.03,9],[-52,136,-.064,16],[15,139,.02,16],[78,112,.093,13]]){
      const f=spot(x,y,a)
      trestles(w.body.wood,f,l,l>11)
      stand(f)('deals',l*.506,2.189,-.011)
      dress(f)('saw',2.129,l>11?1.329:1.215,0,.137)
      onDuty(f.point(2.07,-1.057),f.point(2,0),3,'tend')
    }
    const set=stand(dock)
    for(const [x,y] of [[-246,116],[-233,152],[-188,138],[-115,122],[-94,142],[-63,120],[-45,139],
      [-18,122],[23,131],[53,122],[69,139],[88,139],[125,114]]){
      set('roundwood',x,-y,.035)
      set('lumber',x,-y+1.822)
      dress(dock)('deals',x,.968,-y+1.822,.006)
    }
    for(const [x,y,k] of [[-251,139,1],[-219,138,2],[-206,151,1],[-165,138,0],[-139,150,1],[-121,125,0],
      [-77,119,1],[-34,121,0],[-24,198,1],[9,117,1],[41,148,1],[83,118,0],[104,149,1],[110,119,1],[120,137,0]]){
      cargo(spot(x,y,.017),k)
    }
    w.trim.drain(spot(-123,149.5,-Math.PI),41,16,2714)
    w.trim.drain(spot(-6,134.5,-Math.PI*.5),15,4,913)
    cargo(spot(-126,142,-.139),0,3)
    barrow(q(-123,151),heading-.028,'cloth')
    cargo(spot(-117,140,.01),1,3)
    marketCart(q(-147,141),heading,2,'bundles')
    barrow(q(3,132),heading-1.602,'cargo')
    cargo(spot(11,134,-.196),0,3)
    scene(spot(-4.11,130,.42),0)
    shelter(w,spot(-12.2,110,-.07),0x897158)
    shelter(w,spot(-84,132,.114),0xd6ac7d)
    shelter(w,spot(94,127,.069),0xb3a282)
    for(const [x,y,a] of [[-246,132,.813],[-163,149,.17],[-64,140,-.43],[-29.86,166,1.61],[24,125,.417],[66,148,.33]]){
      scene(spot(x,y,a),0)
    }
    scene(spot(-202,138,.128),1)
    marketCart(q(-215,107),heading,0,'bundles')
    marketCart(q(-54,126),heading+.29,4,'tubs')
    barrow(q(-43,116),heading-.17,'cargo')
    barrow(q(42,123),heading+.022,'cloth')
    errands(road([-244,145],[-208,146],[-152,146],[-130,139],[-126,116],[-128,103],[-189,103],[-242,104],[-254,118],[-253,142]),[3,4,8,2,3,7,3,4],1.034,[0,4,6])
    errands(road([-32,142],[-13,142],[-1,139],[.4,129],[1,117],[-8,103],[-45,104],[-42,123],[-31,133]),[4,3,3,7],1.06,[1])
    errands(road([27,144],[68,144],[117,144],[130,138],[129,107],[115,102],[59,103],[19,104],[8,112],[7,123],[9,142]),[4,3,8,3,2],.97,[1])
  })
  district('Ladestedet',407,87,276,w=>{
    for(const [x,y,l,k] of [[138,138,7,2],[165,148,5,0],[177,137,3,1],[188,110,4,2],[205,137,6,0],[221,148,4,2],
      [238,139,6,1],[265,140,4,0],[291,104,4,2],[298,138,6,1],[323,138,3,0],[358,137,5,1],
      [390,149,4,0],[331,31,9,0],[339,42,5,2],[353,58,7,1],[352,61,6,0],[357,91,9,1],
      [319,90,7,0],[380,31,3,1],[399,47,5,0],[398,85,5,2],[427,119,7,0],[420,123,6,2],
      [421,46,5,0],[437,81,4,2],[451,71,6,2],[466,96,11,0],[484,97,5,2],[478,33,6,2],
      [494,51,7,1],[510,66,8,0],[528,87,6,1],[495,122,4,0],[546,117,6,2],[458,142,8,1],[493,145,5,0]]){
      cargo(spot(x,y,.03*Math.sin(x)),k,l)
    }
    for(const [x,y] of [[161,104],[367,82],[451,49],[465,126]])shelter(w,spot(x,y,-.132),x<410?0xd4c59f:0xb88468)
    w.trim.drain(spot(561,140.8,-Math.PI),44,23,721)
    cargo(spot(544,144,-.189),0)
    cargo(spot(378,41,-.083),1,3)
    cargo(spot(540,125,.176),2,3)
    shelter(w,spot(357,40,.091),0xa48b65)
    barrow(q(534,144),heading-.03,'cloth')
    barrow(q(368,51),heading+.442,'cloth')
    barrow(q(522,128),heading+.17,'cargo')
    scene(spot(153,138),0)
    scene(spot(235,112),1)
    scene(spot(328,145),1)
    scene(spot(379,137),0)
    scene(spot(400,29),2)
    scene(spot(431,73),0)
    scene(spot(529,137),1)
    scene(spot(507,121),1)
    scene(spot(532,117.81),1)
    scene(spot(462,105),1)
    for(const x of [59.24,70.67])scene(at(cellar.f,x,1.876),2)
    for(const x of [3.54,8.76])prop(rectangle(scale.f,x-.728,x+.728,-2.806,-1.448))
    prop(rectangle(dock,567.87,568.13,-141.13,-140.87))
    for(const [x,y] of [[314,67],[380,62],[439,17],[488,131],[535,52],[566,88],[565,84],[579,130]]){
      onDuty(q(x,y),q(x-5,y+5),x>500?12:4,x>500?'sentry':'watch')
    }
    for(const [x,y,k] of [[184,105,4],[214,139,0],[310,106,2],[354,34,4],[324,79,1],[372,110,3],
      [430,93,0],[485,59,2],[477,136,1],[550,129,4]]){
      marketCart(q(x,y),heading+(x===310?Math.PI*.5:x%2?Math.PI:.089),k,k%2?'tubs':'bundles')
    }
    for(const [x,y] of [[267,103],[319,46],[394,94],[398,147],[433,111],[506,135],[540,144]]){
      barrow(q(x,y),heading-.086,x%2?'cargo':'cloth')
    }
    errands(road([143,143],[184,144],[240,144],[254,139],[254,109],[241,101],[197,98],[147,99],[132,108],[132,136]),
      [3,2,7,3,4,3,8],1.03,[3,5])
    errands(road([318,142],[362,142],[406,142],[413,136],[417,98],[419,66],[403,62],[388,72],[389,103],[383,107],[331,108],[315,117],[315,136]),
      [4,3,3,7,2,3,8],1.051,[1,5])
    errands(road([355,47],[380,45],[402,56],[405,46],[397,37],[379,34],[353,30],[350,41]),
      [3,3,7,4,8],.983,[0])
    errands(road([417,130],[466,132],[488,133],[519,132],[551,137],[559,131],[563,124],[559,121],[528,124],[504,126],[477,122],[462,119],[438,114],[418,116]),
      [3,4,3,12,8,2,7,4,3],.997,[0,2])
  })
}
