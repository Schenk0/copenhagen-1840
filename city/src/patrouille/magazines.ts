import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {along,dist,frame,type Frame,type P,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {axis,court} from '../kastellet/banks'
import {project} from '../kastellet/buildings'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {countRails,queenRails,crossing} from './site'

const tar=0x49382d,hemp=0x84633e,post=0x554331,reed=0xa98b61,red=0x91452d
const {cos,sin,PI}=Math


function coil({body,trim}:YardWork,f:Frame,x:number,h:number,n:number,k:number,dye:number){
  const at=(a:number,y:number,r:number)=>f.pos(x+k*r*cos(a),h+k*y,n+k*r*sin(a))
  turnings(body.wood,dye,f,x,n,[[h,.224*k],[h+k*.218,.227*k],[h+k*.217,.112*k],[h,.112*k]],12)
  // One length of cable, in loose rising turns with the end run over the top.
  let last=at(0,.026,.228)
  for(let i=1;i<=84;i++){
    const a=PI*i/7
    const radius=.221+.008*sin(3*a+.038*i)-.074*Math.max(0,i/14-5)
    const b=at(a,Math.min(.238,.022+.043*i/14)+.008*sin(2*a),radius)
    rod(trim.wood,dye,last,b,.024*k,4)
    last=b
  }
  for(const a of [.45,3.54]){
    const p=at(a,.018,.261),q=at(a,.256,.258)
    rod(trim.wood,reed,p,q,.018*k,4)
    rod(trim.wood,reed,q,at(a,.255,.112),.019*k,4)
  }
}

function tow({trim}:YardWork,f:Frame,x:number,n:number,h:number,k:number,seed:number){
  const r=random(seed)
  for(let i=0;i<42;i++){
    const a=r()*2*PI,u=x+k*cos(a)*.08,v=n+k*sin(a)*.062
    const p=f.pos(u,h+k*(.04+r()*.099),v)
    const q=f.pos(u+k*cos(a)*(.086+.063*r()),h+.021,v+k*sin(a)*.054)
    const c=[reed,hemp,tar,0x927048][i%4]
    rod(trim.wood,c,p,q,.011*k,4)
    if(i%3===0)rod(trim.wood,c,q,f.pos(u+k*.218*cos(a),h-.004,v+k*.114*sin(a)),.009*k,4)
  }
}

function tallies(w:YardWork,f:Frame){
  const put=dress(f),set=stand(f)
  set('table',0,0,0,1.116)
  set('stool',.874,-.88,.18)
  set('tub',-.986,.138,.77,1.071)
  set('sack',-1.159,-.537,.819)
  set('cask',1.293,-.127,.954)
  set('sack',1.543,-.783,.871)
  put('basket',-.32,.898,.068,.207,1.263)
  tow(w,f,-.287,.081,.963,1,79)
  tow(w,f,-.951,.15,.371,1.307,387)
  coil(w,f,1.276,.875,-.1,.986,hemp)
  w.trim.wood.box(0x392c1f,f,.282,.916,-.074,.379,.043,.389)
  w.trim.wood.box(0xe4d3a6,f,.281,.942,-.066,.374,.013,.37)
  for(let j=0;j<7;j++){
    w.trim.iron.box(0x847259,f,.214,.952,.062-j*.034,.149-(j%2)*.049,.003,.008)
    w.trim.iron.box(0x795b3b,f,.397,.952,.062-j*.034,.076,.003,.009)
  }
  w.trim.iron.post(0x34281a,f.point(.451,.206),.891,.983,.049,.043)
  rod(w.trim.wood,hemp,f.pos(.45,.981,.2),f.pos(.57,1.29,.274),.009)
  onDuty(f.point(.117,-.67),f.point(.29,.034),13,'write')
  onDuty(f.point(-.492,.821),f.point(-.266,.071),3,'tend')
  onDuty(f.point(1.69,.842),f.point(-.128,-.54),12,'watch')
}

function handcart(w:YardWork,p:P,to:P){
  const f=along(p,to)
  barrow(p,Math.atan2(f.dz,f.dx),'empty')
  for(const s of sides)for(const x of [-.598,.036,.647])coil(w,f,x,.721,s*.282,1.099,s>0?tar:hemp)
  coil(w,f,-.324,.968,.036,1.337,0x6b502e)
  coil(w,f,.386,.965,.138,1.182,post)
  dress(f)('sack',.341,.982,-.343,.189,.819)
  stand(f)('sack',-.692,-1.301,.37)
  onDuty(f.point(-.491,-1.833),f.point(-.547,-.7),3,'stoop')
  onDuty(f.point(.472,1.46),f.point(-.541,-.5),12,'watch')
}

function rail({body,trim}:YardWork,path:P[],pale:boolean){
  const c=pale?0x897055:0x624b38
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],f=along(a,b),d=dist(a,b)
    const count=Math.ceil(d/2.61),span=d/count
    for(let j=i>1?1:0;j<=count;j++){
      const end=(j===0||j===count)
      const width=end?.221:.151,high=end?1.879:1.518
      const x=j*span
      body.wood.box(end?red:post,f,x,high/2,0,width,high,width)
      trim.wood.box(end?0xd4c19e:post,f,x,high,.005,width+.038,.087,width+.044)
      if(!j)continue
      const u=x-span*.5
      for(const h of [.387,1.218]){
        body.wood.box(c,f,u,h,-.064,span,.127,.092)
        trim.iron.box(0x332823,f,x,h,-.118,.038,.038,.031)
      }
      if(!pale)beam(trim.wood,post,f.pos(x-span,.281,-.099),f.pos(x,1.301,-.099),.091,.081,0)
    }
    const num=Math.floor(d/.231)
    for(let k=0;k<num;k++){
      const u=d*(k+.5)/num
      if(Math.abs(Math.round(u/span)-u/span)*span<.112)continue
      const h=1.39+.031*sin(k*7.346)
      body.wood.box(c,f,u,h/2+.065,.036,.129,h-.115,.062)
      for(const t of sides){
        body.wood.tri(c,f.pos(u-.064,h,t*.031+.036),f.pos(u,h+.144,.036+t*.031),f.pos(u+.064,h,.036+t*.031))
      }
    }
  }
}

