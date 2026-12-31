import type {Frame,V} from '../geometry'
import {onDuty,plank,tar} from '../holmen/yard/exterior'
import {windlass} from '../holmen/yard/winch'
import {waterline} from '../landing'
import {arch,archFace,sides,shifted} from '../mason'
import {dress} from '../models'
import {course,rod} from '../moulding'
import {casement,pierced,recess,type Hole} from '../palace/masonry'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {crown} from '../trinity/relief'
import type {YardWork} from '../wing'
import {deck,eave,flights,floors,half,opening,rail,turn} from './ascent'
import {at,crane,fod,small,smallHalf} from './site'

const black=0x332c25,oak=0x654932,wood=0x8a6544,warm=0x997555,hemp=0x976f43
const brown=0x503b2b,stone=0xb19c79,cream=0xe0c694,iron=0x403836
const smallEave=52.75*fod

// The sketch of the lifting head shows three long spars running out
// over the water. Use a single mast, sheer legs and bound transverse
// timbers. The iron hook hangs well clear of the edge of the wharf.
function head({body,trim}:YardWork,f:Frame,k:number){
  const pt=(u:number,h:number,n:number)=>f.pos(k*u,k*h,k*n)
  const crest=32.148
  // Bauer measures from ordinary water and the face of the projecting quay.
  const peak=k===1?36.241:(waterline+105*fod)/k
  const reach=k===1?16.391:(smallHalf+21.5*fod)/k
  const p=pt(0,crest,0)
  const blackSpar=(a:V,b:V,d:number)=>beam(body.wood,black,a,b,k*d,k*d,.032,f)
  blackSpar(pt(0,deck-.216,0),pt(0,crest+.61,0),.68)
  sphere(body.iron,0xaf8849,f,0,k*(crest+.784),0,.211)
  rod(body.iron,iron,p,pt(0,crest+1.482,0),.036)
  const outer=(u:number,t:number)=>pt(u*(3.548-3.116*t),eave+.31+t*(peak-eave-.31),half+.166+t*(reach-half-.166))
  for(const s of [-1,0,1]){
    blackSpar(outer(s,-.024),outer(s,1.027),s?.384:.551)
    if(!s)continue
    blackSpar(pt(s*.419,crest-.064,-.616),pt(s*.419,peak,reach+.331),.428)
    for(const d of sides)blackSpar(pt(2.94*s,deck-.127,3.349*d),pt(.177*s,crest,.151*d),.337)
    rod(trim.iron,iron,pt(s*.51,crest+.414,.093),pt(s*.51,peak+.408,reach),.023)
  }
  for(const t of [.34,.662,.989]){
    const h=eave+.31+t*(peak-eave-.31)
    const n=half+.166+t*(reach-half-.166)
    const w=4.125-2.745*t
    blackSpar(pt(-w,h,n),pt(w,h,n),.374)
    if(t<.8)blackSpar(pt(0,h,0),pt(0,h,n),.268)
    for(const s of sides){
      const x=3.548-3.116*t
      for(let j=0;j<5;j++){
        const l=x*s+(j-2)*.068
        const a=pt(l,h-.26,n-.248),b=pt(l,h+.24,n-.248)
        const c=pt(l,h+.24,n+.246),d=pt(l,h-.26,n+.246)
        for(const [u,v] of [[a,b],[b,c],[c,d],[d,a]])rod(trim.wood,brown,u,v,.039,5)
      }
    }
  }
  if(k===1)blackSpar(pt(0,peak-2.167,7.925),pt(0,25.543,6.376),.322)
  else blackSpar(p,pt(0,eave+.31+.34*(peak-eave-.31),6.376),.322)
  const stop=8.71
  for(const s of sides){
    rod(body.wood,hemp,pt(.148*s,peak,reach-.514),pt(.148*s,stop,reach),.033)
    rod(body.wood,brown,pt(.183*s,peak,reach+.071),pt(.183*s,stop,reach+.265),.038)
    body.wood.box(wood,f,k*.177*s,k*stop,k*reach,.108,.881,.648)
  }
  sphere(body.iron,iron,f,0,k*stop,k*reach,.331,10,.467)
  let a=pt(0,stop-.247,reach)
  for(let i=0;i<16;i++){
    const t=i*Math.PI*.11
    const b=pt(Math.sin(t)*.386,stop-.888+Math.cos(t)*.392,reach)
    rod(body.iron,iron,a,b,.091-i*.0021,7)
    a=b
  }
}

function craneDormer(w:YardWork,f:Frame){
  const g=shifted(f,-.804,smallHalf-.098)
  const head=smallEave+1.754,p=g.pos
  const light={x:.804,y:smallEave+.529,w:.912,h:1.021}
  pierced(w.body.wood,g,1.608,0x787462,head,[light],smallEave+.16)
  casement(w,g,light,1755,'attic',0xe8dbc0)
  w.body.wood.tri(0x787462,p(0,head,0),p(.804,head+.471,0),p(1.608,head,0))
  const copper=w.body.get('sheet')
  for(const s of sides){
    const x=.804+s*.804
    copper.tri(0x546c5c,p(x,smallEave+.16,0),p(x,head,0),p(x,head,-1.15))
    const a=p(x+s*.086,head,.158),b=p(.804,head+.471,.158)
    copper.quad(0x5c7767,a,b,p(.804,head+.471,-1.269),p(x+s*.086,head,-1.269))
    rod(w.body.wood,cream,a,b,.059)
  }
}

