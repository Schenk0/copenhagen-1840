import {along,dist,type P,type Frame} from '../geometry'
import {type Work,wall,sash,plankDoor,archFace,bead,sides,cornice} from '../mason'
import {front,type Exterior} from '../wing'
import {through} from '../archway'
import type {Plan} from '../courts'
import {dormer,pitched} from '../pitched'
import {rod} from '../moulding'
import {glass,fanlight} from '../windows'
import {boundary,chapelPlan,college,northPlan,southReturn,tau,tree} from './site'
import {archTop,gold,granite,gunmetal,ledge,lightStone,outline,pointed,sandstone,sphere} from './carving'

const red=0xb06d52,clay=0xad5740,frameColour=0x826b4c,sill=0xb48c68
const paint=0xa28865
const students:Exterior={
  family:'red',colour:red,wood:0x544331,sash:frameColour,cap:sill,bays:10,
  rows:[[1.493,3.682],[5.225,7.453]],cellar:true,
}

function pitch(b:Work,mid:Work,plan:Plan,y:number,rise:number,stacks:number[],tile=clay){
  const [a,d]=plan
  const head=[a,d].map(([x,z],i):P=>[(x+plan[3-i][0])*.5,(z+plan[3-i][1])*.5])
  const h=y+rise
  for(const [i,p] of plan.entries()){
    const q=plan[(i+1)%4]
    const len=dist(p,q)
    const f=along(p,q)
    const l=f.pos(-.159,y,.316),r=f.pos(len+.159,y,.316)
    const upper=(j:number)=>[head[j][0],h,head[j][1]] as [number,number,number]
    if(i===0||i===2){
      b.roof.quad(tile,l,upper(i===0?0:1),upper(i===0?1:0),r,len/2.09,Math.hypot(rise,4.954)/1.984)
      b.wood.box(0x87674e,f,len*.5,y-.018,.137,len+.125,.107,.416)
    }else{
      const k=i===1?1:0
      b.get('red').tri(red,f.pos(-.031,y,0),upper(k),f.pos(len+.031,y,0))
      rod(mid.wood,0x985e41,l,upper(k),.073,6)
      rod(mid.wood,0x985e41,r,upper(k),.073,6)
    }
  }
  rod(b.wood,0x8c4a34,[head[0][0],h,head[0][1]],[head[1][0],h,head[1][1]],.109,8)
  const gable=along(head[0],head[1])
  for(const n of stacks){
    const u=n*dist(head[0],head[1])
    b.get('red').box(0xa06649,gable,u,h+.13,0,.812,2.619,.774)
    b.get('red').box(0xb28160,gable,u,h+1.191,0,.926,.216,.879)
    b.stone.box(0x97816a,gable,u,h+1.386,0,1.027,.149,.942)
    b.iron.box(0x3f3023,gable,u,h+1.467,0,.611,.041,.569)
  }
}

function pediment(b:Work,mid:Work,f:Frame,x:number,low:number,w:number,rise:number){
  const p=f.pos
  b.get('red').tri(0xba7350,p(x-w,low-.014,.206),p(x,low+rise,.206),p(x+w,low-.014,.206))
  for(const s of sides){
    rod(b.stone,sill,p(x+s*w,low,.261),p(x,low+rise,.261),.129,5)
    rod(mid.stone,0xdec59e,p(x+s*w,low-.163,.236),p(x,low+rise-.163,.236),.048,5)
    b.get('red').tri(red,p(x+s*w,low,.206),p(x,low+rise,.206),p(x,low,-4.526))
  }
  const h=low+rise*.413
  outline(mid.stone,0xc3ac84,f,x,h,.24,.373,.373,.062,16)
  for(let j=0;j<16;j++){
    const at=(i:number)=>p(x+.343*Math.cos(i*tau/16),h+.341*Math.sin(i*tau/16),.233)
    b.iron.tri(gunmetal,p(x,h,.233),at(j),at(j+1))
  }
}