function shelter(w:YardWork,p:P,to:P){
  const a=along(p,to)
  sentryBox(w.body,p,Math.atan2(a.dx,a.dz))
  onDuty(a.point(1.341,.117),a.point(8,.219),12,'sentry')
}

// The two magazines became prisons in 1817.
// Accounts place the prisoners inside. Outside, a cartload of old cable
// comes in and a clerk tallies the separated fibres for the dockyards.
function queen(w:YardWork){
  for(const path of queenRails)rail(w,path,true)
  shelter(w,court(-25.08,-172.642),court(-18.03,-174.681))
  handcart(w,court(-22.978,-180.844),court(-16.024,-183.644))
  const set=stand(axis)
  set('cask',-26.256,-165.847,.85,1.128)
  set('pail',-25.393,-165.719)
  set('tub',-25.361,-164.929,.926)
  set('cask',-27.416,-182.121,.181)
  set('cask',-27.273,-181.417,.787,.815)
  const lean=frame(court(-38.711,-184.584),axis.dx,axis.dz)
  for(const s of sides){
    const x=s*2.045
    for(const n of [-.958,1.002])w.body.wood.box(post,lean,x,1.063,n,.164,2.104-n*.19,.173)
    for(const h of [.184,.331,.478]){
      rod(w.body.wood,hemp,lean.pos(x-.047,h,-1.008),lean.pos(x-.047,h,.996),.076,6)
    }
    rod(w.body.wood,post,lean.pos(x,1.945,1.146),lean.pos(x,2.339,-1.158),.11,5)
  }
  for(let j=0;j<8;j++){
    const x=-1.786+j*.519
    beam(w.body.wood,j%3?post:0x655240,lean.pos(x,1.926,1.228),lean.pos(x,2.366,-1.254),.514,.098,0)
    stand(lean)('sack',x,-.128+sin(j*3.771)*.331,j,.956)
  }
  w.body.wood.box(tar,lean,0,2.23,-.946,4.116,.123,.123)
  prop(rectangle(lean,0,0,4.352,2.046))
  onDuty(court(-34.64,-184.19),court(-37.487,-184.678),8,'watch')
  onDuty(court(-34.161,-183.103),court(-34.64,-184.19),13,'talk')
  onDuty(court(-50.89,-168.533),court(-48.193,-171.861),12,'sentry')
}