// Ogival copper roof with raised seams and an open square deck.
function cap(w:YardWork,f:Frame,k:number){
  const {body,trim}=w
  const cover=body.get('sheet')
  const profile=[
    [half+.312,k===1?eave:smallEave/k],[half+.141,eave+.194],[half-.317,eave+.351],
    [half-.79,eave+.816],[half-.996,eave+1.303],[half-1.144,eave+2.318],
    [half-1.431,eave+2.876],[half-1.869,eave+3.256],[4.5,deck-.104]
  ]
  for(let i=0;i<4;i++){
    const g=at(f,0,0,i*Math.PI/2)
    if(k!==1&&i!==0)craneDormer(w,g)
    for(let j=1;j<profile.length;j++){
      const [a,y]=profile[j-1],[b,z]=profile[j]
      cover.quad(0x5c7767,g.pos(-k*a,k*y,k*a),g.pos(-k*b,k*z,k*b),
        g.pos(k*b,k*z,k*b),g.pos(k*a,k*y,k*a),7,(z-y)*.34)
      for(let t=-8;t<8;t++){
        rod(trim.iron,0x596a57,g.pos(k*a*t/8,k*y,k*a),g.pos(k*b*t/8,k*z,k*b),.024,4)
      }
    }
    const railHeight=k*deck+1.056
    for(const u of [-4.431,-2.14,0,2.14,4.431]){
      body.iron.box(iron,g,k*u,k*deck+.52,k*4.431,.072,1.094,.071)
    }
    for(const h of [railHeight-.632,railHeight])body.iron.box(iron,g,0,h,k*4.431,8.981*k,.071,.071)
    body.wood.box(black,g,0,k*deck-.129,k*4.426,9.321*k,.241,.262)
  }
}

function door(w:YardWork,f:Frame,x:number,open:boolean){
  const spring=2.697,h=.728,b=opening
  const p=f.pos
  const at=archFace(f,x,spring,b,h)
  const section=(i:number)=>Math.PI*i/18
  arch(w.body.stone,0x9d865e,at,0,.219,-.023,.116,13)
  for(let i=0;i<18;i++){
    const a=section(i),v=section(i+1)
    const top=(t:number)=>p(x+Math.cos(t)*b,spring+h+.012,0)
    w.body.get('render').quad(cream,at(a,0,0),top(a),top(v),at(v,0,0))
    w.body.stone.quad(stone,at(a,0,0),at(a,0,-.974),at(v,0,-.974),at(v,0,0))
    if(!open)w.body.wood.quad(tar,at(a,0,-.168),p(x+Math.cos(a)*b,spring-.121,-.168),
      p(x+Math.cos(v)*b,spring-.121,-.168),at(v,0,-.168))
  }
  for(const s of sides){
    w.body.wood.box(black,f,x+b*s,spring*.5,-.043,.16,spring,.251)
    if(open){
      w.body.wood.box(0x424039,f,x+(b+1.097)*s,1.38,.098,2.121,2.762,.156)
      for(let j=0;j<10;j++)w.trim.wood.box(black,f,x+(b+.181+j*.198)*s,1.381,.183,.015,2.711,.024)
      for(const y of [.449,2.236])w.trim.iron.box(iron,f,x+(b+.783)*s,y,.197,1.596,.084,.069)
    }
  }
  if(!open)plank(w,f,{x,y:-.04,w:2*b,h:spring+.082,tone:0x493d31},-.131)
}