function northWing(b:Work,mid:Work){
  const [a,d,e,g]=northPlan
  const body={body:b,trim:mid}
  const y=8.816
  front(body,along(a,d),dist(a,d),y,{...students,bays:14,cellar:false},723)
  front(body,along(e,g),dist(e,g),y,{...students,bays:16,door:[5,9,13],blind:[0,1,2],cellar:false},813)
  front(body,along(g,a),dist(g,a),y,{...students,bays:3,cellar:false},921)
  const gate=along(d,e),width=dist(d,e)
  front(body,gate,width,y,{...students,bays:2,cellar:false,centres:[2.79,9.037]},759)
  pitch(b,mid,northPlan,y,5.085,[.121,.376,.726,.934])
  for(const u of [4.127,7.22]){
    b.wood.box(0x4d3924,gate,u,y+.964,.064,1.034,1.081,.143)
    mid.wood.box(0x9c6f4a,gate,u,y+.409,.099,1.171,.111,.193)
    for(let i=0;i<5;i++)mid.wood.box(0x583f30,gate,u+(i-2)*.189,y+.978,.159,.059,.951,.093)
  }
  outline(mid.get('red'),0xce9067,gate,width*.5,y+3.45,.062,.409,.391,.078)
  for(let j=0;j<14;j++){
    const p=(i:number)=>gate.pos(width*.5+.382*Math.cos(i*tau/14),y+3.45+.369*Math.sin(i*tau/14),.054)
    b.iron.tri(gunmetal,gate.pos(width*.5,y+3.45,.054),p(j),p(j+1))
  }
}

function southWing(b:Work,mid:Work){
  const {south:f,length:w,depth,portal,opening}=college
  const divider=27.93
  const body={body:b,trim:mid}
  const low:Plan=[f.point(0,0),f.point(divider,0),f.point(divider,-depth),southReturn]
  const tall:Plan=[low[1],f.point(w,0),f.point(w,-depth),low[2]]
  const stucco:Exterior={...students,rows:[...students.rows,[8.399,10.079]],bays:11}
  const y=8.719,high=11.431
  const wing={p:tall,gate:[portal-divider,portal-divider,opening] as [number,number,number]}
  const spring=2.856,rise=1.38,top=spring+rise
  front(body,f,divider,y,{...students,bays:11,blind:[7]},537)
  front(body,along(low[2],low[3]),dist(low[2],low[3]),y,{...students,bays:10,door:[3,7],blind:[8,9]},592)
  const end=along(low[3],low[0])
  front(body,end,dist(low[3],low[0]),y,{...students,bays:3},703)
  pitch(b,mid,low,y,4.693,[.129,.398,.76])
  for(const u of [3.74,11.86,21.98])dormer(b,f,u,y,-.492,557+u,true,clay)
  const tower=along(tall[0],tall[1])
  front(body,tower,w-divider,high,{...stucco,door:[3]},416,{x:portal-divider,w:opening,top})
  front(body,along(tall[2],tall[3]),w-divider,high,{...stucco,door:[2,6]},519,{x:w-portal,w:opening,top})
  front(body,along(tall[1],tall[2]),depth,high,{...stucco,bays:3},836)
  wall(b.get('red'),red,along(tall[3],tall[0]),0,depth,y-.042,high)
  through(b,mid,wing,spring,rise,false,0x714833)
  pitch(b,mid,tall,high,4.809,[.103,.291,.591,.924])
  for(const u of [4.94,21.54])dormer(b,tower,u,high,-.496,491+u,true,clay)
  pediment(b,mid,tower,13.37,high,3.424,2.405)
}

