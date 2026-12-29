import {frame,random,type Batch,type Frame,type V} from './geometry'
import {fishWalk,strand} from './landing'
import type {Work} from './mason'
import {dress} from './models'
import {rod} from './moulding'
import {fishCloth} from './strandGear'

const {cos,sin,PI,abs}=Math
const indigo=0x304f60,madder=0x953e31,hemp=0xb88c55

// Turn a working surface with its prop, including the little things on it.
function turned(f:Frame,x:number,n:number,a:number){
  return frame(f.point(x,n),f.dx*cos(a)+f.dz*sin(a),f.dz*cos(a)-f.dx*sin(a))
}

// The same section on the stump and the slices. Leave a ring of pale
// fat under the skin and curve the muscle divisions away from the spine.
type Section=(u:number,v:number,h?:number)=>V
function cut(b:Batch,p:Section){
  const rim=(a:number,r:number)=>p(r*cos(a),r*sin(a))
  for(let i=0;i<16;i++){
    const a=PI*i/8,d=a+PI/8
    b.quad(0xd79c7e,rim(a,.942),rim(d,.942),rim(d,1),rim(a,1))
    b.tri(i>9&&i<14?0xc7614c:0xb64c3c,p(0,0),rim(a,.942),rim(d,.942))
    b.tri(0xf7cf9c,p(.087*cos(a),.106+.060*sin(a),.002),
      p(.087*cos(d),.106+.060*sin(d),.002),p(0,.106,.002))
  }
  for(const s of [-1,1])for(let i=-3;i<=3;i++){
    const y=i*.221
    const w=s*Math.sqrt(.842-(y-.232)**2)
    const at=(t:number,lift:number)=>p(t*w,y+.228*t-.46*t*t+lift,.001)
    for(let j=0;j<4;j++){
      const a=j/4,d=a+.25
      b.quad(0xe59a78,at(a,0),at(d,0),at(d,.023),at(a,.023))
    }
  }
  b.tri(0x9e452e,p(-.034,.08,.0015),p(.034,.08,.0015),p(0,-.909,.0015))
}

function slice(gear:Work,f:Frame,y:number){
  const p:Section=(u,v,h=0)=>f.pos(.064*u,y+.041+.004*v+h,.094*v)
  cut(gear.wood,p)
  for(let i=0;i<16;i++){
    const a=i*PI/8,d=a+PI/8
    const edge=(t:number,h:number)=>p(cos(t),sin(t),h)
    gear.iron.quad(i<8?0x526265:0xbcb9a3,edge(a,0),edge(d,0),edge(d,-.045),edge(a,-.045))
  }
}

