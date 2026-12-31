import type {V} from '../geometry'
import {contact,iron,oak,pine,rope,tar} from '../gammelholm/timber'
import {sides} from '../mason'
import {rod} from '../moulding'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {launch as f} from './signals'

// Harboe gives 30 Danish feet by 9 feet 3 inches for this pulling boat.
// A square transom aft and a fine entry forward give different sections
// at the two ends. Keep the seam shared with the shipwright's iron.
const foot=.31385,half=15*foot,r=4.625*foot
const p=f.pos
const {cos,sin,PI}=Math
const black=0x342c28,red=0x813e2d,green=0x394b44
const paint=[0x644938,0x76513a,0x705038,0x845d41,0x966746,0x8e5e3d,green,0xc8ae77,green]
const edge=1.547
export function skin(x:number,t:number,s:number,depth=0){
  const u=x/half,v=u*u
  const spread=u<0?1-.459*v:Math.max(.009,1-v)**.741
  const keel=.527+.138*v+.193*v*v+.085*u
  const side=(r*spread-depth)*sin(t*edge)
  const h=keel+(1.335+.096*u+.107*v)*(1-cos(t*edge))+depth*cos(t*edge)
  return p(x,h,s*side)
}
function hull({body,trim}:YardWork){
  const b=body.wood
  const steps=26
  for(let i=0;i<steps;i++){
    const u=half*(2*i/steps-1),v=half*(2*(i+1)/steps-1)
    beam(b,tar,skin(u,0,1,-.078),skin(v,0,1,-.078),.141,.163,.003)
    for(const s of sides){
      for(const [j,hue] of paint.entries()){
        const a=j/9,d=(j+1)/9
        const l=skin(u,a,s),m=skin(v,a,s),n=skin(v,d,s),k=skin(u,d,s)
        const oa=.147*j,ob=oa+.084,t0=.267*u,t1=.267*v
        b.tri(hue,l,m,n,[oa,t0],[oa,t1],[ob,t1])
        b.tri(hue,l,n,k,[oa,t0],[ob,t1],[ob,t0])
        if(j>0)rod(trim.wood,j===8?red:black,l,m,j===8?.014:.006,4)
        if(i%2!==0)continue
        const a0=skin(u,a,s,.049),a1=skin(u,d,s,.049)
        beam(trim.wood,oak,a0,a1,.078,.099,.002)
        if(j%2===0)rod(trim.iron,iron,skin(u,a+.039,s,.012),skin(u,a+.039,s,-.007),.011,5)
      }
      beam(b,black,skin(u,1,s),skin(v,1,s),.098,.097,.012)
      beam(b,0x81402e,skin(u,.812,s,-.024),skin(v,.812,s,-.024),.058,.061,.007)
    }
  }
  for(let j=0;j<9;j++){
    const a=j/9,d=(j+1)/9
    b.quad(j>5?green:0x684438,skin(-half,a,1),skin(-half,d,1),skin(-half,d,-1),skin(-half,a,-1))
  }
  for(const s of sides){
    const x=half*s,y=skin(x,1,s)[1]
    beam(b,tar,p(x,y,.022),p(x-s*.296,y-.363,.022),.181,.119)
    beam(b,0x564333,skin(x,0,s,-.067),p(x,y+.149,0),.116,.153)
    rod(trim.iron,iron,p(x,y-.34,-.126),p(x,y-.34,.126),.038,10)
    ring(trim.iron,iron,f,x,y-.397,-.143,.057,.014)
  }
  beam(b,black,skin(-half,1,1),skin(-half,1,-1),.124,.126)
  // Thwarts sit just below the main rubbing strake. Thole pins in
  // turned sockets run down the gunwales in pairs, abreast of each seat.
  for(const x of [-3.34,-2.083,-.811,.438,1.66,2.822]){
    beam(b,pine,skin(x,.789,1,.047),skin(x,.789,-1,.047),.261,.081,.008)
    for(const s of sides){
      const u=x+.46
      for(const delta of [-.083,.083]){
        const [x0,y,z]=skin(u+delta,1,s)
        trim.wood.post(oak,[x0,z],y-.021,y+.127,.017,.021,7)
      }
    }
  }
  for(const s of sides){
    const x=s*2.583
    b.box(oak,f,x,.111,0,.343,.222,3.911)
    b.box(tar,f,x,.272,0,.466,.19,.963)
    b.box(pine,f,x,.452,0,.396,.173,.419)
    for(const t of sides){
      const hi=skin(x,.654,t)
      beam(b,tar,p(x,.193,1.716*t),hi,.132,.148,.014)
      beam(trim.wood,oak,p(x,.183,1.309*t),p(x,.673,1.366*t),.091,.089)
    }
    prop(rectangle(f,x,0,.358,3.911))
    contact(f,x,0,.377,3.929)
  }
  // The removable bed, in two lengths with the keel packed up off it.
  for(const s of sides)beam(b,tar,p(-4.324,.114,s*.289),p(4.278,.114,s*.289),.224,.226,.016)
  b.box(oak,f,0,.271,0,.417,.146,.792)
  prop(rectangle(f,0,0,2*half+.191,2*r+.118))
  contact(f,0,0,2*half,2*r)
}

