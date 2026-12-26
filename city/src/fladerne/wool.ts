import {spinningWheel} from '../backyards/domesticMotion'
import {barrow} from '../carts'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {angle,green,iron,linen,oak,pine,rails,red,tar,thatch} from '../udenfor/rural'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {sheep as f,wash} from './site'

const {sin,PI}=Math

// Lower slatted gables keep the wind off the sorting tables. A clear
// opening through the middle leads straight on to the meadow.
function shed(w:YardWork){
  const {body,trim}=w,p=f.pos,b=body.wood
  const half=6.654,depth=3.033,height=2.932
  thatch(w,f,half,depth,height,2.911)
  contact(f,0,0,13.899,6.771)
  for(const d of sides)b.box(tar,f,0,height-.283,d*depth,13.512,.209,.223)
  for(const s of sides){
    const x=half*s
    for(let i=0;i<27;i++){
      const n=(i-13)*.227
      const h=height-.221-.061*sin(i*3.1)
      b.box(i%3?oak:tar,f,x,h/2,n,.103,h,.176)
    }
    for(const high of [.283,1.822])b.box(tar,f,x-s*.11,high,0,.117,.161,6.228)
    b.box(linen,f,4.413*s,.797,-depth,4.414,1.409,.141)
    for(const high of [.192,1.489])b.box(tar,f,4.431*s,high,-depth+.073,4.417,.141,.118)
    for(let k=-8;k<=8;k++)trim.wood.box(0x5c3122,f,4.41*s+.247*k,.822,-depth+.082,.013,1.177,.016)
    for(const a of [s*2.218,x]){
      b.box(oak,f,a,height-.27,0,.238,.205,6.748)
      for(const d of sides){
        const n=d*depth
        b.box(tar,f,a,height/2,n,.182,height,.199)
        body.stone.box(0x6a645b,f,a,.136,n,.377,.294,.423)
        beam(b,tar,p(a,1.773,n),p(a,height-.244,d*1.947),.154,.167)
        beam(b,oak,p(a,height-.334,n),p(a,height+2.641,0),.128,.197)
        if(a!==x)prop(box(f,a,n,.292,.293))
      }
    }
    beam(b,pine,p(2.162*s,1.784,depth),p(3.233*s,height-.327,depth),.144,.171)
    b.box(red,f,4.412*s,2.447,depth,4.693,.163,.241)
    b.box(linen,f,4.412*s,2.616,depth,4.593,.136,.261)
    for(let i=0;i<3;i++)dress(f)('towel',s*4.642,1.061,8.917+i*1.082,PI/2,
      [.87,.714,.914],0,0,[0xdbcdae,0xbd9866,0xe1d7c3][i])
    dress(f)('lantern',2.219*s,1.591,depth+.34,0,.807)
    rod(trim.iron,iron,p(2.219*s,2.226,depth),p(2.219*s,2.214,depth+.357),.027)
  }
}

function fleece(w:YardWork,q:Frame,x:number,h:number,n:number,k:number,tint:number){
  const seed=random(Math.floor(1314*x+6793))
  const b=w.trim.get('chips')
  sphere(w.body.get('chips'),tint,q,x,h+.126*k,n,.289*k,9,.177*k)
  for(let i=0;i<18;i++){
    const u=(seed()-.5)*.484*k,v=(seed()-.5)*.421*k
    const y=h+(.244+.069*seed())*k-.423*(Math.abs(u)+Math.abs(v))
    sphere(b,i%2?tint:0xd9cdb5,q,x+u,y,n+v,k*(.074+.059*seed()),5)
  }
}