function face(w:YardWork,f:Frame,side:number,k:number){
  const {body,trim}=w
  const x=k*half,front=side===0
  const high=k===1?eave:smallEave
  const g=shifted(f,-x,x)
  const tone=k===1?0xd4b474:0xe6cf9e
  const holes:Hole[]=[]
  for(let i=1;i<=(front?3:4);i++){
    // At Christiansholm only the third storey has lights above the gates.
    if(k!==1&&side%2===0&&i!==2)continue
    const h=[0,1.914,1.814,1.552,.931][i]
    const y=floors[i]+(floors[i+1]-floors[i]-h)/2
    const o={x,y:k*y,w:1.324*k,h:k*h}
    holes.push(o)
    casement(w,g,o,i+side,'attic',0xe8dbc0,k===1)
    if(k===1)recess(body.stone,g,o,stone,.904)
    arch(trim.stone,0xa58a5d,archFace(g,x,o.y+o.h-.014,o.w/2,.081),.007,.102,.018,.036,7)
  }
  const hasDoor=k===1?side!==2:side%2===0
  if(hasDoor){
    const o={x,y:-.072,w:2*opening,h:3.497}
    holes.push(o)
    recess(body.stone,g,o,stone,.911,true)
    door(w,g,x,side!==0&&k===1)
  }
  pierced(body.get('render'),g,x*2,tone,high,holes)
  if(k===1){
    const inner=shifted(g,0,-.906)
    pierced(body.get('whitewash'),inner,x*2,0xd4b889,eave,holes)
  }
  if(hasDoor){
    for(const d of sides)body.stone.box(0x998874,g,x+d*(x+opening)*.5,.141,.024,x-opening,.432,.124)
  }else body.stone.box(stone,g,x,.152,.029,x*2,.437,.131)
  course(body.stone,0xa09173,g,-.211,x*2+.211,high,[[-.356,0],[-.186,.104],[-.141,.249],[-.021,.336],[.009,-.01]])
  if(front){
    const y=k*18.032
    body.stone.box(0xbdaa8a,g,x,y,.114,1.832*k,2.243*k,.27)
    ring(trim.stone,0xcbbb9c,g,x,y-.171,.297,.691*k,.073)
    crown(trim,g,x,y+.312,.31,1.065*k)
    for(const [l,b,r,t] of [[.23,.131,.23,-.632],[.23,.131,-.19,.131],[.23,-.181,-.08,-.181],
      [.132,-.143,-.052,-.584],[-.052,-.584,-.264,-.143]]){
      rod(trim.stone,0xe6d4ad,g.pos(x+k*l,y+k*b,.302),g.pos(x+k*r,y+k*t,.302),.041)
    }
  }
}

function stairs({body,trim}:YardWork){
  const f=crane,p=f.pos,b=body.wood
  const put=dress(f)
  for(const [i,y] of floors.entries()){
    const width=i===6?4.557:i===5?5.724:5.991
    const floor=(l:number,r:number,a:number,d:number)=>{
      body.get('floorboards').quad(0xc69e72,p(l,y+.022,a),p(l,y+.022,d),p(r,y+.022,d),p(r,y+.022,a),(d-a)*.366,(r-l)*.38)
      if(i)b.box(brown,f,(l+r)*.5,y-.108,(a+d)*.5,r-l,.207,d-a)
    }
    if(!i)floor(-width,width,-width,width)
    else{
      floor(-width,-turn,-width,width)
      floor(turn,width,-width,width)
      floor(-turn,turn,-width,-rail)
      floor(-turn,turn,i===6?.084:rail,width)
    }
    if(i===6)break
    for(const s of sides){
      for(const d of sides){
        const x=s*5.165,m=d*5.627
        const z=floors[i+1],h=z-y
        b.box(wood,f,x,y+h*.5,m,.409,h,.408)
        b.box(oak,f,x*.667,y+h-.207,m,4.876,.339,.426)
        if(i<5)beam(b,oak,p(x,y+.014,m),p(.89*s,z-.133,m),.191,.264)
        b.box(oak,f,s*5.717,z-.309,d*2.881,.239,.279,5.631)
        if(i<5)beam(b,brown,p(s*5.717,z-.212,d*1.521),p(s*5.717,z-1.643,d*5.172),.207,.223)
      }
      if(i&&i<5)for(let j=0;j<4;j++){
        const x=s*(2.129+.849*j)
        put(j%3?'hawser':'bundle',x,y+.027,s*4.603,j*.517)
      }
    }
    if(i===3)for(const s of sides)windlass({body,trim},f,s*4.287,y)
  }
  for(const {count,low,top,side:d,rise,tread} of flights){
    const mid=d*(rail+.098)*.5
    for(let i=0;i<count;i++){
      const u=(-turn+tread*(i+.5))*d
      const h=low+rise*(i+1)
      b.box(i%3?warm:wood,f,u,h-.044,mid,tread+.021,.086,rail-.082)
      b.box(brown,f,u-tread*.5*d,h-rise*.5,mid,.036,rise,rail-.082)
      if(i%4===0)for(const n of [.112,rail]){
        trim.wood.box(oak,f,u,h+.457,d*n,.083,1.121,.083)
      }
    }
    for(const n of [.118,rail]){
      for(const h of [-.165,.982])beam(b,h<0?oak:wood,p(-turn*d,low+h,n*d),p(turn*d,top+h,n*d),.121,h<0?.274:.113,.018)
      for(const x of [-turn,turn])b.box(oak,f,x,d*x<0?low+.496:top+.496,n*d,.136,1.099,.136)
    }
  }
  b.box(oak,f,0,deck+.936,.097,turn*2,.127,.106)
  for(const [x,n] of [[-4,-4.53],[3.327,-3.491],[3.117,-4.299]]){
    put('cask',x,.031,n,.16*x)
    put('hawser',x,.935,n,.132,.694)
  }
  onDuty(f.point(-3.331,-2.743),f.point(-3.342,-4),3,'watch')
}

export function hoist(w:YardWork,large:boolean){
  const f=large?crane:small,k=large?1:smallHalf/half
  for(let i=0;i<4;i++)face(w,at(f,0,0,i*Math.PI/2),i,k)
  cap(w,f,k)
  head(w,f,k)
  if(large)stairs(w)
  else w.body.wood.box(oak,f,0,k*deck-.133,0,8.073,.272,8.073)
}