// One removable pair of sheers. The line returns around the lower block
// to take the load of the stern sling while the boat stays on its shores.
function sheers({body,trim}:YardWork){
  const u=-2.809,height=6.911,b=body.wood
  for(const s of sides){
    const a=p(u+.09*s,.05,2.691*s),d=p(u-.127*s,height,-.253*s)
    rod(b,tar,a,d,.138,11)
    b.box(0x67503c,f,u,.163,s*2.693,.439,.336,.539)
    for(const t of sides){
      beam(b,oak,p(u+t*.767,.089,2.698*s),p(u,.894,2.34*s),.125,.148,.007)
      rod(trim.iron,iron,p(u+t*.767,0,2.698*s),p(u+t*.767,.316,2.698*s),.034)
    }
    b.box(tar,f,u,.073,s*2.693,1.978,.127,.308)
    prop(rectangle(f,u,2.27*s,2.047,1.297))
    contact(f,u,2.693*s,2.093,.372)
    const guy=p(s*half,skin(s*half,1,s)[1]+.118,0)
    rod(b,rope,p(u,6.37,0),guy,.021)
  }
  for(let i=0;i<8;i++){
    const y=height-.774+i*.042
    trim.wood.post(i%2?rope:0x987040,f.point(u,0),y,y+.038,.37,.359,12)
  }
  const upper=5.986,lower=3.517
  for(const y of [upper,lower]){
    rod(b,0x6a4830,p(u-.119,y,0),p(u+.119,y,0),.197,12)
    rod(trim.iron,iron,p(u-.141,y,0),p(u+.141,y,0),.051,8)
    for(const s of sides)rod(trim.iron,iron,p(u+s*.087,y-.133,0),p(u+s*.087,y+.133,0),.027)
  }
  for(const s of sides){
    rod(b,rope,p(u,upper,s*.147),p(u,lower,s*.147),.025)
    rod(b,rope,p(u,lower-.079,0),p(u,2.172,1.386*s),.036)
    rod(b,rope,p(u,2.172,1.386*s),skin(u,.79,s,-.065),.036)
    for(let i=0;i<6;i++)rod(b,rope,skin(u,.79*i/6,s,-.066),skin(u,.79*(i+1)/6,s,-.066),.034)
  }
  rod(b,tar,p(u,upper+.132,0),p(u,6.39,0),.057,8)
  rod(trim.wood,rope,p(u,upper-.049,.177),p(u,.917,2.327),.024)
  for(let i=0;i<7;i++){
    const y=.817+i*.037
    const n=2.69-.435*(y-.05)
    trim.wood.post(i%2?rope:0x99713e,f.point(u+.076,n),y,y+.035,.174,.174,10)
  }
}

// Lash the canvas over the after thwarts at three points on each side.
function cover({trim}:YardWork,cloth:Textiles){
  const pt=(i:number,j:number):V=>{
    const a=i/12,t=j/20
    const x=-4.583+a*1.527
    const [u,h,v]=skin(x,1,1)
    const breadth=Math.hypot(u-p(x,0,0)[0],v-p(x,0,0)[2])
    const slack=sin(PI*a*2)**2
    const fold=.021*sin(27*a+t*3)+.014*sin(a*66+t*10)-slack*.042
    const n=breadth*(2*t-1)
    return p(x,h+.063+(.432-.111*a)*sin(PI*t)+fold,n)
  }
  cloth.patch(0x9b8057,32,20,[1.527,2.214],(u,v)=>pt(12*u,20*v))
  for(const i of [0,6,12]){
    for(let j=0;j<20;j++)rod(trim.wood,0x70624c,pt(i,j),pt(i,j+1),.012)
    for(const s of sides)rod(trim.wood,rope,pt(i,s>0?20:0),skin(-4.583+i/12*1.527,.812,s,-.061),.012)
  }
}

export function buildLaunch(w:YardWork,cloth:Textiles){
  hull(w)
  sheers(w)
  cover(w,cloth)
}