function winding(w:YardWork){
  const {body,trim}=w,q=at(f,3.376,.881,-.127),p=q.pos
  spinningWheel(trim,q,0,.761,0,2.11)
  const b=body.wood
  b.box(green,q,.606,.168,0,1.804,.154,.416)
  for(const d of sides){
    for(const x of [-.126,1.225])rod(b,oak,p(x,.153,.14*d),p(x,.012,.279*d),.064)
    rod(trim.wood,tar,p(.167,.761+d*.413,.044),p(1.122,.834+.142*d,.044),.012,4)
  }
  b.box(oak,q,0,.509,-.148,.091,.712,.091)
  rod(b,tar,p(0,.761,-.179),p(0,.761,.094),.052)
  b.box(pine,q,1.124,.564,.017,.127,.748,.153)
  rod(b,oak,p(1.122,.829,-.181),p(1.122,.829,.288),.157)
  rod(body.get('chips'),linen,p(1.122,.829,.059),p(1.122,.829,.239),.134)
  rod(b,tar,p(.787,.154,-.118),p(.787,1.621,-.118),.029)
  turnings(body.get('chips'),0xe4d8c6,q,.787,-.118,[[1.101,.031],[1.194,.118],[1.375,.15],[1.566,.082],[1.647,0]],8)
  rod(trim.wood,linen,p(.787,1.221,-.018),p(1.122,.828,.212),.011)
  prop(box(q,.607,0,1.827,.618))
  onDuty(q.point(1.074,-.788),q.point(1.115,-.134),9,'tend')
  onDuty(q.point(2.483,.467),q.point(1.314,-.287),7,'talk')
}

export function clip(w:YardWork){
  shed(w)
  winding(w)
  const put=dress(f),set=stand(f)
  put('table',-4.137,.022,.197,0,[2.493,1,1.487])
  prop(box(f,-4.137,.197,2.926,1.096))
  for(let i=0;i<7;i++){
    const x=-5.084+(i%3)*.527
    fleece(w,f,x,.821+(i>5?.293:0),i<3?.379:.019,1.104,i%3?0xe3d6c1:0x9b816a)
  }
  const p=f.pos
  for(const d of sides){
    beam(w.trim.iron,iron,p(-3.544,.869,.517),p(-2.872,.849,.502+.081*d),.023,.047)
    beam(w.trim.iron,iron,p(-3.547,.869,.52),p(-3.904,.879,.52-.115*d),.021,.029)
  }
  onDuty(f.point(-4.701,-.716),f.point(-4.656,.134),11,'tend')
  onDuty(f.point(-3.116,1.24),f.point(-3.134,.677),3,'watch')
  set('hamper',-5.727,2.123,.337,1.6)
  set('stool',-5.496,-2.116)
  set('barrelBasket',-4.816,1.473)
  fleece(w,f,-4.821,.449,1.473,.98,0xe1d6c4)
  for(let j=0;j<4;j++)set('sack',2.822+j*.849,-2.219,.23*j,1.135)
  const cart=at(f,-8.495,-.414,-1.621)
  barrow(cart.point(0,0),angle(cart),'empty')
  for(let j=0;j<5;j++)fleece(w,cart,-.616+.311*j,.764,.26*sin(j*4.363),1.661,0xddcdb7)
  onDuty(cart.point(-.313,1.229),cart.point(-.256,.43),4,'stoop')
  for(const s of sides)rails(w,at(f,4.662*s,10.392,PI/2),7.698,.948)
  onDuty(f.point(-3.723,12.342),f.point(-3.428,17.114),19,'watch')
  onDuty(f.point(-5.537,10.543),f.point(-4.651,10.74),3,'tend')
}

export function rinsing(w:YardWork){
  const f=at(wash,-3.75,1.51),put=stand(f),p=f.pos
  for(let j=0;j<3;j++){
    const x=(j-1)*1.186
    put('washTub',x,-.244,.143*j,.936)
    for(let i=-1;i<=1;i++)fleece(w,f,x+i*.163,.254,-.263+.117*sin(i*2),.762,0xd7c9b0)
  }
  for(const s of sides){
    const u=s*2.117
    w.body.wood.post(oak,f.point(u,-1.911),-.114,1.374,.087,.07)
    prop(box(f,u,-1.911,.196,.183))
  }
  rod(w.body.wood,pine,p(-2.489,1.253,-1.911),p(2.481,1.253,-1.911),.087)
  for(let i=-1;i<=1;i++)dress(f)('towel',i*1.206,1.343,-1.884,.036*i,1.145)
  put('waterPail',-2.513,.573)
  put('pail',-2.871,1.073,.337)
  onDuty(f.point(-1.11,.662),f.point(-1.112,-.118),7,'stoop')
  onDuty(f.point(.173,.818),f.point(.1,-.221),4,'tend')
  onDuty(f.point(2.35,.711),f.point(1.09,.892),11,'talk')
}
