import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {texture} from '../surfaces'
import {sphere,turnings} from '../trinity/carving'
import resurrection from '../../assets/latin/lund-opstandelsen.jpg'
import {type Chapel,brass,cream,dark,gilt,ivory,rake} from './craft'
import {altar,choirFloor,side} from './petriSite'
import {tau} from './site'

const darkOak=0x503b28,blackwood=0x352a22
const frame=side(altar,0,0,1)
const dais=choirFloor+.318

// Acanthus leaves and volutes are repeated on a turned bell. The altar
// columns are fluted and gilded. The portal pair are plain sandstone.
export function composite(w:Chapel,f:Frame,x:number,n:number,low:number,high:number,r:number,stone?:number){
  const {body,trim,fine}=w
  const b=stone?body.stone:body.wood
  const ornament=stone?trim.stone:trim.iron
  const colour=stone??0x6a4830,leaf=stone??0xe2b86e
  const foot=low+1.031*r,neck=high-1.812*r
  b.box(colour,f,x,low+.137*r,n,r*2.519,.274*r,r*2.519)
  const base:P[]=[[.265,1.283],[.467,1.197],[.518,1.067],[.694,1.032],[.796,1.189],[.933,1.162],[1.038,1]]
  turnings(b,colour,f,x,n,base.map(([y,d])=>[low+y*r,d*r]),20)
  b.post(colour,f.point(x,n),foot-.029,neck+.044,r,r*.872,24)
  if(!stone){
    for(let i=0;i<16;i++){
      const a=i*tau/16
      const pt=(h:number,radius:number)=>f.pos(x+r*radius*Math.cos(a),h,n+r*radius*Math.sin(a))
      rod(fine.iron,brass,pt(foot,.995),pt(neck,.876),r*.043,5)
    }
  }
  const cap:P[]=[[-.16,.913],[.018,1.004],[.177,.942],[.844,1.015],[1.335,1.236],[1.477,1.226]]
  turnings(ornament,leaf,f,x,n,cap.map(([y,d])=>[neck+y*r,d*r]),18)
  b.box(colour,f,x,high-.19*r,n,r*2.727,r*.385,r*2.711)
  b.box(colour,f,x,high-.061*r,n,r*2.96,r*.145,r*2.957)
  for(let i=0;i<10;i++){
    const a=i*tau/10
    const p=(u:number,h:number,d:number)=>f.pos(x+r*(d*Math.cos(a)-u*Math.sin(a)),neck+h*r,n+r*(d*Math.sin(a)+u*Math.cos(a)))
    for(const s of sides){
      const edge=p(.259*s,.557,1.213),tip=p(0,.957,1.366)
      ornament.tri(leaf,p(0,.147,.926),edge,p(0,.624,1.319))
      ornament.tri(leaf,tip,p(0,.624,1.319),edge)
    }
  }
  for(const s of sides){
    const u=x+1.117*s*r
    sphere(ornament,leaf,f,u,neck+1.082*r,n+1.14*r,.351*r,9)
    sphere(fine.stone,stone??0xaf8450,f,u,neck+1.082*r,n+1.411*r,.196*r,7)
  }
}

function painting(w:Chapel){
  const width=2.118,high=width*1.3125,y=2.444
  const mat=new MeshStandardMaterial({
    map:texture(resurrection,true),side:DoubleSide,roughness:.648,
  })
  // The archival image includes the two spandrels above the painted
  // canvas. Sample the curve in the reproduction and leave them out.
  const b=new Batch(),p=(u:number,v:number,z=.239)=>frame.pos(width*(.5-u),y+high*v,z)
  const arch=(u:number)=>.336+.666*Math.sqrt(1-((u-.5)/.617)**2)
  const count=38
  for(let i=0;i<count;i++){
    const a=i/count,d=(i+1)/count,h=arch(a),k=arch(d)
    b.tri(0x775548,p(a,0),p(a,h),p(d,0),[a,0],[a,h],[d,0])
    b.tri(0x775548,p(d,0),p(a,h),p(d,k),[d,0],[a,h],[d,k])
    for(const [z,r] of [[.249,.063],[.303,.017]]){
      rod(w.trim.iron,r>.02?brass:gilt,p(a,h,z),p(d,k,z),r,6)
    }
  }
  for(const u of [0,1])rod(w.trim.iron,brass,p(u,0,.244),p(u,arch(u),.244),.063)
  const canvas=b.mesh(w.body.group,mat)
  if(canvas)canvas.name='J. L. Lund · Opstandelsen'
}