function count(w:YardWork){
  for(const path of countRails)rail(w,path,false)
  shelter(w,court(171.388,-104.021),court(167.81,-93.981))
  tallies(w,frame(court(174.888,-98.372),axis.dx,axis.dz))
  const wagon=court(180.197,-97.608),f=along(wagon,court(181.388,-89.741))
  marketCart(wagon,Math.atan2(f.dz,f.dx),1,'bundles')
  coil(w,f,-.372,1.722,-.212,1.117,hemp)
  onDuty(f.point(2.773,1.067),f.point(2.773,0),3,'tend')
  onDuty(f.point(-.183,-1.917),court(175.346,-98.13),8,'watch')
  onDuty(court(170.841,-106.961),court(169.237,-108.478),13,'watch')
  onDuty(court(169.891,-107.565),court(171.24,-106.568),12,'talk')
  handcart(w,court(156.837,-101.28),court(151.51,-100.721))
  const set=stand(axis)
  for(let i=0;i<4;i++)set('cask',151.559+i*.839,-121.916,i*.341,1.06)
  set('nested',155.424,-121.684,.62)
  set('chest',149.609,-111.966,-.423)
  set('sack',150.469,-112.194,.671)
  onDuty(court(151.19,-112.94),court(149.611,-111.854),3,'tend')
  for(const s of sides){
    const x=169.29+s*2.594
    w.body.wood.box(0x993927,axis,x,1.23,-101.861,.277,2.446,.28)
    for(let i=0;i<3;i++)w.trim.wood.box(0xebd2b2,axis,x,.797+.431*i,-101.861,.284,.138,.285)
    w.body.wood.box(tar,axis,x,2.428,-101.86,.374,.126,.374)
    sphere(w.body.wood,0xd1ad69,axis,x,2.623,-101.859,.15)
    prop(rectangle(axis,x,-101.861,.328,.333))
  }
}

export function magazines(parent:Group){
  project(parent,'Værk til Kalfatring',court(-36,-172),queen,258)
  project(parent,'Vagten ved Grevens Bastion',court(169,-107),count,258)
  promenade(crossing([-52,-142],[-54,-156],[-52,-159],[-31,-160],[-23,-158],[-19.814,-166],
    [-20.928,-174.017],[-16.768,-179.732],[-10.411,-176.57],[-11.085,-153.592],[-15,-127],
    [-25,-118],[-44.62,-125]),171,[
    {at:11,clothes:[12],pause:[83,5]},{at:42,clothes:[12,12]},{at:124,clothes:[13]}])
  promenade(crossing([124,-79],[141,-85],[158,-94],[168,-99],[169,-103],[168,-105],
    [162,-106],[156,-107],[153,-113],[156.671,-119],[157.644,-123],[162,-125],[182,-125],
    [186,-119],[185,-107],[174,-105.648],[170.341,-105.818],[169,-103.109],[168,-98],[157,-92],[131,-81]),191,[
    {at:36,clothes:[12]},{at:111,clothes:[13],pause:[57,6]},{at:162,clothes:[3]}])
}