// Longitudinal stations give the half depth, thickness and height of a
// fish laid on its side. A cut behind the shoulder leaves just the tail.
const stations=[
  [0,.013,.012,.024],[.025,.037,.026,.035],[.073,.058,.045,.045],
  [.132,.081,.058,.058],[.204,.095,.064,.064],[.284,.094,.064,.064],
  [.382,.079,.053,.054],[.454,.061,.041,.045],[.532,.036,.025,.033],
  [.565,.024,.016,.026],[.592,.024,.011,.021]
]
const colours=[0x15282b,0x233d40,0x375355,0x536e71,0x748786,0x9ca598,0xc0bda6,0xcfc3ab]
function fish(gear:Work,f:Frame,y:number,k:number,rise=0,tail=false){
  const first=tail?5:0,start=stations[first][0]
  const skin=gear.iron,marks=gear.wood
  const p=(x:number,h:number,n:number)=>{
    const u=(x-start)*k
    return f.pos(u,y+k*h+u*rise,n*k+.012*sin(11*u))
  }
  const ring=(j:number,t:number)=>{
    const [x,w,r,h]=stations[j]
    return p(x,h+r*sin(t),w*cos(t))
  }
  for(let i=0;i<16;i++){
    const a=PI*i/8,d=a+PI/8
    const tint=colours[i<8?i:15-i]
    for(let j=first;j<stations.length-1;j++){
      if(i<8&&!rise){
        const m=(a+d)*.5
        skin.quad(tint,ring(j,a),ring(j+1,a),ring(j+1,m),ring(j,m))
        skin.quad(tint,ring(j,m),ring(j+1,m),ring(j+1,d),ring(j,d))
      }else skin.quad(tint,ring(j,a),ring(j+1,a),ring(j+1,d),ring(j,d))
    }
    if(!tail)skin.tri(0x877761,ring(0,a),p(-.006,.024,0),ring(0,d))
  }
  // A silver lateral line with broken markings across the darker back.
  const rng=random(Math.round(10003*k))
  for(let j=tail?first:3;j<9;j++){
    const side=(t:number,a:number)=>{
      const [x,w,r,h]=stations[j],[u,d,e,l]=stations[j+1]
      return p(x+(u-x)*t,h+(l-h)*t+(r+(e-r)*t+.001)*sin(a),(w+(d-w)*t+.001)*cos(a))
    }
    skin.quad(0x8c9f96,side(0,1.52),side(1,1.52),side(1,1.57),side(0,1.57))
    if(j===3){
      const gill=(t:number)=>side(.272*sin(1.48*(t-.672)),t)
      for(let i=2;i<7;i++)rod(marks,0x56372e,gill(i*PI/8),gill((i+1)*PI/8),.0022*k,4)
    }
    for(let i=0;i<(rise?5:19);i++){
      const t=.1+.8*rng(),a=.34+1.57*rng(),w=.018+.035*rng()
      skin.quad(i%3?0x263e39:0x859e97,side(t-w,a),side(t,a+w),side(t+w,a),side(t,a-w))
    }
  }
  if(tail)cut(marks,(u,v,h=0)=>p(start-h,.064+.064*u,.094*v))
  else{
    // Let the iris follow the slope of the cheek.
    const eye=(a:number,r:number,h:number)=>{
      const x=r*cos(a),z=r*sin(a)
      return p(.073+x,.087+.55*x-.28*z+h,.019+z)
    }
    for(let j=0;j<12;j++){
      const a=j*PI/6,d=a+PI/6
      marks.quad(0x947548,eye(a,.017,-.005),eye(d,.017,-.005),eye(d,.009,.004),eye(a,.009,.004))
      skin.tri(0x071618,eye(a,.009,.004),eye(d,.009,.004),eye(0,0,.007))
    }
    marks.tri(0xfcf1cc,eye(0,.001,.008),eye(.42,.007,.006),eye(1.34,.005,.008))
    rod(marks,0x48322a,p(0,.033,-.008),p(.026,.058,-.017),.0023*k,4)
    skin.tri(0x6a6952,p(.156,.123,-.019),p(.159,.119,-.042),p(.245,.128,-.073))
    skin.quad(0x535f50,p(.178,.066,.088),p(.212,.055,rise?.108:.134),p(.275,.062,.107),p(.327,.062,.08))
  }
  // Two lobes with the fin rays fanning outward and lifting off the board.
  const fin=(v:number,tip:boolean)=>tip?p(.637+.051*abs(v),.009+.011*v*v,.101*v):
    p(.573,.024,.023*v)
  for(let i=0;i<16;i++){
    const a=i/8-1,d=a+.125
    skin.quad(i%2?0x59665b:0x758277,fin(a,false),fin(a,true),fin(d,true),fin(d,false))
  }
}

// Knife scores catch light on one edge. Most scales collect at the sides,
// where the knife has pushed them out of the way of the next cut.
function scores(gear:Work,f:Frame,y:number,seed:number){
  const rng=random(seed*973)
  for(let i=0;i<53;i++){
    const x=.61*(rng()-.5),n=.204*(rng()-.5)
    const dx=.054*(rng()-.5),dz=.016+rng()*.025
    const a=f.pos(x-dx,y,n-dz),d=f.pos(x+dx,y,n+dz)
    gear.wood.tri(0x714225,a,d,f.pos(x+.003,y,n))
    gear.wood.tri(0xe4b16f,d,a,f.pos(x-.0016,y,n))
  }
  for(let i=0;i<71;i++){
    const x=.718*(rng()-.5),n=(i%2?-1:1)*(.034+rng()*.101)
    const r=.002+rng()*.004,h=y+.001+rng()*.002
    gear.iron.quad(i%3?0xb9c2b9:0x708482,f.pos(x-r,h,n),f.pos(x,h+.002,n+r),
      f.pos(x+r,h,n),f.pos(x+.003,h,n-r))
  }
}

// A loose turn of binding twine with one free end on the board.
function twine(b:Batch,f:Frame,y:number){
  const loop=(t:number)=>f.pos(.545+.009*t,y+.031+.024*sin(t*PI*2),-.004+.035*cos(t*PI*2))
  for(let i=0;i<24;i++)rod(b,hemp,loop(i/12),loop((i+1)/12),.004,4)
  const end=[loop(1.5),f.pos(.571,y+.006,-.066),f.pos(.559,y+.004,-.103),
    f.pos(.514,y+.004,-.138),f.pos(.447,y+.004,-.141),f.pos(.412,y+.004,-.119)]
  for(let i=1;i<end.length;i++)rod(b,hemp,end[i-1],end[i],.003,4)
}

