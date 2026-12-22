import * as T from 'three'
import { along,dist,frame,Batch,type P,type V,random } from './geometry'
import { Work,wall,sides,shifted } from './mason'
import { reverse,casing,balusters,dado,architrave,ivory,putty,teak,darkOak,panel } from './joinery'
import { course,rod,raised } from './moulding'
import { exchangeAxis as axis,porticoHeight as level,auctionSpring as spring,auctionStart,
  auctionEnd,northDoor,southDoor,stage,saleSteps as seats,insideWall,arcadeWall,aisleWall,auctionColumns,bounds } from './boursePlan'
import { across,down,ceiling } from './bourseInside'
import { overheadGate,prop } from './world'

const {point,pos}=axis
const floor=level-seats.rise
const clay=0xd6c6ab, stone=0xbaa890, leaf=0x8e816b
const bottom=(r:number)=>floor+seats.rise*Math.max(0,Math.min(1,(r-seats.start)/(seats.end-seats.start)))
const crown=ceiling-.353

// The watercolour in Werner, p. 97 shows the traffic between the two
// doors crossing above a lower semicircular floor, protected by rails.
function benches(b:Work,t:Work){
  const planks=b.get('floorboards')
  const span=seats.end-seats.start
  const arm=seats.half
  const at=(d:number,a:number):P=>[stage+d*Math.cos(a),spring+d*Math.sin(a)]
  const ring=(d:number,a:number,y:number):V=>{
    const [u,n]=at(d,a)
    return pos(u,y,n)
  }
  function board(a:P,c:P,d:P,h:number,tone:number){
    const uv=([u,n]:P):P=>[u*.244,n*.471]
    planks.tri(tone,pos(a[0],h,a[1]),pos(c[0],h,c[1]),pos(d[0],h,d[1]),uv(a),uv(c),uv(d))
  }
  for(let i=0;i<80;i++){
    const a=i/80*Math.PI,d=(i+1)/80*Math.PI
    board([stage,spring],at(seats.start,a),at(seats.start,d),floor,0xf5ebdf)
    for(let j=0;j<seats.count;j++){
      const left=seats.start+span*j/seats.count,right=left+span/seats.count
      const h=bottom(right)
      const l=at(left,a),r=at(left,d),e=at(right,d),p=at(right,a)
      const tone=j%2?0xe5d6c6:0xeee7d6
      board(l,r,e,h,tone)
      board(e,p,l,h,tone)
      b.wood.quad(teak,ring(left,a,bottom(left)),ring(left,d,bottom(left)),ring(left,d,h),ring(left,a,h))
      t.wood.quad(darkOak,ring(left-.024,d,h-.035),ring(left-.024,d,h),ring(left-.024,a,h),ring(left-.024,a,h-.035))
      t.wood.quad(0x986842,ring(left-.024,a,h),ring(left-.024,d,h),ring(left+.002,d,h),ring(left+.002,a,h))
    }
    const l=at(seats.end,a),r=at(seats.end,d)
    const p:P=[l[0],9.412],q:P=[r[0],9.412]
    board(l,p,r,level,0xf5ebdf)
    board(p,q,r,level,0xf5ebdf)
  }
  for(const s of sides){
    const u=stage+s*arm,r=stage+s*seats.end,v=s>0?auctionEnd:auctionStart
    board([r,spring],[v,spring],[v,9.413],level,0xf5ebdf)
    board([v,9.413],[r,spring],[r,9.413],level,0xf5ebdf)
    wall(b.get('whitewash'),clay,down(spring),Math.min(r,u),Math.max(r,u),floor,level)
    const width=Math.abs(u-v)-.201
    balusters(b,t,shifted(axis,Math.min(u,v)+(s<0?.201:0),spring),width,level,level,.926)
    balusters(b,t,shifted(across(u),spring,0),seats.stairs,level,floor,.915)
    const edge=across(u)
    wall(b.wood,leaf,edge,spring,spring+seats.stairs,floor,level-.732)
  }
  b.wood.box(teak,axis,stage,(level+floor)/2,spring-.029,2*arm+.002,level-floor,.062)
  for(let i=0;i<seats.count;i++){
    const n=spring+(i+.5)*seats.stairs/seats.count
    const h=level-seats.rise*(i+1)/seats.count
    b.wood.box(teak,axis,stage,(floor+h-.04)/2,n,arm*2.03,h-floor+.04,seats.stairs/seats.count+.002)
    t.wood.box(darkOak,axis,stage,h-.02,n+.151,arm*2.03,.04,.073)
  }
}