function communion(w:Chapel){
  const {body,trim,fine}=w,p=frame.pos
  const depth=3.383,y=dais
  for(const [r,h] of [[.237,.147],[0,.318]]){
    body.wood.box(0x623720,frame,0,choirFloor+h*.5,depth*.5-.124,5.336+r*2,h,depth+.582+r)
    trim.wood.box(blackwood,frame,0,choirFloor+h-.036,depth+.181+r*.5,5.383+2*r,.074,.119)
  }
  for(const s of sides){
    const x=1.583*s
    body.wood.box(blackwood,frame,x,y+.743,0,.812,1.486,.917)
    raised(trim.wood,darkOak,frame,x,y+.728,.459,.698,1.198,.07,.045)
  }
  body.wood.box(0x421a15,frame,0,y+.524,.594,2.351,1.047,1.092)
  const lining=body.get('whitewash')
  lining.box(ivory,frame,0,y+1.099,.59,2.488,.133,1.177)
  lining.box(0xe5ddd0,frame,0,y+.961,1.169,2.494,.242,.051)
  for(let i=-23;i<=23;i++){
    const x=i*.052
    fine.stone.tri(i%2?ivory:cream,p(x-.026,y+.853,1.168),p(x,y+.777,1.193),p(x+.026,y+.853,1.168))
  }
  body.wood.box(0x622b26,frame,0,y+.608,1.202,.68,1.082,.054)
  for(const s of sides)trim.iron.box(brass,frame,s*.298,y+.633,1.242,.023,.995,.017)
  trim.iron.box(gilt,frame,0,y+.688,1.242,.037,.531,.023)
  trim.iron.box(gilt,frame,0,y+.784,1.244,.323,.037,.02)
  for(const s of sides){
    const x=.826*s,n=.837
    const foot=y+1.153
    turnings(trim.iron,brass,frame,x,n,[[foot,.141],[foot+.097,.129],[foot+.131,.048],[foot+.332,.09],[foot+.423,.042],[foot+.561,.108],[foot+.649,.116]],14)
    body.stone.post(ivory,frame.point(x,n),foot+.597,foot+1.259,.043,.039,10)
    fine.iron.post(dark,frame.point(x,n),foot+1.259,foot+1.291,.006,.003,6)
    const b=p(0,y+1.194,.993),d=p(s*.313,y+1.224,.974),top=p(0,y+1.339,.619)
    trim.stone.quad(ivory,b,top,p(s*.293,y+1.362,.641),d)
    rod(trim.wood,0x714734,b,d,.022)
  }
  const z=depth-.227
  for(const s of sides){
    const edge=s*2.553
    const side=s*.673
    for(const [a,d] of [[p(side,y+.563,z),p(edge,y+.563,z)],[p(edge,y+.563,z),p(edge,y+.563,.317)]]){
      rod(body.wood,darkOak,a,d,.049,8)
    }
    for(let j=0;j<=4;j++){
      const u=side+(edge-side)*j/4
      for(const [x,n] of [[u,z],[edge,.354+j*.561]]){
        trim.iron.post(brass,frame.point(x,n),y,y+.573,.023,.026,7)
        sphere(trim.iron,gilt,frame,x,y+.288,n,.063,7)
        trim.iron.post(0xb1884a,frame.point(x,n),y,y+.082,.071,.036,7)
      }
    }
  }
}

export function reredos(w:Chapel){
  const {body,trim,fine}=w
  painting(w)
  communion(w)
  const timber=body.wood
  const y=5.567
  const p=frame.pos
  timber.box(darkOak,frame,0,(y+1.583)*.5,-.191,4.087,y-1.583,.822)
  timber.box(blackwood,frame,0,y+.35,0,4.448,.792,1.037)
  for(const s of sides){
    for(const x of [1.341,1.957])composite(w,frame,s*x,x>1.5?.24:.493,2.267,y+.032,.163)
    trim.iron.box(brass,frame,s*1.134,3.763,.239,.031,3.063,.052)
  }
  for(const h of [2.229,y+.061,y+.348,y+.689]){
    trim.iron.box(gilt,frame,0,h,.531,4.439,.031,.072)
    trim.wood.box(dark,frame,0,h-.049,.498,4.542,.061,.118)
  }
  const ped=y+.794,edge=2.527,peak=7.283
  course(timber,darkOak,frame,-edge,edge,ped,[[-.141,-.308],[-.177,.58],[-.083,.69],[.011,.749],[.106,.738],[.141,.186]])
  timber.tri(blackwood,p(-edge,ped,.58),p(0,peak,.58),p(edge,ped,.58))
  for(const s of sides){
    const a:P=[s*edge,ped],d:P=[0,peak]
    const b=s<0?a:d,v=s<0?d:a
    rake(timber,darkOak,frame,b,v,[[.036,-.516],[.036,.582],[.076,.657],[.083,.71],[.139,.769],[.211,.769],[.211,.077]])
    for(const h of [.029,.193])rod(trim.iron,gilt,p(a[0],ped+h,.777),p(0,peak+h,.777),.023)
  }
  for(let i=0;i<=24;i++){
    const x=(i-12)/12
    const r=2.951-(i%2?.483:.183)-.724*Math.abs(x)
    const a=x*1.043
    const light=(d:number,q:number)=>p(d*Math.sin(a+q),peak-.417+d*Math.cos(a+q),-.204)
    const u=light(.168,0),v=light(r,0)
    for(const s of sides){
      const point=light(.617*r,.039*s)
      fine.iron.tri(s>0?gilt:brass,u,point,v)
    }
  }
}