// The origin is at the edge, with the dry end trapped underneath the
// goods. On an empty stave tub the inner end hangs down into the vessel.
function towel(b:Batch,f:Frame,y:number,width:number,drop:number,dye:number,tub=false){
  const point=(u:number,t:number)=>{
    const x=(u-.5)*width
    const fold=.013*cos(u*21+t)+.008*sin(u*39-2*t)
    const curl=tub?x*x/.835:0
    const n=t<0?-.171*t:-.016-t*fold-.016*sin(PI*t)
    const h=t<0?(tub?-.253*Math.min(0,t+.28)**2:0):t*(-drop+.037*sin(5*u)+.007*cos(23*u))
    return f.pos(x+.019*t,y+.005+h+.18*fold,n+curl)
  }
  const rows=[-1,-.28,-.056,0,.057,.287,.592,.737,.819,.861,.893,.963,1]
  for(let i=0;i<19;i++){
    const u=i/19,w=(i+1)/19
    for(let j=1;j<rows.length;j++){
      const v=rows[j-1],t=rows[j]
      const band=i===1||i===17||j===8||j===10
      const c=band?dye:j===12?0x988264:t<.24?0xbeaa86:0xd9c59e
      b.tri(c,point(u,v),point(w,v),point(w,t),[u,v],[w,v],[w,t])
      b.tri(c,point(u,v),point(w,t),point(u,t),[u,v],[w,t],[u,t])
    }
  }
}

// Take the weight of the two lower fish on the bottom and the rim,
// then lay the third across them under the basket handle.
function basket(gear:Work,f:Frame,y:number,k:number){
  fish(gear,turned(f,-.177*k,-.039*k,-.205),y+.01*k,.811*k,.329)
  fish(gear,turned(f,-.161*k,.056*k,.096),y+.011*k,.754*k,.287)
  fish(gear,turned(f,.164*k,-.062*k,3.349),y+.207*k,.741*k,-.165)
}

export function fishBoard(gear:Work,cloth:Batch,f:Frame,suit:number){
  const board=turned(f,-.936,-1.063,suit===14?.123:suit===15?.46:.228)
  const at=dress(board),y=.432
  const wicker=turned(f,.926,.161,.186)
  at('board',0,.391,0,0,[1.887,1.11,1.413],0,0,suit===15?0xb3c2c7:0xd8dfdf)
  scores(gear,board,y+.002,suit)
  if(suit===14){
    fishCloth(cloth,f,indigo)
    fish(gear,turned(board,-.008,.014,.024),y,1,0,true)
    slice(gear,turned(board,-.111,.031,-.135),y)
    slice(gear,turned(board,-.298,.006,.42),y)
    at('knife',-.107,y+.011,-.096,-.137,1.276,PI/2)
    basket(gear,wicker,0,1.113)
  }else if(suit===15){
    fishCloth(cloth,f,madder)
    const whole=turned(board,-.331,.026,.067)
    fish(gear,whole,y,1)
    twine(gear.wood,whole,y)
    at('knife',-.186,y+.01,-.101,.086,1.231,PI/2)
    const pack=dress(wicker)
    pack('herring',-.019,.023,0,.015,.912)
    pack('herring',.018,.086,.007,3.313,1.014)
  }else{
    towel(cloth,turned(board,-.425,.007,-PI/2),y,.288,.311,0x35675e)
    at('plaice',-.187,y+.003,.029,-.172,1.057)
    at('plaice',.192,y,.041,2.966,.951)
    at('knife',.135,y+.01,-.099,3.03,1.149,PI/2)
    dress(wicker)('herring',.002,.023,0,-.116,.907)
    fish(gear,turned(wicker,-.215,.024,-.305),.0835,.817,.123)
  }
}

export function landingBoards(gear:Work,cloth:Batch){
  const y=fishWalk.deck
  const board=turned(strand,25.491,-.643,-.227)
  scores(gear,board,y+.501,25)
  towel(cloth,turned(board,.477,0,PI/2),y+.499,.302,.35,madder)
  const chest=turned(strand,37.369,-.57,-.186)
  towel(cloth,turned(chest,-.193,-.205,0),y+.348,.307,.236,indigo)
  basket(gear,turned(strand,37.427,-.583,-.23),y+.341,1)
  towel(cloth,turned(strand,41.984,-.971,.692),y+.469,.379,.331,0x6d5340,true)
}
