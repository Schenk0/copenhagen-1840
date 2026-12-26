import {barrow} from '../carts'
import {box,pile} from '../gammelholm/layout'
import {contact,iron,oak,pine,store,tar} from '../gammelholm/timber'
import {frame,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {stand} from '../placement'
import {beam} from '../timbers'
import {pt} from '../toejhus/site'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {yard} from './site'

const {sin,PI}=Math
const black=0x332a23,rust=0x963c2b

// A small boat turned over for work. The stems rise towards the keel
// in the middle, each lap projecting just beyond the strake below.
function skiff({body,trim}:YardWork,f:Frame){
  const p=f.pos
  contact(f,0,0,9.521,2.833)
  prop(box(f,0,0,8.611,2.189))
  const place=stand(f),put=dress(f)
  for(const s of sides){
    const x=s*2.664
    body.wood.box(tar,f,x,.55,0,.224,.181,2.493)
    for(const t of sides){
      beam(body.wood,oak,p(x,.026,t*1.059),p(x,.576,t*.784),.164,.183)
      rod(trim.iron,iron,p(x-.157,.518,t*.816),p(x+.157,.518,t*.816),.052)
    }
  }
  const station=(j:number)=>{
    const u=j/20,t=u*2-1
    const width=1.154*(1-.437*t*t-.536*u**8)
    const lift=.751-.217*t*t-.071*u**11
    return (s:number,v:number,over=0)=>p(-4.463+8.926*u-v*v*(.591*t+.147),
      lift+.883*v,width*s*(1-v**2.677*.963+over))
  }
  for(let i=0;i<20;i++){
    const a=station(i),b=station(i+1)
    for(const s of sides){
      for(let j=0;j<8;j++){
        const d=j/8,v=d+.125
        const c=j<1?black:j===1?rust:j===2?0xc0935d:j>=6&&i>8?tar:j%2?0x8c5c37:0x75452c
        body.wood.quad(c,a(s,d),b(s,d),b(s,v,.019),a(s,v,.019))
        trim.wood.quad(black,a(s,v,.019),b(s,v,.019),b(s,v),a(s,v))
      }
      beam(body.wood,tar,a(s,0),b(s,0),.084,.093)
    }
    beam(body.wood,black,a(0,1),b(0,1),.124,.143)
  }
  for(const end of [0,20]){
    const v=station(end)
    for(let i=0;i<8;i++){
      const a=i/8,b=a+.125
      body.wood.quad(i%2?tar:oak,v(-1,a),v(-1,b),v(1,b),v(1,a))
      beam(trim.wood,tar,v(0,a),v(0,b),.082,.071)
    }
  }
  for(let i=0;i<4;i++){
    const n=-2.468+.117*i
    rod(body.wood,pine,p(1.412,.079,n),p(4.442,.159,n),.039,6)
    beam(body.wood,oak,p(4.391,.153,n),p(5.041,.166,n),.088,.044)
  }
  place('hawser',-4.39,1.644,.278)
  place('case',-2.484,2.121,-.082)
  put('axe',-2.456,.359,2.123,.133,.76)
  place('pail',1.331,-1.578)
  place('cask',-3.451,-1.617)
  place('stool',1.488,2.291)
  onDuty(f.point(-.288,-1.613),f.point(-.436,-.279),4,'tend')
  onDuty(f.point(1.631,-2.131),f.point(1.389,-1.484),1,'stoop')
  onDuty(f.point(-.598,1.568),f.point(-.603,.547),3,'tend')
  onDuty(f.point(3.21,1.529),f.point(2.439,1.432),5,'talk')
  onDuty(f.point(2.338,1.633),f.point(3.21,1.529),4,'watch')
}

function ensign({body,trim}:YardWork){
  const a=pt(36.677,155.191)
  const f=frame(a,.954,-.3),p=f.pos
  prop(box(f,0,0,.443,.443))
  body.wood.post(0x9e7756,a,0,10.429,.178,.068,10)
  for(const h of [.427,1.534,10.25])body.iron.post(iron,a,h,h+.101,h>5?.096:.183)
  sphere(trim.iron,0xd1a561,f,0,10.452,0,.111)
  rod(trim.wood,0xb49675,p(-.196,1.478,0),p(-.098,10.278,0),.014)
  const cloth=new MarketCloth()
  for(const [x,w] of [[0,3],[3,1],[4,5],[9,4]])for(const [y,h] of [[0,3],[3,1],[4,3]]){
    const c=x===3||y===3?0xeee4cd:0xa73127
    if(x===9&&y===3)continue
    cloth.patch(9,7,w*.281,{field:c,trim:c,braid:0},(u,v)=>{
      const d=(x+u*w)/13
      const t=y+h*v
      const z=x<9?t:t*(1-u)+(y===0?0:7)*u
      const slack=sin(10.47*d+.47*z)*d
      return {p:p(.084+3.621*d,10.218-.282*z-.496*d-.092*slack,.318*slack),
        grain:[d*3.621,z*.282],slack:2.193*d,hem:.342}
    })
  }
  cloth.mesh(body.group)
}

function arms({body,trim}:YardWork,f:Frame){
  const p=f.pos
  prop(box(f,0,0,4.783,1.178))
  contact(f,0,0,5.206,1.593)
  body.wood.box(tar,f,0,.188,0,4.717,.131,.814)
  body.wood.box(oak,f,0,1.161,0,4.728,.123,.144)
  for(const s of sides){
    for(const t of sides)
      beam(body.wood,oak,p(2.254*s,0,.565*t),p(2.254*s,1.349,.023*t),.124,.143)
    for(let i=-5;i<=5;i++){
      const x=.386*i+.068*s
      beam(body.wood,0x71412b,p(x,.227,.389*s),p(x,1.42,.022*s),.052,.124,.019)
      rod(body.iron,iron,p(x,.753,.229*s),p(x,1.795,-.038*s),.026,7)
      rod(trim.iron,0xc0ad83,p(x,.897,.181*s),p(x,.923,.176*s),.059)
    }
  }
}

export function harbour(w:YardWork){
  skiff(w,yard(45.431,170.746,.217))
  ensign(w)
  arms(w,yard(36.012,145.139,PI/2))
  arms(w,yard(38.736,145.169,PI/2))
  tally(yard(35.926,151.814,-.471))
  const muster=yard(35.131,149.772)
  const put=stand(muster)
  put('chest',-.613,1.287,.36)
  put('cask',-1.11,4.122)
  put('case',-1.103,4.938,-.208)
  for(const a of [
    pile(yard(88.11,125.368),0,0,8.854,2.274,2.269),
    pile(yard(87.263,129.969),0,0,10.968,2.317,1.481),
    pile(yard(88.189,155.463,.194),0,0,13.119,2.042,2.642,true),
    pile(yard(89.561,151.669,.194),0,0,11.331,2.118,1.716),
    pile(yard(64.276,173.342,.233),0,0,8.891,2.516,1.989)
  ]){
    store(w,a)
    prop(a.bounds)
  }
  const wood=yard(88.062,141.997,-.164)
  barrow(wood.point(-2.234,.117),Math.atan2(wood.dz,wood.dx),'cargo')
  stand(wood)('cask',3.142,-.497)
  stand(wood)('case',2.441,-.069,-.482)
  onDuty(wood.point(-2.111,1.364),wood.point(-1.881,0),1,'tend')
  onDuty(wood.point(2.914,.966),wood.point(.466,1.367),4,'watch')
}
