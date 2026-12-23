import {along,dist,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {outline} from '../trinity/carving'
import {type Chapel,copper,cream,cutArch,deep,grey,iron,limestone,pier,plaster,sandstone} from './craft'
import {opening,sidePortal} from './openings'
import {
  ambulatory,apseHeight,axis,centre,eastAisle,eave,face,half,plinth,point,pos,projection,
  rear,rhythm,sideDoor,stair,tau,windowAt,
} from './site'

const cladding=0xb88e7b,base=0xa98c75
const belt=7.231,top=13.914,low=9.036
const thickness=1.08

function sill(w:Chapel,f:Frame,a:number,b:number){
  const width=b-a
  if(width<.003)return
  const x=(a+b)*.5
  w.body.stone.box(deep,f,x,.264,.063,width,.621,.187)
  w.body.stone.box(grey,f,x,.661,.051,width,.229,.142)
  w.trim.stone.box(sandstone,f,x,.822,.097,width,.133,.206)
}

function eaves(w:Chapel,f:Frame,a:number,b:number){
  const {body,trim}=w
  const width=b-a
  course(body.stone,0x956f60,f,a-.23,b+.23,eave,[
    [-1.128,0],[-1.126,.106],[-.988,.172],[-.827,.206],[-.58,.343],[-.579,.611],
    [-.437,.616],[-.39,.664],[-.328,.689],[-.226,.112],[-.122,.156],[-.038,.203],[.044,-.041],
  ])
  body.get('sheet').box(0x655b53,f,(a+b)*.5,eave-.27,.243,width+.681,.077,.714)
  const count=Math.floor(width/.537)
  for(let j=0;j<count;j++){
    const u=a+(j+.5)*width/count
    trim.stone.box(sandstone,f,u,eave-.664,.309,.255,.233,.37)
  }
}

function sidesOfNave(w:Chapel,f:Frame,s:number){
  const {body,trim}=w
  const render=body.get('whitewash')
  const a=s>0?stair-centre:centre-rear,b=s>0?rear-centre:centre-stair
  const run=b-a
  const lite=1.138,below=.968,lo=3.116,hi=5.273
  const slab=(l:number,r:number,y:number,v:number,c=cladding)=>{
    pier(render,c,f,l,r,y,v,-thickness*.5,thickness)
  }
  sill(w,f,a,-sideDoor)
  sill(w,f,sideDoor,b)
  for(const [l,r] of [[a,-sideDoor],[sideDoor,b]]){
    slab(l,r,-.029,lo,base)
    slab(l,r,hi,belt,base)
  }
  let begin=a
  for(let j=-4;j<=4;j++){
    const x=rhythm*j,r=j===0?sideDoor:below
    slab(begin,x-r,lo,hi,base)
    begin=x+r
    if(j!==0)opening(w,f,x,lo,hi,below,false,-.323)
  }
  slab(begin,b,lo,hi,base)
  slab(-sideDoor,sideDoor,4.389,belt,base)
  // V-grooves only in the lower render. The upper masonry was left plain.
  for(let j=0;j<11;j++){
    const h=.923+j*.574
    for(let i=-5;i<5;i++){
      const left=Math.max(a,i*rhythm+(i===0&&h<5.167?sideDoor:h>lo&&h<hi?below:0))
      const right=Math.min(b,(i+1)*rhythm-(i===-1&&h<5.167?sideDoor:h>lo&&h<hi?below:0))
      if(right<=left||Math.abs(left+right)<.01&&h<4.388)continue
      const u=(left+right)*.5
      const len=right-left
      trim.stone.box(0x835e4e,f,u,h,.008,len,.023,.023)
      trim.stone.box(0xb49982,f,u,h-.021,.011,len,.012,.026)
      const count=Math.max(1,Math.floor(len/1.49))
      for(let k=0;k<count;k++){
        const x=left+len*(k+(j%2===0?.266:.734))/count
        if(Math.abs(x)<2.06&&h<5.98)continue
        trim.stone.box(0x906e60,f,x,h+.287,.008,.013,.556,.019)
      }
    }
  }
  sidePortal(w,f,sideDoor,5)
  body.stone.box(sandstone,f,(a+b)*.5,belt,-.045,run,.413,.264)
  course(trim.stone,cream,f,a,b,belt,[[.139,.034],[.139,.204],[.232,.244],[.251,.044]])
  slab(a,b,belt,low)
  begin=a
  for(let j=-4;j<=4;j++){
    const x=j*rhythm
    slab(begin,x-lite,low,eave)
    cutArch(render,cladding,f,x,low,lite,top,eave,0,-thickness)
    opening(w,f,x,low,top,lite,true,-.48)
    begin=x+lite
  }
  slab(begin,b,low,eave)
  eaves(w,f,a,b)
  for(const x of [a+.207,b-.196]){
    const p=f.point(x,.189)
    trim.iron.post(0x62584d,p,.255,eave-.388,.083,.086,9)
    rod(trim.iron,iron,f.pos(x,.288,.189),f.pos(x,.165,.437),.087,8)
    for(let y=.941;y<eave-.473;y+=2.179)trim.iron.post(0x4e4943,p,y,y+.059,.098,.098,8)
  }
}

function landings(w:Chapel,s:number){
  const {body,trim}=w, render=body.get('whitewash')
  const f=face(stair*.5,s*(half+projection),s,0)
  const a=-stair*.5,b=-a
  const cut=(l:number,r:number,n:number,t:number)=>pier(render,cladding,f,l,r,n,t,-.493,.986)
  const wide=1.097
  cut(a,-wide,-.02,eave)
  cut(wide,b,-.02,eave)
  cut(-wide,wide,0,2.973)
  cut(-wide,wide,5.121,9.599)
  cut(-wide,wide,13.963,eave)
  opening(w,f,0,2.973,5.121,wide,false)
  opening(w,f,0,9.599,13.963,wide,false)
  for(const x of [-wide-.139,wide+.139]){
    trim.stone.box(limestone,f,x,4.009,.053,.236,2.453,.184)
    trim.stone.box(sandstone,f,x,11.816,.066,.288,4.668,.271)
    trim.stone.box(0xbca087,f,x,9.352,.166,.328,.553,.286)
  }
  body.stone.box(limestone,f,0,5.229,.089,2.809,.238,.222)
  body.stone.box(sandstone,f,0,14.319,.113,2.83,.769,.354)
  course(body.stone,sandstone,f,-1.682,1.682,14.61,[[-.128,.168],[-.112,.488],[.07,.613],[.156,.619],[.199,-.081]])
  sill(w,f,a,b)
  eaves(w,f,a,b)
}

function lantern(w:Chapel){
  const {body,trim}=w
  const pane=body.get('crownGlass')
  const roof=body.get('sheet')
  const at=(x:number,d:number,n:number)=>pos(x,d,n)

  const high=eave-.318
  const t=1.412
  const apex=25.77
  for(const s of sides){
    body.roof.quad(0x685748,at(0,high,s*half),at(0,apex,s*t),at(rear,apex,s*t),at(rear,high,s*half),8.56,35.44)
    rod(body.iron,copper,at(0,apex,s*t),at(rear,apex,s*t),.091,9)
    // The conch continues beyond the gable. Fill only between it and
    // the two copper roof verges, without cutting the inside of the vault.
    const bottom=(n:number)=>at(rear,Math.max(high,apseHeight+.154+Math.sqrt(Math.max(0,(eastAisle+.14)**2-n*n))),s*n)
    const upper=(n:number)=>at(rear,apex-(apex-high)*Math.max(0,(n-t)/(half-t)),s*n)
    const widths=[0,t,...Array.from({length:12},(_,i)=>t+(i+1)*(eastAisle+.134-t)/12),half]
    for(let i=1;i<widths.length;i++){
      const n=widths[i-1],m=widths[i]
      body.get('whitewash').quad(cladding,bottom(n),upper(n),upper(m),bottom(m))
    }
    body.get('whitewash').tri(cladding,at(0,high,s*half),at(0,apex,s*t),at(0,high,s*t))
    body.stone.quad(0xaa8b77,at(rear+.023,high,s*half),at(rear+.023,apex,s*t),at(rear+.023,apex+.219,s*t),at(rear+.023,high+.219,s*half))
  }
  let a=0
  for(const x of [windowAt(2),windowAt(4),windowAt(6)]){
    // Leave rectangular openings over the three corresponding vault bays.
    const b=x-rhythm*.264,d=x+rhythm*.264
    roof.box(copper,axis,(a+b)*.5,apex-.042,0,b-a,.104,t*2)
    for(const s of sides){
      const u=s>0?b:d
      body.get('whitewash').box(plaster,axis,u,25.101,0,.089,1.623,t*2+.24)
      body.get('whitewash').box(plaster,axis,x,25.101,t*s,d-b,1.623,.091)
      trim.iron.box(copper,axis,x,25.98,t*s,d-b+.113,.183,.107)
      roof.quad(copper,at(u,25.88,0),at(u,26.21,0),at(u,25.926,t*s),at(u,25.876,t*s))
      for(const m of [w.skylight,pane])m.quad(0xe4eff7,at(b,25.978,s*t),at(b,26.239,0),at(d,26.239,0),at(d,25.978,s*t),3,3)
      for(let i=0;i<5;i++){
        const u=b+(d-b)*i/4
        rod(trim.wood,deep,at(u,25.978,s*t),at(u,26.249,0),.044)
      }
    }
    a=d
  }
  roof.box(copper,axis,(a+rear)*.5,apex-.039,0,rear-a,.117,t*2)
  body.get('whitewash').box(cladding,axis,0,high+(apex-high)/2,0,.229,apex-high,t*2)
}

function ambulatoryRing(w:Chapel){
  const {body,trim}=w
  const wall=body.get('whitewash')
  const roof=body.get('sheet')
  const depth=12.039,drum=eastAisle+1.316
  const at=(j:number,r:number)=>point(rear+r*Math.cos(j),r*Math.sin(j))
  const p=(j:number,r:number,h:number)=>pos(rear+r*Math.cos(j),h,r*Math.sin(j))
  const span=Math.PI/8
  const r=.958
  // Each round window lies in a chord of the outer half-cylinder. The
  // neighbouring segments meet the actual corners of that chord.
  for(let i=-4;i<=4;i++){
    const c=i*span
    const a=Math.max(-Math.PI/2,c-span/2),b=Math.min(Math.PI/2,c+span/2)
    const cut=Math.asin(1.079/ambulatory)
    const v=i===-4?a:c-cut,u=i===4?b:c+cut
    const zone=(q:number,d:number)=>{
      if(q>=d)return
      const left=at(q,ambulatory),right=at(d,ambulatory),len=dist(left,right)
      const f=along(right,left)
      pier(wall,cladding,f,0,len,plinth,depth,-.508,1.054)
    }
    zone(a,v);zone(u,b)
    const l=at(v,ambulatory),d=at(u,ambulatory)
    const f=along(d,l),len=dist(l,d)
    if(i===-4||i===4)zone(v,u)
    else{
      const mid=len*.5,y=9.619
      for(let j=0;j<24;j++){
        const q=(k:number,t:number,n:number)=>{
          const a=k*tau/24
          const c=Math.cos(a),s=Math.sin(a)
          const b=t?Math.max(Math.abs(c)/mid,Math.abs(s)*.919):1/r
          return f.pos(mid+c/b,y+s/b,n)
        }
        for(const z of [0,-.96])wall.quad(cladding,q(j,0,z),q(j,1,z),q(j+1,1,z),q(j+1,0,z))
        wall.quad(sandstone,q(j,0,0),q(j,0,-.96),q(j+1,0,-.96),q(j+1,0,0))
        for(const source of [w.windows,body.get('crownGlass')])source.tri(0xd0e1e9,f.pos(mid,y,-.335),q(j,0,-.335),q(j+1,0,-.335))
      }
      outline(trim.wood,0x5e4433,f,mid,y,-.308,r,r,.062,24)
      for(let k=-2;k<=2;k++){
        const e=.291*k,dy=Math.sqrt(r*r-e*e)
        trim.wood.box(0x614733,f,mid+e,y,-.342,.044,2*dy,.054)
        trim.wood.box(0x614733,f,mid,y+e,-.332,2*dy,.043,.066)
      }
      pier(wall,cladding,f,0,len,i===0?4.407:plinth,y-1.087,-.467,.963)
      pier(wall,cladding,f,0,len,y+1.087,depth,-.467,.963)
    }
    for(let k=0;k<4;k++){
      const q=a+(b-a)*k/4,z=q+(b-a)/4
      const frame=along(at(z,ambulatory),at(q,ambulatory)),len=dist(at(z,ambulatory),at(q,ambulatory))
      if(Math.abs(q+z)>.126){
        body.stone.box(grey,frame,len*.5,.402,-.395,len+.085,.869,1.008)
        trim.stone.box(sandstone,frame,len*.5,.881,-.079,len+.057,.134,.436)
      }
      for(const h of [belt,depth-.224])body.stone.box(sandstone,frame,len*.5,h,-.073,len+.087,.368,.551)
      body.stone.box(0xa78871,frame,len*.5,depth,-.076,len+.116,.172,.955)
      trim.stone.box(0xbda381,frame,len*.5,depth-.575,.068,.297,.429,.435)
      roof.quad(copper,p(q,ambulatory+.555,depth+.106),p(q,drum,13.46),p(z,drum,13.46),p(z,ambulatory+.555,depth+.106),3.213,.832)
      rod(trim.iron,0x739784,p(q,ambulatory+.556,depth+.164),p(q,drum,13.464),.027,6)
      wall.quad(cladding,p(q,drum,10.448),p(q,drum,eave),p(z,drum,eave),p(z,drum,10.448),2.331,2.326)
      rod(body.stone,sandstone,p(q,drum,eave-.431),p(z,drum,eave-.431),.349,9)
      rod(body.stone,grey,p(q,drum,eave),p(z,drum,eave),.202,7)
      const atDome=(a:number,t:number)=>p(a,drum*Math.cos(t),eave+7.109*Math.sin(t))
      for(let j=0;j<16;j++){
        const t=j*Math.PI/32,e=t+Math.PI/32
        roof.quad(copper,atDome(q,t),atDome(q,e),atDome(z,e),atDome(z,t))
        rod(trim.iron,0x63917e,atDome(q,t),atDome(q,e),.033,5)
      }
    }
  }
  sidePortal(w,face(rear+ambulatory+.035,0,0,-1),1.031,8,true)
}

export function shell(w:Chapel){
  for(const s of sides){
    sidesOfNave(w,face(centre,s*half,s,0),s)
    landings(w,s)
    const f=face(rear,0,0,-1)
    pier(w.body.get('whitewash'),cladding,f,Math.min(s*half,s*7.16),Math.max(s*half,s*7.16),-.033,eave,-.467,.939)
  }
  lantern(w)
  ambulatoryRing(w)
  eaves(w,face(0,0,0,1),-half-projection,half+projection)
}