function partition(b:Work,t:Work,u:number){
  const wash=b.get('whitewash')
  const f=across(u)
  const r=1.026,h=level+3.146
  const half=.172
  const spans=[[-insideWall,southDoor-r],[southDoor+r,northDoor-r],[northDoor+r,insideWall]]
  for(const [a,d] of spans)wash.box(clay,f,(a+d)/2,(level+ceiling)/2,0,d-a,ceiling-level,2*half)
  for(const side of sides){
    const face=side>0?shifted(f,0,half):reverse(shifted(f,0,-half))
    for(const [a,d] of spans)dado(b,t,face,Math.min(a*side,d*side),Math.max(a*side,d*side),level,1.083,leaf)
    course(b.wood,ivory,face,-insideWall,insideWall,ceiling,architrave)
    for(const x of [southDoor,northDoor]){
      casing(b,t,face,x*side,level,r*2,h-level)
      if(side>0){
        wash.box(clay,f,x,(h+ceiling)/2,0,r*2+.002,ceiling-h,.343)
        overheadGate(bounds(u-.323,u+.323,x-r,x+r),h-.118)
        b.wood.box(putty,f,x,level+.012,0,r*2,.03,.399)
      }
    }
  }
  // Fold both leaves towards the larger space on the outside of the room.
  const out=u===auctionStart?-1:1
  for(const x of [southDoor,northDoor]){
    for(const side of sides){
      const base=frame(point(u+out*.166,x+side*(r-.041)),axis.dx*out,axis.dz*out)
      const inside=side===out?reverse(shifted(base,.991,0)):base
      b.wood.box(leaf,inside,.499,level+1.566,0,.996,3.126,.088)
      for(const [y,height] of [[.444,.616],[1.552,1.265],[2.666,.634]]){
        panel(t.wood,inside,.497,level+y,.039,.726,height,putty,0xb0a38b)
      }
      const lock=side===out?.121:.869
      t.iron.box(0x85704e,inside,lock,level+1.237,.071,.077,.201,.054)
      rod(t.iron,0xbc9441,inside.pos(lock,level+1.255,.093),inside.pos(lock,level+1.255,.139),.027,7)
      rod(t.iron,0xa8864f,inside.pos(lock,level+1.255,.132),inside.pos(lock+(side===out?.153:-.153),level+1.242,.132),.023)
      prop(bounds(u+out*.163,u+out*1.164,x+side*(r-.099),x+side*(r+.012)))
    }
  }
}

