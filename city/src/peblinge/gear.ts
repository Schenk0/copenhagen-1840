import {turn} from '../faelled/site'
import type {Yard} from '../faelled/yard'
import type {Frame,P,V} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {deck,hawser,shed} from './site'

const {sin,cos,PI}=Math
const flax=0xceb178,hemp=0xb08a58,oak=0x92623a,tar=0x4f3726,ash=0xb48651,iron=0x433830

// Interpolate the run in the plane of the wall. Both rails taper towards
// the head. Extend the rungs through their mortises to catch the light.
function ladder({body,trim}:Yard,f:Frame,a:P,b:P,foot:number,head:number,rungs:number){
  const u=b[0]-a[0],h=b[1]-a[1]
  const l=Math.hypot(u,h)
  const p=(t:number,s:number,d=0)=>{
    const w=s*(.247-.041*t)
    return f.pos(a[0]+u*t-h*w/l,a[1]+h*t+u*w/l,foot+(head-foot)*t+d)
  }
  for(const s of sides){
    beam(body.wood,ash,p(0,s),p(1,s),.069,.065,.009)
    for(const t of [.038,.971]){
      beam(trim.iron,iron,p(t-.008,s),p(t+.008,s),.075,.072,.004)
    }
  }
  for(let i=0;i<rungs;i++){
    const t=(i+.617)/(rungs+.216)
    rod(body.wood,i%3?oak:ash,p(t,-1.126),p(t,1.126),.022,7)
    if(i===1||i===rungs-2)for(const s of sides){
      for(const dt of [-.011,0,.011]){
        const v=t+dt
        rod(trim.wood,flax,p(v,s*.86,.036),p(v,s*1.151,-.032),.009,5)
      }
    }
  }
}

function coil({body,trim}:Yard,f:Frame,u:number,h:number,n:number,size:number){
  const p=f.pos
  rod(body.wood,oak,p(u,h,n-.079),p(u,h+.02,n+.194),.028,7)
  body.iron.box(iron,f,u,h+.023,n+.178,.076,.084,.033)
  const r=size*.297
  for(let i=0;i<6;i++){
    const point=(t:number):V=>{
      const a=2*PI*t
      const x=u+(r-.012*i)*sin(a)*(1-.452*cos(a))+.013*sin(2*a+.271*i)
      const y=h+.043-(size*.5-.013*i)*(1-cos(a))
      return p(x,y,n+.033+i*.022+.046*sin(a+i*.33))
    }
    const b=i%2?trim.wood:body.wood
    for(let k=0;k<19;k++)rod(b,i%2?hemp:flax,point(k/19),point((k+1)/19),.0154,5)
  }
  for(let j=0;j<4;j++)rod(trim.wood,oak,p(u-r*.61,h-.053-j*.015,n+.159),p(u+r*.61,h-.053-j*.015,n+.159),.008,5)
  const end=(t:number)=>p(u+r*.47+.097*sin(t*4.29),h-t*size*1.12,n+.189+.082*t)
  for(let i=0;i<10;i++)rod(trim.wood,hemp,end(i/10),end((i+1)/10),.014,5)
}

function rescueLines(w:Yard){
  const {body,trim}=w
  const put=dress(shed)
  const wall=turn(shed,-2.841,-1.9,-PI/2)
  put('hawser',hawser.x,hawser.y,hawser.n,hawser.turn,hawser.scale)
  put('lantern',-2.513,.983,-1.238,.274,.866)
  put('pail',-2.512,.307,-1.619,-.821,.86)
  put('bundle',-2.527,.305,-2.492,1.842,.903)
  put('knife',-2.322,.986,-1.662,-.713)
  body.wood.box(oak,wall,0,2.191,.094,3.682,.127,.146)
  for(const u of [-1.257,1.262])coil(w,wall,u,2.185,.161,u>0?.852:.917)

  const rear=turn(shed,0,-3.638,0)
  body.wood.box(tar,rear,-1.784,2.103,.008,2.216,.099,.098)
  coil(w,rear,-1.167,2.119,.081,.87)
  coil(w,rear,-1.874,2.119,.081,.649)
  body.wood.box(tar,shed,0,2.686,-3.011,5.712,.061,.353)
  ladder(w,shed,[-2.68,2.993],[2.67,2.952],-2.988,-2.988,16)
}

// A pole with a forged return hook is racked beside the short ladder.
// An unrolled length of cloth catches a little air at the open back.
function poles(w:Yard){
  const {body,trim,cloth}=w
  const wall=turn(shed,2.831,-1.9,PI/2)
  const p=wall.pos
  for(const y of [.226,1.51])body.wood.box(tar,wall,0,y,.102,2.865,.093,.174)
  body.wood.box(oak,wall,0,.149,.27,2.811,.152,.511)
  ladder(w,wall,[.844,.225],[.524,2.551],.514,.221,7)
  for(const i of [0,1,2]){
    const x=-1.173+i*.193,n=.31+.057*(i%2),h=2.302+i*.137
    const a=x+.114
    rod(body.wood,i===1?ash:oak,p(x,.183,n),p(a,h,n),.031,8)
    rod(body.iron,iron,p(a-.003,h-.095,n),p(a+.004,h+.086,n),.033,7)
    rod(body.iron,iron,p(a,h+.072,n),p(a,h+.223,n),.013,6)
    rod(body.iron,iron,p(a,h+.091,n),p(a+.118,h+.064,n),.013,6)
    rod(body.iron,iron,p(a+.118,h+.064,n),p(a+.127,h-.048,n),.013,6)
    for(let j=0;j<4;j++){
      const y=1.114+.021*j
      rod(trim.wood,flax,p(x+.047,y,n),p(x+.05,y+.018,n),.037,8)
    }
  }
  for(const x of [-1.339,-.393]){
    rod(trim.iron,iron,p(x,1.498,0),p(x,1.498,.454),.012,6)
  }
  rod(trim.iron,iron,p(-1.34,1.498,.457),p(-.386,1.498,.457),.014,6)
  const rack=turn(shed,2.191,-3.621,0)
  rod(body.wood,ash,rack.pos(-.541,2.028,.24),rack.pos(.532,2.028,.24),.029,8)
  for(const t of sides){
    rod(trim.iron,iron,rack.pos(t*.463,2.028,0),rack.pos(t*.463,2.028,.27),.017,6)
    ring(trim.iron,iron,rack,t*.453,2.028,.253,.046,.006,0,9)
  }
  cloth.patch(18,9,.712,{field:0xd9cdae,trim:0x904934,braid:0},(u,v)=>{
    const n=.283+.043*sin(u*24.4)*(.183+v)+v*.048
    const h=2.051-.912*v-.135*sin(u*PI)*v
    return {p:rack.pos((u-.5)*.712,h,n),grain:[u*.712,v*.967],slack:.29*v,hem:1-v}
  })
  dress(shed)('hawser',2.219,deck,-3.219,.071,.543)
}

export function equipment(w:Yard){
  rescueLines(w)
  poles(w)
}
