import {barrow} from '../carts'
import {boards,hands,hemp,iron,line,oak,pine,tar,truss,yaw} from '../fladen/kit'
import {frame,random} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {scoop} from './ladder'
import {bank,bench,hull,ties} from './plan'

const {sin,cos,PI}=Math

function warp({body,trim}:YardWork,x:number,starboard:boolean){
  const n=.219,y=.514,p=bank.pos
  body.wood.post(tar,bank.point(x,n),-.073,.883,.203,.171,10)
  trim.iron.post(iron,bank.point(x,n),.656,.751,.191,.191,10)
  let a=p(x,y,n-.21)
  for(let i=1;i<=29;i++){
    const u=i*.2*PI
    const d=p(x+.211*sin(u),y-i*.007,n-.211*cos(u))
    rod(trim.wood,hemp,a,d,.033,5)
    a=d
  }
  const end=starboard? hull.pos(8.457,.353,3.396):hull.pos(-7.147,.379,2.788)
  line(body.wood,hemp,p(x,y,n-.21),end,.042,.163,10)
  groundContact(bank.point(x,n),yaw(bank),.69,.67)
}

function pennant({body}:YardWork){
  const q=hull.point(-7.739,-1.62)
  const p=frame(q,.916,-.401).pos
  body.wood.post(pine,q,-.086,6.392,.083,.045)
  body.wood.post(tar,q,6.343,6.452,.082,.062)
  const cloth=new MarketCloth(),size=2.461
  for(const [l,r] of [[0,.166],[.166,.218],[.218,1]]){
    for(const [a,b] of [[0,.4],[.4,.6],[.6,1]]){
      const c=l===.166||a===.4&&r<1?0xf0dfbb:0x9b3730
      cloth.patch(Math.ceil((r-l)*18),2,size,{field:c,trim:c,braid:0},(i,j)=>{
        const t=l+i*(r-l),u=a+j*(b-a)
        const h=5.963-.467*t+.672*(.5-u)*(1-.957*t)
        return {p:p(.049+t*size,h,t*.128*sin(9*t+u)),grain:[t*size,u*.67],hem:.223,slack:2.141*t}
      })
    }
  }
  cloth.mesh(body.group)
}

function shovels(w:YardWork){
  const b=w.body.wood,f=bench,{put,man,set}=hands(f)
  for(const s of sides)truss(w,f,s*1.649,1.405,.813)
  for(let i=-1;i<=1;i++)b.box(pine,f,0,.869,.449*i,4.117,.114,.438)
  for(const x of [-1.671,-1.096,-.522,.12])scoop(w.trim.wood,f,x,.977)
  put('saw',1.551,.93,.367,.18)
  put('axe',1.313,.93,-.161,-.447)
  put('board',.983,.93,.433,-.155,.562)
  set('pail',-2.441,.531)
  set('cask',-2.842,-.321)
  man(.277,1.093,.138,.166,3)
  man(-1.26,-1.163,-1.427,-.4,4,'watch')
  groundContact(f.point(0,0),yaw(f),4.353,1.461)
}

export function shore(w:YardWork){
  const f=bank,p=f.pos,b=w.body.wood
  const rng=random(1832)
  // The waterfront itself stays continuous. Fender piles, pale end grain
  // and a low rubbing strake give the quay a readable edge at eye level.
  for(let i=-13;i<=13;i++){
    const x=i*2.087
    const h=.117+.194*rng()
    const n=-.217-.097*rng()
    beam(b,tar,p(x,-1.794,n),p(x,h,n),.239,.246,.017,f)
    b.box(oak,f,x,h+.013,n,.217,.024,.223)
    w.trim.iron.box(iron,f,x,h-.067,n,.261,.057,.27)
    if(i<13)b.box(i%2?tar:oak,f,x+1.0435,-.182,-.397,2.081,.213,.133)
    if(i%3===0)rod(w.trim.iron,iron,p(x,-.182,-.467),p(x,-.182,-.514),.046,6)
  }
  for(const x of ties)warp(w,x,x>0)
  pennant(w)
  shovels(w)
  boards(w,at(f,-25.148,3.963,.021),8.261,2.038,4)
  boards(w,at(f,19.918,7.218,.203),7.51,1.954,3)
  const {set,man}=hands(f)
  set('cask',-19.897,4.637)
  set('hawser',-18.609,4.862,.231)
  set('hawser',-10.931,.911,.066)
  set('pail',-9.853,1.077)
  set('cask',16.277,2.861)
  set('hawser',15.74,1.537,.418)
  man(-9.629,1.753,-4.88,-4.014,5,'watch')
  set('cask',-11.834,4.323,.211)
  set('cask',-12.553,4.859,-.118)
  set('hawser',-10.944,4.962,.584)
  barrow(f.point(18.64,11.882),yaw(f)-.475,'empty')
}
