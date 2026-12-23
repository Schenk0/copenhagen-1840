import {type Frame,type P,random} from '../geometry'
import {type Chapel,coffer} from '../latin/craft'
import {shifted,sides} from '../mason'
import {course,raised} from '../moulding'
import {turnings} from '../trinity/carving'
import {windows} from './lights'
import {ash,edge,lead,slab,stained,wash} from './order'
import {arches,side,type Arch} from './site'

const height=7.292,eaves=9.535
const granite=[0xbba994,0xbeaf9c,0xc0ad95,0xb7a692,0xc1b39e]
const face=[0xd4c9b8,0xd5c8b3,0xd6cbb9,0xcfc2ad,0xd9cdb8]

function dentils(w:Chapel,f:Frame,half:number){
  course(w.body.stone,edge,f,-half,half,height,[
    [-.053,-.129],[0,.057],[.084,.089],[.118,.127],[.167,.151],[.236,.238],
    [.294,.31],[.353,.353],[.417,.388],[.493,.394],[.562,.452],[.633,.473],[.672,-.22],
  ])
  const k=Math.round(half*2/.203)
  for(let i=0;i<k;i++){
    const x=(i+.5)*half*2/k-half
    w.trim.stone.box(ash,f,x,height+.213,.171,.09,.143,.162)
  }
  w.body.iron.box(lead,f,0,height+.628,.209,2*half,.061,.551)
}

function faceStones(w:Chapel,f:Frame,a:Arch,s:number){
  const {body,trim}=w
  const {r,half,spring}=a
  const p=f.pos
  const b=body.stone
  const randomStone=random(2367+(a.kind==='back'?3:7)*s)
  function block(c:number,p0:P,p1:P,p2:P,p3:P){
    const row=[p0,p1,p2,p3]
    const x=(p0[0]+p1[0]+p2[0]+p3[0])*.25,y=(p0[1]+p1[1]+p2[1]+p3[1])*.25
    const base=row.map(([u,h])=>p(u,h,-.041))
    const high=row.map(([u,h])=>p(u+(x-u)*.014,h+(y-h)*.017,.008))
    const rim=row.map(([u,h])=>p(u+(x-u)*.037,h+(y-h)*.047,.031))
    b.quad(c,high[0],high[1],high[2],high[3])
    trim.stone.quad(c,rim[0],rim[1],rim[2],rim[3])
    for(let i=0;i<4;i++){
      const d=(i+1)%4
      b.quad(c,base[i],base[d],high[d],high[i])
      trim.stone.quad(c,high[i],high[d],rim[d],rim[i])
    }
  }
  const dh=(height-spring)/8
  const colour=()=>face[Math.floor(randomStone()*5)]
  for(const k of sides){
    const u=k*(half+r)*.5
    b.box(slab,f,u,spring*.5-.034,-.118,half-r,spring+.071,.164)
    for(let i=0;i<5;i++){
      const h=i*spring*.2
      raised(b,i?colour():granite[2],f,u,h+spring*.1,-.059,half-r,spring*.2-.014,.097,.022)
    }
    const l=half-r
    const x0=k*(r-.178),x1=k*(r+l+.019)
    course(trim.stone,ash,f,Math.min(x0,x1),Math.max(x0,x1),spring,[
      [-.172,-.207],[-.172,.108],[-.076,.206],[.072,.199],[.148,.146],[.204,.086],[.204,-.138],
    ])
  }
  // The sloping joints spring radially from the opening, then break
  // horizontally into courses eight stones high on either side.
  const path=(i:number):P=>{
    const angle=Math.PI*i/19
    return [-Math.cos(angle)*r,spring+Math.sin(angle)*r]
  }
  const outside=(i:number):P=>{
    const j=Math.min(i,19-i),k=i<10?-1:1
    const h=Math.min(j,8)*dh
    const u=j===8?1.612:j===9?.537:Math.sqrt(4.684**2-h*h)
    return [k*u,spring+h]
  }
  for(let i=0;i<19;i++){
    const m=path(i),g=path(i+1)
    block(colour(),m,g,outside(i+1),outside(i))
    b.quad(stained,p(...m,-.101),p(...g,-.101),p(...g,-.049),p(...m,-.049))
  }
  for(const k of sides)for(let i=0;i<8;i++){
    const [u,y]=outside(k<0?i:19-i),[v,z]=outside(k<0?i+1:18-i)
    const end=k*half
    if(i>5&&i%2){
      const cut=(v*.574+end*.426)
      block(colour(),[u,y],[v,z],[cut,z],[cut,y])
      block(colour(),[cut,y],[cut,z],[end,z],[end,y])
    }else block(colour(),[u,y],[v,z],[end,z],[end,y])
  }
}

