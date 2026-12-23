import type {Group} from 'three'
import {barrow} from '../carts'
import {errands} from '../errands'
import {marketCart} from '../farm'
import {face,path,pt} from '../frelsers/site'
import {type Batch,type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {Works} from '../rasphus/building'
import {Docks,beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {prop} from '../world'
import {finish,iron,oak,spar} from './joinery'
import {kettle} from './site'
import {trestles} from './timber'

const {PI,atan2,cos,sin}=Math
const heading=(f:Frame)=>atan2(f.dz,f.dx)

function shavings(w:Works,f:Frame,x:number,n:number){
  const rand=random((f.x+x)*5831),b=w.trim.wood
  const p=f.pos
  for(let i=0;i<118;i++){
    const a=PI*2*rand(),width=.013+.02*rand()
    const l=width*(2+3.717*rand())
    const u=x+2.882*(rand()-rand()),d=n+1.814*(rand()-rand())
    const col=rand()<.61?0xc99d6d:0x9b6f42
    const c=cos(a),s=sin(a)
    const y=.026+.014*rand()
    b.tri(col,p(u,y,d),p(u+l*c,y+.018*rand(),d+l*s),p(u-width*s,y+.009,d+width*c))
  }
}

function tar(w:Works,b:Batch){
  const f=kettle,p=f.pos,o=f.point(0,0),put=stand(f),at=dress(f)
  prop(rectangle(f,0,0,1.411,1.409))
  groundContact(o,0,2.025,2.097,.934)
  w.main.get('red').post(0x825340,o,-.072,.367,.746,.698,16)
  w.main.stone.post(0x5e4937,o,.342,.423,.712,.731,16)
  w.main.iron.post(0x342d28,o,.396,.565,.438,.574,24)
  w.main.iron.post(0x413b32,o,.557,.91,.573,.63,24)
  w.main.iron.post(0x1e1b19,o,.891,.922,.629,.627,24)
  ring(w.joinery.iron,iron,f,0,.94,0,.624,.047,PI*.5,24)
  for(const s of sides){
    ring(w.joinery.iron,iron,f,.653*s,.796,0,.102,.031)
    w.joinery.iron.box(iron,f,.594*s,.782,0,.058,.176,.124)
  }
  w.joinery.iron.box(0x251c16,f,0,.182,-.719,.46,.303,.063)
  for(const s of sides)w.joinery.stone.box(0x694831,f,.281*s,.158,-.712,.136,.346,.134)
  w.joinery.stone.box(0x53412e,f,0,.33,-.707,.714,.1,.132)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.084
    w.trim.stone.box(i===2?0xbb4b1b:0x8e3617,f,x,.111,-.756,.073,.102,.038)
    beam(b,0x563623,p(x,.084,-.79),p(x*.884,.033,-1-.083*sin(i*2.35)),.075,.078)
  }
  onDuty(f.point(-.41,1.047),o,3,'brew')
  put('pail',.557,.956,.226)
  put('washTub',-.937,-.92,-.095)
  for(const [x,n] of [[-1.814,-.681],[-1.761,.198],[-2.548,.58],[-2.717,-.307],[-2.643,-1.161]])put('cask',x,n,x*.473)
  at('pail',-1.725,.879,.172,.12,1.04)
  at('pot',-2.611,.879,-.299,.272,.913)
  put('roundwood',-1.363,-2.974,.531,.721)
  shavings(w,f,-.913,-1.732)
}

// The two close trestles carry baulks still being worked to section.
// Lay the smaller tools on the finished side of the cut.
function shaping(w:Works,b:Batch,f:Frame,length:number,rough:boolean){
  const p=f.pos,at=dress(f),put=stand(f)
  trestles(b,f,length,rough)
  const x=length*.34
  shavings(w,f,x+.53,-.693)
  const task=f.point(x,-.856)
  if(rough){
    at('axe',x+.728,1.312,0,.17,.993)
    onDuty(task,f.point(x+.201,0),4,'watch')
    put('case',x+.961,-1.122,.224)
    at('saw',x+.991,.361,-1.119,.17)
  }else{
    at('saw',x+.627,1.224,0,.045)
    onDuty(task,f.point(x+.212,.129),3,'browse')
    w.joinery.wood.box(0x71442b,f,x+.051,1.261,0,.368,.092,.088)
    rod(w.trim.iron,iron,p(x-.029,1.286,0),p(x-.093,1.433,0),.021)
    put('pail',x+2.011,-.834,.229,.92)
  }
  for(const [i,t] of [-.516,.262,1.274].entries()){
    const u=x+t
    beam(b,i&1?spar:oak,p(u,.071,1.142),p(u+.431,.069,1.168-.131*i),.118,.123,.009)
  }
}

function west(){
  const office=face(175.762,288.311,193.771,288.393)
  const cart=marketCart(office.point(0,0),heading(office),0,'bundles')
  onDuty(cart.point(-1.875,-.435),cart.point(-.961,-.254),4,'tend')
  onDuty(cart.point(-1.932,.613),cart.point(-1.874,-.381),2,'talk')
  const s=stand(office),at=dress(office)
  s('chest',-3.231,.147,-.32)
  s('case',-2.945,-.557,.114,1.177)
  at('case',-2.931,.419,-.582,.077,.831)
  s('sack',-3.627,-.663,.382,1.133)
  s('cask',7.828,.432,.172)
  s('cask',8.591,.112,-.322)
  at('pail',8.602,.885,.11,-.296)
  s('hawser',9.479,.959,.264,.936)
  const cartway=face(204.135,285.421,196.431,286.546)
  barrow(cartway.point(0,0),heading(cartway),'cargo')
  onDuty(pt(205.583,285.662),pt(206.609,286.128),5,'talk')
  onDuty(pt(206.731,286.011),pt(205.555,285.632),3)
  const sail=face(178.319,242.237,180.949,245.383)
  const goods=stand(sail)
  goods('lumber',0,0,.372)
  goods('hawser',-.037,1.916,.132)
  goods('cask',1.567,1.683,.685)
  goods('cask',2.441,1.457,-.121)
  onDuty(sail.point(1.307,2.591),sail.point(1.558,1.412),4,'browse')
}

function slipYard(w:Works,b:Batch){
  tar(w,b)
  shaping(w,b,face(216.816,310.997,225.124,309.379),8.746,false)
  shaping(w,b,face(240.919,245.767,250.813,244.126),12.331,true)
  const timberCart=face(213.216,327.921,206.831,302.551)
  const cart=marketCart(timberCart.point(0,0),heading(timberCart),3,'tubs')
  onDuty(cart.point(2.492,1.419),cart.point(3.772,.249),4,'wait')
  const a=face(204.362,331.467,207.791,354.83)
  const put=stand(a)
  put('cask',0,0,-.078)
  put('cask',.749,.609,.17)
  put('tub',1.459,.549,-.103)
  put('hawser',4.756,.711,.218)
  put('deals',8.686,.491,-.059)
  put('pail',10.821,.573,.448)
  dress(a)('saw',8.885,.789,.429,.612)
  onDuty(a.point(10.633,-.331),a.point(10.177,.367),4,'stoop')
  const q=face(219.113,319.112,222.881,343.581)
  const shore=stand(q)
  shore('roundwood',0,0,.17,.948)
  shore('deals',.069,-1.637,.055,.916)
  shore('cask',2.467,-1.571,.167)
  shore('washTub',2.633,-.722,-.162)
  dress(q)('axe',.716,.719,-1.731,.386)
  dress(q)('tub',1.211,.704,-1.505,.515)
  barrow(q.point(9.217,-1.186),heading(q),'empty')
  shore('deals',15.726,-.617,.072,1.333)
}

function porters(){
  errands(path([166.786,291.262],[171.149,291.312],[184.628,291.128],[196.679,289.479],[211.77,286.681],
    [218.007,286.266],[219.962,287.971],[215.688,289.024],[194.714,292.086],[180.826,293.193],[168.255,293.163],
    [164.718,293.35],[164.421,292.731]),[3,5,4,8],1.193,[0])
  errands(path([210.327,312.027],[207.583,303.193],[203.919,299.984],[199.716,301.984],[200.978,305.231],
    [206.092,306.127],[208.51,311.821],[208.444,319.736],[208.788,329.364],[212.895,345.61],[214.067,351.727],
    [215.798,352.074],[215.314,345.912],[211.19,328.277],[210.606,318.22]),[4,3,4,3],1.137,[1,3])
  errands(path([247.311,242.833],[256.779,241.377],[262.138,246.538],[260.191,239.611],
    [250.481,231.187],[243.695,227.163],[241.258,228.563],[243.33,234.313]),[3,4],1.149,[0])
}

export function worksite(parent:Group){
  const w=new Works(),d=new Docks(),b=d.pine
  west()
  slipYard(w,b)
  porters()
  d.finish(w.main.group)
  finish(parent,w,'Skibstømrerne',pt(206.372,307.122))
}
