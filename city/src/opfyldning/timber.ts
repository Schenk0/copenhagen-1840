import {barrow} from '../carts'
import {marketCart} from '../farm'
import {benchTools,block,boards,hemp,light,line,oak,pine,tar,yaw} from '../fladen/kit'
import {random,type Frame,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {yard} from '../krudtloeb/site'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {beam} from '../timbers'
import {tree} from '../wilders/timber'
import type {YardWork} from '../wing'
import {trench} from './land'

const {PI,sin}=Math
const shelter=yard(274,101,-.173)
const stock=yard(-275,335,1.52)
const pares=yard(87,87,1.318)

// Only the upper ends of the racked planks touch. The space in the
// middle admits a draught through both ranks of green timber.
function rack(w:YardWork,f:Frame,length:number,h:number){
  const b=w.body.wood,p=f.pos,r=random(Math.round(f.x*6))
  const half=length*.5
  for(const s of sides)b.box(tar,f,0,.159,s*1.319,length,.239,.323)
  for(const x of [-half+.19,half-.19]){
    b.box(oak,f,x,.26,0,.274,.211,3.257)
    for(const s of sides)beam(b,oak,p(x,.217,s*1.427),p(x,h-.731,-s*.032),.186,.169)
  }
  b.box(oak,f,0,h-.783,0,length+.39,.228,.273)
  for(const s of sides){
    for(let x=-half+.569;x<half-.469;){
      const size=.226+.341*r()
      const a=p(x,.269,s*(1.312+r()*.13))
      const q=p(x+.228*(r()-.5),h-.773+r()*.682,s*.157)
      beam(b,[0xac845a,light,0x89664b,0x92623d,pine][Math.floor(r()*5)],a,q,size,.096,.006)
      x+=size+.061+r()*.133
    }
  }
  block(f,0,0,length,3.034)
}

function cant(w:YardWork,f:Frame,length:number,width:number,rows:number){
  const r=random(Math.round(f.z*33)),b=w.body.wood
  const diameter=.527
  for(let j=0;j<rows;j++){
    const count=width-j
    const base=.158+j*(diameter+.078)
    for(const u of [-.361,0,.361])
      b.box(tar,f,u*length,base-.054,0,.193,j?.097:.212,diameter*count+.179)
    for(let i=0;i<count;i++){
      const n=(i+.5-count/2)*diameter
      const end=(length-j*.949)*.5
      tree(b,i%2?oak:0x684d34,f,-end+.562*r(),end-r()*.89,n,base+.272,.251,.769+.157*r())
    }
  }
  block(f,0,0,length,width*diameter+.112)
}

function canvas(w:YardWork){
  const f=shelter,p=f.pos,b=w.body.wood
  const angle=(a:number,h:number,z:number)=>{
    b.post(tar,f.point(a,z),-.033,h+.16,.178,.113,9)
    const u=a*1.237,n=z*1.302
    block(f,(a+u)/2,(z+n)/2,Math.abs(a-u)+.173,Math.abs(z-n)+.217)
    line(b,hemp,p(a,h+.017,z),p(u,.238,n),.034,.095)
    b.post(oak,f.point(u,n),-.132,.523,.136,.092)
    for(let i=0;i<3;i++)b.post(hemp,f.point(a,z),h-.183+i*.054,h-.14+i*.054,.147,.147)
    return p(a,h,z)
  }
  const a=angle(-6.573,3.164,-3.63),b0=angle(5.832,2.733,-3.17)
  const c=angle(-7.431,5.163,3.245),d=angle(6.327,7.166,3.461)
  line(b,hemp,a,b0,.038,.313)
  line(b,hemp,c,d,.046,.483)
  // Two unevenly tensioned lengths of old sailcloth make one weather screen.
  const cloth=new MarketCloth()
  function interpolate(l:V,r:V,t:number):V{
    return [l[0]+(r[0]-l[0])*t,l[1]+(r[1]-l[1])*t,l[2]+(r[2]-l[2])*t]
  }
  for(const i of [0,1]){
    cloth.patch(25,21,6.7,{field:i?0xc0ad8e:0xd9c7aa,trim:0x987345,braid:.39},(t,v)=>{
      const u=(i+t)/2
      const y=sin(v*PI),x=sin(u*PI)
      const q=interpolate(interpolate(a,b0,u),interpolate(c,d,u),v)
      q[1]-=x*(.31+.183*v)+y*(.521+x*.341+.08*sin(41*u)+.033*sin(u*87-v*1.435))
      return {p:q,grain:[u*13.528,v*7.216],slack:.946*y+.883*x,hem:.311}
    })
  }
  cloth.mesh(w.body.group)
  benchTools(w,at(f,-2.62,1.68),2)
  boards(w,at(f,.279,-2.476),8.43,1.228,4)
  const set=stand(f)
  set('tub',4.548,-.173)
  set('hawser',3.634,-.615)
  set('lumber',-4.836,-.413,.134)
  barrow(f.point(2.952,2.357),yaw(f)-1.956,'cargo')
  onDuty(f.point(1.386,.641),f.point(2.411,1.562),3,'tend')
}

function piles(w:YardWork,f:Frame,length:number){
  const b=w.body.wood,p=f.pos,r=random(Math.round(f.x))
  const count=Math.ceil(length/.854)
  for(let i=0;i<=count;i++){
    const u=length*(i/count-.5),v=.031+r()*.083
    const top=.967+r()*.356+.064*sin(i*1.447)
    b.post(i%4?tar:oak,f.point(u,v),-.111,top,.157,.132,9)
    b.post(0xaa825c,f.point(u,v),top-.01,top+.011,.134,.129,9)
    if(i>0&&i<count&&i%4===0){
      beam(b,tar,p(u,top-.182,v),p(u+.19,.058,1.771),.144,.158)
      block(f,u+.09,.893,.213,1.573)
    }
  }
  for(let j=0;j<4;j++){
    const y=.116+.19*j
    for(const s of sides)b.box(j%2?oak:0x5d4431,f,s*length*.25,y,-.089,length*.5-.013,.173,.119)
  }
  b.box(tar,f,0,.867,.26,length+.334,.143,.123)
  block(f,0,.057,length+.291,.374)
}

export function harbourGround(w:YardWork){
  // Leave the line from the west path to the lifting gear open.
  cant(w,stock,28.64,8,4)
  cant(w,at(stock,3.367,7.332,-.113),19.19,7,2)
  boards(w,yard(-264,354,.046),11.51,2.468,6)
  rack(w,yard(-245,265,.381),7.688,4.36)
  const team=yard(-258,313,1.687)
  marketCart(team.point(0,0),yaw(team),2,'tubs')
  onDuty(team.point(-2.218,.137),team.point(0,.039),4,'watch')
  onDuty(team.point(-2.014,1.839),team.point(-2.032,.137),5,'talk')
  // An old retaining face and a shorter return next to the shallow water.
  piles(w,yard(-190,382.45,-3.108),31.891)
  piles(w,at(trench.f,18.212,9.864,-.206),13.432)
  barrow(trench.f.point(24.4,14.261),yaw(trench.f)+.225,'empty')
  onDuty(trench.f.point(22.861,13.835),trench.f.point(22.009,11.966),3,'stoop')
  boards(w,yard(-123,375,-.09),11.631,1.923,7)
  const set=stand(stock)
  set('hawser',10.687,-3.571)
  set('tub',11.811,-3.119)
}

export function oldField(w:YardWork){
  canvas(w)
  rack(w,pares,12.832,4.71)
  rack(w,at(pares,2.731,6.283,-.039),7.924,3.636)
  boards(w,at(pares,5.418,-5.69),9.38,1.494,6)
  benchTools(w,at(pares,-4.786,-4.618,.452),1)
  cant(w,yard(225,85,-.262),18.423,6,3)
  boards(w,yard(263,237,.218),11.38,1.776,7)
  rack(w,yard(277,159,-.311),9.83,4.081)
  const f=yard(293,168,.381)
  barrow(f.point(0,0),yaw(f),'empty')
  onDuty(f.point(-1.783,.462),f.point(.32,.11),4,'tend')
  cant(w,yard(360,202,.387),14.127,5,3)
}