function bowl(b:Work,t:Work){
  const wash=b.get('whitewash')
  for(let i=1;i<arcadeWall.length;i++){
    const [x,n]=arcadeWall[i-1],[u,m]=arcadeWall[i]
    const f=along(point(x,n),point(u,m))
    const w=dist(point(x,n),point(u,m))
    const inner=shifted(reverse(f),0,.074)
    const outer=shifted(f,0,.071)
    wash.box(0xe4d6bc,f,w*.5,(ceiling+level)*.5,0,w+.006,ceiling-level,.147)
    dado(b,t,inner,-w-.001,.001,level,.913,0xc0ad8e,false)
    dado(b,t,outer,-.001,w+.001,level,1.148,leaf,false)
    course(t.wood,ivory,outer,-.006,w+.006,ceiling,architrave)
    // Slender panes in the high light behind the colonnade.
    const bottom=level+3.111
    wall(b.wood,0x514636,inner,-w+.031,-.032,bottom,bottom+.599,.01)
    for(const y of [bottom,bottom+.303,bottom+.599])b.wood.box(putty,inner,-w/2,y,.037,w+.013,.039,.038)
    for(let j=0;j<4;j++)t.wood.box(putty,inner,-w*(j+.5)/4,bottom+.309,.03,.024,.603,.041)
    if(i===1||i===arcadeWall.length-1){
      const d=i===1?x:u
      const face=across(d,i===1?-1:1)
      wall(wash,clay,face,i===1?-4.049:spring,i===1?-spring:4.049,level,ceiling)
    }
  }
  // The passing corridor has its own wall, tangent to the central arc.
  for(let i=1;i<aisleWall.length;i++){
    const [u,n]=aisleWall[i-1],[r,m]=aisleWall[i]
    const face=along(point(u,n),point(r,m))
    const w=dist(point(u,n),point(r,m))
    wall(wash,0xe8dec6,face,-.006,w+.006,level,ceiling)
    dado(b,t,face,0,w,level,1.113,leaf)
    course(b.wood,ivory,face,-.006,w+.006,ceiling,architrave)
  }
  const radius=8.339
  for(let i=0;i<64;i++){
    const a=Math.PI*i/64,d=a+Math.PI/64
    const p=(a:number)=>point(stage+Math.cos(a)*radius,spring+Math.sin(a)*radius)
    const f=along(p(a),p(d)),w=dist(p(a),p(d))
    b.get('whitewash').box(ivory,f,w/2,ceiling-.149,0,w+.01,.355,.454)
    course(b.wood,putty,f,-.009,w+.009,ceiling,architrave)
    b.wood.box(leaf,f,w/2,crown+.04,.033,w+.003,.078,.494)
  }
  for(const [x,n] of auctionColumns){
    const p=point(x,n),base=level
    const angle=Math.atan2(n-spring,x-stage)
    const a=Math.atan2(axis.dz,axis.dx)-angle
    const f=frame(p,Math.cos(a),Math.sin(a))
    const v=b.get('whitewash')
    v.box(stone,f,0,base+.132,0,.445,.269,.445)
    v.post(ivory,p,base+.252,crown-.344,.163,.128,20)
    v.post(0xdacdb3,p,crown-.348,crown-.119,.137,.178,18)
    v.box(putty,f,0,crown-.065,0,.407,.132,.408)
    for(const [y,r,d,rise] of [
      [base+.228,.221,.209,.071],[base+.297,.198,.168,.042],[base+.341,.163,.185,.034],
      [crown-.362,.146,.151,.044],[crown-.239,.149,.182,.056],[crown-.19,.192,.192,.069]
    ])t.wood.post(ivory,p,y,y+rise,r,d,18)
  }
}

function skylight(b:Work,t:Work){
  const light=new Batch()
  const rnd=random(1816)
  const x=stage-8.904,w=17.808
  const n=-7.824,z=6.131
  const y=ceiling-.112
  const nx=26,nz=10
  for(let i=0;i<=nx;i++){
    const a=x+w*i/nx
    const r=x+w*(i+1)/nx
    const edge=i===0||i===nx
    b.wood.box(edge?putty:leaf,axis,a,y-.012,n+z/2,edge?.186:i%2?.027:.048,edge?.212:.101,z+.093)
    if(i===nx)break
    for(let j=0;j<nz;j++){
      const p=n+z*j/nz,d=p+z/nz
      const colour=new T.Color(0xfffdf4).multiplyScalar((.89+.099*rnd())*(.914+.09*Math.sin(j/9*Math.PI)))
      light.quad(colour.getHex(),pos(a,y,p),pos(a,y,d),pos(r,y,d),pos(r,y,p))
    }
  }
  for(let j=0;j<=nz;j++){
    const edge=j===0||j===nz,m=n+z*j/nz
    b.wood.box(edge?ivory:leaf,axis,x+w/2,y-.027,m,w+.158,edge?.233:.079,edge?.173:.029)
    if(edge)raised(t.wood,putty,down(m,j===0?1:-1),j===0?stage:-stage,y-.07,.023,w+.115,.134,.107,.041)
  }
  const lamp=light.mesh(b.group,new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(.873,.917,.963),side:T.DoubleSide}),false)!
  lamp.name='Auktionssalen skylight'
}

export function auction(parent:T.Group){
  const b=new Work(),t=new Work()
  benches(b,t)
  for(const u of [auctionStart,auctionEnd])partition(b,t,u)
  bowl(b,t)
  skylight(b,t)
  const centre=point(stage,0)
  b.finish(parent,'Auktionssalen',centre,107)
  t.finish(parent,'Auktionssalen details',centre,46)
}
