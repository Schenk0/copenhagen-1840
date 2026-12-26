import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {along,dist,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Chapel,brass,cream,ivory} from '../latin/craft'
import {sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {easel} from '../nyhavn/academy/easel'
import {board} from '../nytorv/trade'
import {rectangle,stand} from '../placement'
import {stableHorse} from '../rider'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {prop} from '../world'
import {arbour,pool} from './courts'
import {axis,pt,route,turn} from './site'

const {PI,atan2,cos,sin}=Math
const teal=0x304a42,pine=0x865b37,oak=0x5b3924,iron=0x413328,canvas=0xe6d6b7
const bearing=atan2(axis.dz,axis.dx)

// A travelling carriage waiting inside the gates. The body hangs above the
// sprung frame. Let the blackened undercarriage read separately against
// the painted doors, curved roof, leather aprons and brass lamps.
function berline(w:Chapel,f:Frame,colour:number){
  const put=dress(f),{body,trim}=w
  const p=f.pos
  body.wood.box(iron,f,-.121,.697,0,3.682,.173,.832)
  for(const s of sides){
    for(const [x,y] of [[-1.446,.626],[1.206,.525]]){
      put(x<0?'hindwheel':'forewheel',x,y,s*.865,s<0?0:PI,1,0,0,0xe3bc94)
      body.wood.box(oak,f,x,y,0,.147,.179,1.906)
      const q=(i:number)=>p(x+i*.097,y+.119+.119*(i/6)**2,s*.533)
      for(let j=-6;j<6;j++)rod(trim.iron,iron,q(j),q(j+1),.033)
      for(const sign of sides)rod(trim.iron,iron,q(sign*6),p(x+sign*.417,.846,s*.426),.029)
    }
    const g=turn(f,-.269,s*.638,s,0)
    body.wood.box(colour,g,0,1.59,0,2.025,1.263,.113)
    for(const u of [-.701,0,.701]){
      const width=u?.544:.684
      raised(trim.wood,colour,g,u,1.317,.059,width,.562,.037,.043)
      raised(trim.iron,brass,g,u,1.317,.082,width-.096,.471,.009,.013)
      raised(trim.wood,colour,g,u,1.317,.091,width-.132,.431,.017,.024)
      body.get('honed').box(0x302a22,g,u,1.932,.062,width,.499,.021)
      const x=u+width/2-.039
      body.get('crownGlass').quad(0xc3b9ab,g.pos(u-width/2,1.681,.081),
        g.pos(u-width/2,2.191,.081),g.pos(x,2.191,.081),g.pos(x,1.681,.081))
      for(const h of [1.667,2.209])trim.iron.box(brass,g,u,h,.078,width,.024,.044)
    }
    body.wood.box(iron,g,0,.969,0,2.117,.202,.162)
    body.wood.box(colour,g,0,1.022,0,2.187,.079,.198)
    body.wood.box(colour,g,0,2.273,0,2.117,.182,.194)
    put('lantern',.864,1.624,s*.716,0,.864)
    for(const q of sides)rod(trim.iron,iron,g.pos(q*.218,.898,.046),g.pos(q*.218,.513,.271),.022)
    trim.iron.box(iron,g,0,.539,.241,.694,.052,.235)
    sphere(trim.iron,brass,g,.232,1.55,.137,.036)
    sphere(trim.iron,brass,g,0,1.341,.113,.091,8,.112)
    trim.iron.box(brass,g,0,2.282,.099,2.019,.025,.031)
  }
  for(const x of [-1.251,.701])body.wood.box(colour,f,x,1.616,0,.143,1.332,1.291)
  body.wood.box(0x312721,f,-.269,2.324,0,2.332,.184,1.607)
  body.wood.box(0x47372c,f,-.269,2.441,0,2.137,.128,1.433)
  body.wood.box(iron,f,1.337,1.117,0,.477,.718,.91)
  body.wood.box(0x2d2822,f,1.232,1.528,0,.69,.198,1.161)
  body.wood.box(colour,f,1.087,1.338,0,.75,.22,1.379)
  put('chest',-1.606,.779,0,.013,.927)
  for(const s of sides)beam(body.wood,oak,p(1.383,.702,s*.418),p(4.551,.157,s*.379),.078,.102)
  prop(rectangle(f,-.074,0,3.939,1.963))
  prop(rectangle(f,3.141,0,2.712,.924))
}

function coffee(f:Frame,x:number,n:number,id:number,level=.013){
  const p=f.point,put=dress(f)
  put('table',x,level,n,0,[1.311,1.08,1.047])
  prop(rectangle(f,x,n,1.471,.727))
  const y=level+.871
  put('tableLinen',x,y,n)
  put('coffeeCup',x-.436,y+.013,n+.179,.271)
  put('coffeeCup',x+.456,y+.013,n-.169,-1.47)
  put('saucers',x-.451,y+.013,n-.184,.491,.973)
  put('decanter',x+.576,y+.013,n+.169,.441)
  if(id===1){
    put('calf',x-.193,y+.013,n+.141,.065)
    put('stationery',x+.242,y+.013,n+.117,.517)
    put('ink',x-.119,y+.013,n-.19)
  }else if(id===2)put('roseTray',x,y+.016,n,0,.599)
  else{
    put('oranges',x-.143,y+.012,n-.119,.081,.744)
    put('biscuits',x+.139,y+.013,n+.137,.232,.813)
  }
  for(const s of sides){
    const u=x-.25*s,v=n+s*.899
    put('empireChair',u,level,v,s<0?-.098:PI-.19)
    prop(rectangle(f,u,v,.466,.471))
  }
  onDuty(p(x-1.163,n+.06),p(x+.45,n-.26),id===2?24:10,'talk')
  onDuty(p(x+1.116,n+.383),p(x-.34,n+.036),id===1?2:8,id===1?'browse':'watch')
}

function squarePiano(w:Chapel,f:Frame){
  const cherry=0x713a28,ebony=0x27201f,base=.079
  const {body,trim}=w
  for(const u of [-.786,.786])for(const v of [-.312,.312]){
    turnings(trim.wood,cherry,f,u,v,[[base,.047],[.181,.056],[.202,.034],[.571,.054],[.609,.067],[.649,.058],[.727,.072]],9)
    trim.iron.post(brass,f.point(u,v),.079,.146,.066,.059,10)
  }
  body.wood.box(oak,f,0,.732,0,1.852,.144,.869)
  body.wood.box(cherry,f,0,.819,-.138,1.857,.245,.634)
  body.wood.box(oak,f,0,.907,-.151,1.904,.065,.673)
  for(const u of [-.897,.897]){
    body.wood.box(cherry,f,u,.84,.259,.07,.217,.364)
    sphere(trim.iron,brass,f,u,.828,.462,.02)
  }
  for(let i=0;i<42;i++){
    const u=(i-20.5)*.041
    trim.stone.box(ivory,f,u,.812,.308,.038,.033,.24)
    if(i%7!==2&&i%7!==6)trim.wood.box(ebony,f,u+.018,.841,.266,.017,.031,.136)
  }
  for(const h of [.698,.91])trim.iron.box(brass,f,0,h,.195,1.802,.011,.014)
  const put=dress(f)
  put('volumes',-.532,.942,-.047,.118)
  put('stationery',.357,.941,.028,-.215)
  put('empireChair',-.164,base,.963,PI+.147)
  prop(rectangle(f,0,0,1.83,.88))
  prop(rectangle(f,-.164,.963,.446,.47))
}

function salons(w:Chapel){
  berline(w,turn(axis,-432.73,215.381,-1,0),teal)
  berline(w,turn(axis,-187.649,164.136,0,1),0x642e24)
  for(const [x,n] of [[-432.76,213.72],[-189.33,164.207]]){
    onDuty(pt(x,n),pt(x-.178,n+1.641),13,'wait')
    onDuty(pt(x+.117,n-1.159),pt(x,n),8,'talk')
  }
  onDuty(pt(-445.21,212.38),pt(-449.81,208.25),3,'watch')
  stand(axis)('chest',-436.619,215.841,.622)
  stand(axis)('case',-437.31,215.71,.19)
  dress(axis)('volumes',-437.268,.353,215.734,.02)
  stand(axis)('stool',-391.742,246.132)
  onDuty(pt(-391.742,246.132),pt(...pool),5,'draw')
  onDuty(pt(-392.516,246.819),pt(-391.742,246.132),19,'watch')
  coffee(turn(axis,-402.019,253.091,.686,Math.sqrt(1-.686**2)),0,0,2,.052)
  coffee(axis,-160.794,236.661,0,.036)
  // Reading table on one side of the garden room and a square piano on
  // the other. The central star and four open arches are left free.
  const room=turn(axis,...arbour,1,0)
  coffee(turn(room,-2.283,0,0,1),0,0,1,.088)
  squarePiano(w,turn(room,2.908,.151,0,1))
  onDuty(room.point(2.002,-.941),room.point(2.673,-.214),8,'browse')
  onDuty(room.point(1.631,-1.614),room.point(2.074,-.979),3,'talk')
  onDuty(pt(-191.619,171.133),pt(-197.816,177.738),12,'sentry')
  onDuty(pt(-208.421,154.677),pt(-210.631,163.642),3,'watch')
  coffee(axis,-208.521,125.14,0,.033)
  stand(axis)('stool',-171.62,253.613)
  onDuty(pt(-171.62,253.613),pt(-150.177,246.13),2,'draw')
}

function awning(w:Chapel,f:Frame,length:number,width:number,colour:number){
  const {body,trim}=w,p=f.pos
  for(const s of sides){
    for(const v of sides){
      const x=s*length*.5,n=v*width*.5
      body.wood.box(pine,f,x,1.265,n,.101,2.558,.104)
      body.wood.post(oak,f.point(x,n),2.372,2.749,.072,.062,7)
      beam(trim.wood,oak,p(x,1.906,n),p(x-s*.524,2.431,n),.066,.066)
      prop(rectangle(f,x,n,.141,.141))
    }
    beam(body.wood,oak,p(-length/2,2.496,s*width/2),p(length/2,2.496,s*width/2),.093,.131)
    beam(body.wood,pine,p(s*length/2,2.495,width/2),p(s*length/2,3.296,0),.133,.118)
    beam(body.wood,pine,p(s*length/2,2.495,-width/2),p(s*length/2,3.296,0),.133,.118)
  }
  body.wood.box(oak,f,0,3.237,0,length+.843,.121,.121)
  const sail=body.get('whitewash'),count=Math.ceil(length/.342)
  const drape=(x:number,t:number,s:number)=>p(x,3.329-t*.836-.119*sin(PI*t)+.021*cos(19.31*x),s*(width+.465)*t/2)
  for(let i=0;i<count;i++){
    const l=(i/count-.5)*(length+.483),r=((i+1)/count-.5)*(length+.483)
    const c=i%4?canvas:colour
    for(const s of sides){
      for(let j=0;j<5;j++){
        const a=j/5,b=(j+1)/5
        sail.quad(c,drape(l,a,s),drape(r,a,s),drape(r,b,s),drape(l,b,s))
      }
      const q=(x:number,h:number)=>p(x,h,s*(width/2+.24))
      const a=q(l,2.353),b=q(r,2.353)
      sail.quad(c,drape(l,1,s),drape(r,1,s),b,a)
      sail.tri(c,a,b,q((l+r)/2,2.251))
    }
  }
}

function desk(f:Frame){
  const where=f.point,put=dress(f)
  put('table',0,.007,-.284,0,[1.484,1.193,1.146])
  prop(rectangle(f,0,-.284,1.665,.794))
  put('ledger',-.198,.965,-.347,0,1.114)
  put('inkstand',.275,.965,-.428,PI)
  put('volumes',.511,.965,-.093,-.012)
  put('calf',-.603,.966,-.137,.329)
  onDuty(where(-.198,-.862),where(-.198,.011),3,'write')
  onDuty(where(.152,.621),where(-.131,-.33),8,'watch')
}

function innYard(w:Chapel,parent:Group){
  awning(w,turn(axis,-246.788,217.631,0,1),9.826,4.173,0xa65a45)
  for(const [i,n] of [214.326,217.684,221.163].entries()){
    const f=turn(axis,-246.876,n,1,0)
    if(i===2)desk(f)
    else coffee(f,0,0,i===0?0:2)
  }
  const sign=turn(axis,-236.995,216.135,0,1)
  board(w,sign,0,3.624,6.682,'STADT HAMBORG',0x783c28,.722)
  const feeder=turn(axis,-241.164,224.987,0,1)
  const put=dress(feeder)
  for(const x of [-2.26,0,2.26]){
    w.body.wood.box(oak,feeder,x,.533,-1.621,.157,1.057,.157)
    sphere(w.trim.wood,pine,feeder,x,1.029,-1.621,.106,6)
  }
  w.body.wood.box(oak,feeder,0,.931,-1.621,4.732,.17,.16)
  prop(rectangle(feeder,0,-1.621,4.616,.183))
  for(const s of sides){
    const p=feeder.point(s*1.03,0)
    stableHorse(parent,p,.013,-atan2(feeder.dz,feeder.dx)-PI/2,s>0?5:1)
  }
  put('waterPail',-2.117,.011,-1.063,.774,1.132)
  put('sack',2.241,.013,-.349,.786,1.016)
  onDuty(feeder.point(.067,.761),feeder.point(-.967,0),5,'browse')
  const wagon=marketCart(pt(-255.31,213.342),bearing-PI/2,1,'bundles')
  onDuty(wagon.point(-.434,1.278),wagon.point(0,0),3,'watch')
  stand(axis)('cask',-252.173,209.744,.446)
  stand(axis)('case',-252.628,210.541,.464)
  dress(axis)('bowl',-252.654,.361,210.517,.267,1.301)
  barrow(pt(-222.998,213.71),bearing+PI/2,'cloth')
  onDuty(pt(-225.473,224.357),pt(-224.334,223.499),5,'talk')
  onDuty(pt(-224.334,223.499),pt(-225.473,224.357),2,'watch')
  stand(axis)('hamper',-225.441,223.216,.308)
}

// Packing cases and plaster casts where daylight reaches the workshop.
function studies(w:Chapel){
  const b=w.body,set=stand(axis),put=dress(axis)
  const bay=turn(axis,-274.627,264.442,-1,0)
  awning(w,bay,8.678,4.566,0x80999a)
  board(w,turn(axis,-274.62,262.047,-1,0),0,2.821,5.691,'TIL MUSEET',teal,.473)
  for(const [i,x] of [-277,-274.386,-272.193].entries()){
    const f=turn(axis,x,264.619,-1,0)
    b.wood.box(oak,f,0,.531,0,.964,1.026,.941)
    for(const h of [.126,1.046])b.wood.box(pine,f,0,h,0,1.069,.128,1.04)
    b.stone.box(cream,f,0,1.148,0,.872,.092,.872)
    dress(f)(i===0?'mercury':i===1?'laurel':'draped',0,1.187,0,PI+.114*(i-1),i===0?.961:1.284)
    prop(rectangle(f,0,0,1.016,1.016))
  }
  const artist=easel(w,pt(-272.578,258.171),pt(-277,264.619))
  stand(artist)('stool',.67,-.342)
  dress(artist)('pail',.614,.438,-.342,.133,.617)
  onDuty(pt(-273.471,257.022),pt(-273.312,258.744),8,'watch')
  onDuty(pt(-275.24,259.11),pt(-274.717,264.294),2,'draw')
  set('stool',-275.24,259.11,.493)
  set('table',-267.337,263.263,.8,1.169)
  put('calf',-267.21,.939,263.383,.319)
  put('ledger',-267.374,.939,263.106,.738)
  onDuty(pt(-266.644,262.624),pt(-267.238,263.352),5,'watch')
  const cart=marketCart(pt(-287.368,269.748),bearing-PI*.44,2,'wicker')
  onDuty(cart.point(.226,-1.366),cart.point(-.119,-.237),3,'browse')
  onDuty(pt(-294.331,267.732),pt(-292.552,268.124),4,'haul')
  for(const [x,n] of [[-288,274],[-287,274],[-286.513,274.971],[-289.451,274.849]]){
    set('case',x,n,.392,1.331)
    put('bundle',x-.089,.467,n,.041)
  }
  put('ladder',-273.233,.024,271.586,3.14,1.764)
  onDuty(pt(-278.905,280.641),pt(-276.683,278.733),5,'watch')
  onDuty(pt(-222.768,275.285),pt(-225.798,279.041),2,'talk')
  onDuty(pt(-223.39,275.87),pt(-222.764,275.266),8,'watch')
}

export function morning(parent:Group){
  const w=new Chapel()
  salons(w)
  innYard(w,parent)
  studies(w)
  w.body.finish(parent,'Palæernes gårde',pt(-272,242),291)
  w.trim.finish(parent,'Vogne',pt(-272,242),198)
  w.fine.finish(parent,'Skilte',pt(-272,242),123)
}