function soffit(w:Chapel,f:Frame,a:Arch){
  const {body,trim}=w
  const {r,half,spring,depth}=a
  const extent=depth*.5
  const p=f.pos
  for(const s of sides){
    const u=(half+r)*.5*s
    body.stone.box(ash,f,u,spring*.5-.023,0,half-r+.017,spring+.122,depth-.104)
    for(let i=0;i<5;i++){
      const h=i*spring*.2
      const len=depth*.5
      for(const k of sides)trim.stone.box(i?face[i]:granite[1],f,s*r,h+spring*.1,k*len*.5,.064,spring*.2-.012,len-.012)
    }
    const returnWall=side(a.x+r*s,a.n,0,s)
    course(body.stone,ash,returnWall,-extent-.139,extent+.139,spring,[
      [-.18,-.171],[-.18,.088],[-.091,.173],[.057,.195],[.137,.179],[.2,.129],[.201,-.027],
    ])
  }
  const mould:P[]=[[0,0],[.076,0],[.097,.052],[.092,.071],[.161,.076],[.195,.128],[.211,.159]]
  const cols=12,count=4
  const at=(theta:number,pos:number,d:number)=>p(-Math.cos(theta)*d,spring+Math.sin(theta)*d,pos)
  for(let i=0;i<cols;i++){
    const t=(k:number)=>Math.PI*(i+k)/cols
    for(let j=0;j<count;j++){
      const pred=(u:number,v:number,z:number)=>at(t(u),depth*((j+v)/count-.5),r-.037+z)
      coffer(trim.stone,ash,pred,mould,stained)
    }
    body.stone.quad(stained,at(t(0),-extent,r+.167),at(t(1),-extent,r+.167),
      at(t(1),extent,r+.167),at(t(0),extent,r+.167))
    for(const s of sides){
      const x=extent*s
      body.stone.quad(ash,at(t(0),x,r+.18),at(t(0),x,r-.043),at(t(1),x,r-.043),at(t(1),x,r+.18))
    }
  }
}

function balcony(w:Chapel,f:Frame,a:Arch){
  const {body,trim}=w
  const {half,depth,kind}=a
  const outer=depth/2
  body.stone.box(stained,f,0,height+.364,0,half*2,.751,depth)
  body.stone.box(ash,f,0,height+.774,0,half*2,.334,depth-.019)
  if(kind==='back'){
    // This is the enclosed upper passage. Three lights on either face
    // are visible above the far arch in Rørbye’s view of the street.
    for(const s of sides){
      const g=side(a.x,a.n+outer*s,s,0)
      windows(w,g,-half,half,[-2.116,0,2.116],8.297,.881,1.328,478+s,'attic',0xc7bca7)
      body.stone.box(ash,g,0,8.243,-.13,half*2,.136,.247)
      body.stone.box(ash,g,0,9.41,-.162,half*2,.479,.341)
    }
    body.iron.box(lead,f,0,9.681,0,2*half,.171,depth+.289)
    return
  }
  const start=8.649,h=eaves-start
  const bal:P[]=[[0,.122],[.067,.131],[.088,.093],[.193,.067],[.262,.093],[.301,.102],[.352,.126],
    [.426,.139],[.477,.121],[.592,.081],[.676,.058],[.743,.074],[.762,.093],[.81,.085],[h,.121]]
  for(const s of sides){
    const n=s*(outer-.201)
    body.stone.box(edge,f,0,8.196,n,2*half,.766,.383)
    body.stone.box(wash,f,0,start-.075,n,2*half,.181,.462)
    body.stone.box(wash,f,0,eaves+.049,n,2*half,.152,.496)
    for(const k of sides){
      const d=half-3.067
      body.stone.box(edge,f,k*(half-d*.5),start+h*.5,n,d,h,.388)
    }
    for(let j=-9;j<=9;j++)turnings(trim.stone,edge,f,.326*j,n,bal.map(([y,r])=>[start+y,r]),10)
  }
}

export function connections(w:Chapel){
  for(const a of arches){
    const f=side(a.x,a.n,1,0)
    soffit(w,f,a)
    for(const s of sides){
      const g=s>0?shifted(f,0,a.depth*.5):side(a.x,a.n-a.depth*.5,-1,0)
      faceStones(w,g,a,s)
      dentils(w,g,a.half)
    }
    balcony(w,f,a)
  }
}