function chapelLight(b:Work,mid:Work,f:Frame,x:number,id:number){
  const low=5.614,h=8.341,r=.777
  const f0=archFace(f,x,h,r,r)
  const crown=pointed(f,x,h,r,r)
  archTop(b.get('red'),red,crown,0,h+r+.017)
  const n=-.212
  const a=f.pos(x-r,low,n),d=f.pos(x-r,h,n),e=f.pos(x+r,h,n),g=f.pos(x+r,low,n)
  glass(b.panes,frameColour,id,a,d,e,g,fanlight)
  for(let i=0;i<18;i++){
    const t=i*Math.PI/18,u=(i+1)*Math.PI/18
    b.wood.tri(0x3c3930,f.pos(x,h,n),f0(t,0,n),f0(u,0,n))
    b.get('red').quad(red,f0(t,0,n),f0(t,0,0),f0(u,0,0),f0(u,0,n))
    if(i%3===0)rod(mid.wood,paint,f.pos(x,h,n+.023),f0(t,0,n+.023),.027)
  }
  bead(b.get('red'),0xaf633e,f0,.015,-.013,.105,16)
  bead(mid.wood,paint,f0,0,n,.071,16)
  b.stone.box(ledge,f,x,low-.061,-.026,1.803,.127,.477)
  for(const s of sides){
    b.get('red').box(red,f,x+(r+.061)*s,(low+h)*.5,-.106,.132,h-low,.381)
    b.wood.box(0x7d6142,f,x+r*s,(low+h)*.5,n+.041,.082,h-low,.136)
    mid.wood.box(paint,f,x+.384*s,(low+h)*.5,n+.044,.043,h-low,.081)
  }
  for(let j=0;j<=7;j++){
    const y=low+j*(h-low)/7
    mid.wood.box(paint,f,x,y,n+.043,r*2,.048,.077)
  }
  b.wood.box(paint,f,x,(low+h)*.5,n+.059,.079,h-low,.078)
}

// The clock was mounted in 1780. A striking bell returned to the
// courtyard after the bombardment of 1807 silenced the cathedral clock.
function clock(b:Work,mid:Work,f:Frame,x:number){
  const high=12.89,face=11.424,r=.876
  const p=f.pos
  const w=2.153
  b.get('red').box(red,f,x,high/2,.567,2*w,high,1.357)
  b.stone.box(granite,f,x,.398,.637,2*w+.027,.812,1.334)
  for(const s of sides){
    b.get('red').box(0xb8754f,f,x+s*(w-.242),high*.504,1.286,.49,high,.161)
    b.stone.box(sill,f,x+s*(w-.242),.331,1.297,.539,.694,.346)
    b.stone.box(sandstone,f,x+s*(w-.242),high-.241,1.32,.585,.127,.418)
    b.roof.tri(clay,p(x+s*w,high,1.555),p(x,high+1.231,1.555),p(x,high+1.231,-3.895))
    b.get('red').tri(red,p(x+s*w,high,1.376),p(x,high+1.253,1.376),p(x,high,1.376))
    rod(b.stone,sill,p(x+s*(w+.124),high,1.426),p(x,high+1.258,1.426),.127,6)
    b.stone.box(ledge,f,x+s*.969,2.088,1.363,.144,3.126,.287)
  }
  b.stone.box(sill,f,x,high-.097,1.327,2*w+.354,.206,.46)
  const offset=along(f.point(0,1.292),f.point(1,1.292))
  plankDoor(mid,offset,x,1.781,.427,2.65,0x765033)
  for(let i=0;i<3;i++)b.stone.box(granite,f,x,.061+.092*i,2.006-i*.24,2.424-i*.123,.16+i*.185,.347)
  const q=archFace(offset,x,3.086,.874,.727)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/16,d=(i+1)*Math.PI/16
    mid.wood.tri(0x413731,p(x,3.086,1.377),q(a,0,.085),q(d,0,.085))
    if(i%2===0)rod(mid.wood,paint,p(x,3.086,1.393),q(a,0,.106),.023)
  }
  bead(b.stone,sandstone,q,.055,.116,.096,16)
  sash(b,mid,along(f.point(0,1.449),f.point(1,1.449)),{x,width:1.101,y:6.11,h:2.271,id:734,frame:paint,trim:sill})
  b.stone.box(sill,f,x,9.956,1.314,2*w+.24,.151,.448)
  outline(b.stone,lightStone,f,x,face,1.389,r+.091,r+.091,.084,24)
  outline(mid.iron,gold,f,x,face,1.458,r,r,.021,32)
  const pos=(a:number,radius:number,n:number)=>p(x+radius*Math.sin(a),face+radius*Math.cos(a),n)
  for(let j=0;j<48;j++){
    const a=j*tau/48,d=(j+1)*tau/48
    b.iron.tri(gunmetal,pos(a,r+.039,1.429),pos(d,r+.039,1.429),p(x,face,1.429))
    rod(mid.iron,gold,pos(a,r-.041,1.456),pos(a,j%4?.772:.691,1.456),j%4?.008:.023)
    if(j%4===0)rod(mid.iron,gold,pos(a-.043,.688,1.455),pos(a+.043,.688,1.455),.013)
  }
  for(const [angle,span] of [[-8.75*tau/12,.513],[-.75*tau,.747]]){
    rod(mid.iron,gold,pos(angle,-.168,1.486),pos(angle,span,1.486),.027,6)
    sphere(mid.iron,gold,f,x+span*.692*Math.sin(angle),face+span*.692*Math.cos(angle),1.497,.043,7)
  }
  sphere(mid.iron,gold,f,x,face,1.507,.077,8)
}

function chapel(b:Work,mid:Work){
  const p=chapelPlan
  const y=10.291
  for(const j of [0,2]){
    const f=along(p[j],p[j+1]),w=dist(p[j],p[j+1])
    const walling=b.get('red')
    const low=5.614,h=8.341,r=.777
    const count=j===0?4:5
    for(let i=0;i<count;i++){
      const l=w*i/count,d=w*(i+1)/count,x=(l+d)*.5
      const width=j===0?1.595:1.393
      wall(walling,red,f,l,d,-.047,1.467)
      wall(walling,red,f,l,x-width/2,1.467,3.513)
      wall(walling,red,f,x+width/2,d,1.467,3.513)
      sash(b,mid,f,{x,width,y:1.467,h:2.046,id:727+i*7+j,frame:frameColour,small:true})
      b.wood.box(0x493729,f,x,.561,.017,1.113,.491,.049)
      for(let k=0;k<8;k++)mid.iron.box(gunmetal,f,x+(k-3.5)*.122,.561,.057,.032,.527,.071)
      wall(walling,red,f,l,d,3.513,low)
      wall(walling,red,f,l,x-r,low,h+r+.015)
      wall(walling,red,f,x+r,d,low,h+r+.015)
      wall(walling,red,f,l,d,h+r+.015,y)
      chapelLight(b,mid,f,x,831+3*i+j)
    }
    cornice(b,f,w,y-.016,sill)
    for(const s of sides){
      const x=w*(.5+s*(j===0?.241:.291))
      walling.box(0xc87d58,f,x,y*.5,.1,.547,y,.244)
      b.stone.box(sill,f,x,y-.388,.124,.674,.143,.393)
      b.stone.box(0xb3916b,f,x,.183,.092,.669,.448,.419)
    }
    if(j===0)pediment(b,mid,f,w*.5,y,w*.257,2.191)
    else clock(b,mid,f,w*.5)
  }
  for(const j of [1,3]){
    const a=along(p[j],p[(j+1)%4])
    wall(b.get('red'),red,a,0,dist(p[j],p[(j+1)%4]),8.484,y)
  }
  pitched(b,p,y,4.576,clay,.381)
}

function court(b:Work,mid:Work){
  for(let i=1;i<boundary.length;i++){
    const a=boundary[i-1],d=boundary[i]
    const w=dist(a,d),f=along(a,d)
    b.get('red').box(0xaa7359,f,w*.5,1.488,0,w+.09,3.015,.412)
    b.roof.quad(clay,f.pos(0,2.973,-.331),f.pos(0,3.137,.342),f.pos(w,3.137,.342),f.pos(w,2.973,-.331),w*.479,.35)
    b.stone.box(0x93806a,f,w*.5,.234,0,w,.517,.467)
    for(let j=0;j<w;j+=3.416)b.get('red').box(red,f,j,1.464,0,.47,2.931,.722)
  }
  for(let j=0;j<10;j++){
    const at=(i:number):P=>[tree[0]+1.734*Math.cos(i*tau/10),tree[1]+1.734*Math.sin(i*tau/10)]
    const a=at(j),d=at(j+1),f=along(a,d)
    const w=dist(a,d)
    b.wood.box(0x927357,f,w/2,.447,0,w+.048,.093,.438)
    b.wood.box(0x715235,f,.174,.241,0,.113,.491,.303)
    mid.wood.box(0x85603e,f,.184,.517,.174,.117,1.014,.117)
    mid.wood.box(0x916742,f,w/2,.89,.172,w+.082,.134,.078)
  }
}

export function regensen(b:Work,mid:Work){
  southWing(b,mid)
  northWing(b,mid)
  chapel(b,mid)
  court(b,mid)
}
