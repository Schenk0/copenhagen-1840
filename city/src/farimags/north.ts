import * as T from 'three'
import {finishDomestic,leafy} from '../backyards/domesticPlants'
import {promenade} from '../company'
import {postMill} from '../defence/post'
import {blades} from '../defence/sails'
import {deck} from '../defence/site'
import {pig} from '../exercise/sties'
import {turn} from '../faelled/site'
import {Yard,dray,floor,rail,stand,tether} from '../faelled/yard'
import {Batch,dist,random,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {waterTime} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {block,cargo,iron,oak,tar} from '../stadsgrav/kit'
import {texture} from '../surfaces'
import soil from '../../assets/rosenborg/grass_path_2.webp'
import {beam,ring} from '../timbers'
import {mill,mills,pens} from './site'

const {PI,cos,sin}=Math

function weighing(w:Yard,f:Frame){
  const put=dress(f)
  for(const s of sides){
    const u=4.613+s*1.873
    const h=floor(f,u,-8.351)
    w.body.wood.box(oak,f,u,h+1.251,-8.351,.194,2.788,.211)
    block(f,u,-8.351,.225,.246)
  }
  const h=floor(f,4.613,-8.351)
  const p=(u:number,y:number,n=0)=>f.pos(4.613+u,h+y,-8.351+n)
  beam(w.body.wood,tar,p(-2.141,2.459),p(2.144,2.459),.25,.211)
  rod(w.body.iron,iron,p(0,2.535),p(0,1.96),.022)
  ring(w.body.iron,iron,f,4.613,h+2.059,-8.351,.117,.018)
  for(const s of sides){
    rod(w.body.iron,iron,p(0,1.986),p(s*1.3,1.986+.156*s),.033)
    for(let i=0;i<5;i++){
      const a=i*PI*.4
      rod(w.trim.iron,iron,p(s*1.161,1.986+.136*s),p(s*1.161+.471*cos(a),.812+.136*s,.472*sin(a)),.012)
    }
    const at=f.point(4.613+s*1.161,-8.351)
    w.body.iron.post(0x806344,at,h+.694+.136*s,h+.81+.136*s,.279,.51,12)
    if(s<0)put('sack',3.452,h+.678,-8.351,.31,.773)
    else for(let j=0;j<3;j++){
      w.body.iron.post(iron,f.point(5.572+.186*j,-8.351),h+.934,h+1+j*.071,.088,.071)
    }
  }
  block(f,4.613,-8.351,3.54,.941)
  cargo(f,'sack',2.013,-10.133,.471)
  cargo(f,'sack',2.569,-9.843,-.182)
  cargo(f,'sack',2.773,-10.422,.089)
  cargo(f,'case',7.111,-7.696)
  stand(f,3.713,-9.259,3.462,-8.431,3,'tend')
  stand(f,6.712,-9.747,5.854,-8.191,8,'watch')
}

function millYard(parent:T.Group,f:Frame,id:number){
  const w=new Yard()
  const b=w.body.stone
  const p=f.point(0,0),h=floor(f)
  const raised=new T.Group()
  raised.position.y=h-deck
  parent.add(raised)
  postMill(w,mills[id],id===0?3:5)
  b.post(0x7d705e,p,deck-1.046,deck+.102,3.814,3.321,12)
  w.finish(raised,mills[id].name,f,576,153)
  const rotate=blades(raised,mills[id],id===0?3:5)
  const a=new Yard()
  if(!id)weighing(a,f)
  const drayAt=turn(f,9.643,4.97,-.271)
  dray(a,drayAt,'field')
  tether(a.body.group,drayAt,2.949,0,0,id?1:2)
  stand(drayAt,2.264,-1.384,2.751,0,8,'tend')
  stand(drayAt,-.872,1.746,.147,.283,2,'talk')
  stand(drayAt,-1.728,2.087,-.829,1.437,id?10:3,'watch')
  const h1=cargo(f,'table',6.494,-.481)
  const put=dress(f)
  put('pail',6.118,h1,-.614,.08)
  put('board',6.835,h1,-.413)
  stand(f,7.138,-1.349,6.414,-.5,8,'tend')
  for(let j=0;j<4;j++)cargo(f,'sack',5.631+j*.55,.76,.411*j)
  for(const s of sides){
    const x=-5.533,n=1.881*s
    cargo(f,'sack',x,n,.682*s)
    cargo(f,'sack',x-.46,n-.14,.154*s)
    cargo(f,'sack',x-.22,n+.417,.337)
  }
  a.finish(parent,'Korn og Vogne',f,254)
  return (time:number,eye:P)=>{
    if(!(raised.visible=dist(eye,p)<552))return
    rotate(time)
  }
}

// The pens are open to the rain. Follow the actual uneven earth in both
// yards and break the edges up where traffic churns the ground into sod.
function wallow(w:Yard,b:Batch,f:Frame,seed:number){
  const r=random(127+seed)
  const at=(i:number,j:number)=>{
    const x=(i-6)*.909+.141*sin(j*13+i)
    const n=(j-5)*.951+.184*cos(i*7+j)
    return f.pos(x,floor(f,x,n)+.026,n)
  }
  for(let j=0;j<10;j++)for(let i=0;i<12;i++){
    const c=j<1?0x816249:(j+i)%7===0?0x8f6641:0x835939
    b.quad(c,at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),.978,.918)
  }
  for(let i=0;i<93;i++){
    const u=(r()-.5)*8.937,v=(r()-.5)*7.887
    const p=f.pos
    const y=floor(f,u,v)+.048
    w.trim.wood.tri(i%3?0xb59146:0xc2ae77,p(u,y,v),p(u+.017,y+.016,v-.014),p(u+.237*r(),y+.014,v+.316*r()))
  }
}

function frontRail(w:Yard,f:Frame){
  const b=w.body.wood,n=4.947
  for(let j=0;j<6;j++){
    const x=(j-2.5)*2.254,h=floor(f,x,n)
    b.post(oak,f.point(x,n),h-.092,h+.943+.113*sin(j),.073,.052,6)
    if(!j)continue
    for(const k of [.286,.716])beam(b,tar,f.pos(x,h+k,n-.057),
      f.pos(x-2.254,floor(f,x-2.254,n)+k,n-.057),.096,.089)
  }
}

function sty(w:Yard,f:Frame,animals:Batch,earth:Batch,seed:number){
  const {body,trim}=w
  const r=random(seed*331)
  wallow(w,earth,f,seed)
  frontRail(w,f)
  rail(w,f.point(-5.641,-4.947),f.point(5.641,-4.947),'boards')
  for(const s of sides){
    rail(w,f.point(5.641*s,-4.947),f.point(5.641*s,4.947),'hurdle')
  }
  block(f,0,0,11.132,9.829)
  const y=floor(f,0,-3.742)
  for(let i=-1;i<=1;i++){
    const u=4.518*i
    for(const n of [-4.774,-2.262]){
      const foot=floor(f,u,n)
      body.wood.box(oak,f,u,foot+.562,n,.134,1.356,.126)
    }
  }
  body.wood.box(tar,f,0,y+.41,-4.751,9.183,1.386,.174)
  body.wood.box(oak,f,0,y+1.143,-2.276,9.248,.153,.177)
  for(const s of sides){
    body.wood.box(tar,f,s*4.547,y+.516,-3.52,.092,1.452,2.546)
    body.wood.tri(tar,f.pos(s*4.547,y+1.197,-4.871),f.pos(s*4.547,y+1.639,-3.563),
      f.pos(s*4.547,y+1.197,-2.269))
    body.wood.quad(0x625042,f.pos(-4.784,y+1.145,-3.537+s*1.637),
      f.pos(-4.784,y+1.684,-3.537),f.pos(4.784,y+1.684,-3.537),f.pos(4.784,y+1.145,-3.537+s*1.637),5,1.711)
    body.wood.box(oak,f,s*.242,floor(f,0,3.327)+.221,3.321,.068,.271,1.721)
  }
  trim.wood.box(0x966d41,f,0,floor(f,0,3.327)+.168,3.321,.496,.123,1.647)
  let id=seed
  for(const [x,n,yaw] of [[-1.045,2.979,0],[1.106,3.479,PI],[-3.446,.583,.491],[2.941,-1.161,.89],
    [3.864,1.117,2.833],[-2.381,-1.017,-1.773],[1.741,.809,-.447]]){
    const k=.711+.343*r(),a=turn(f,x,n,yaw)
    const v=floor(a)-.013
    pig(animals,{...a,pos:(u,y,t)=>a.pos(k*u,v+y*k,t*k)},Math.atan2(a.dz,a.dx),k,id++)
  }
}

function keepers(parent:T.Group){
  const f=pens,w=new Yard()
  const animals=new Batch(),earth=new Batch()
  for(const s of sides)sty(w,turn(f,s*7.61,-1.188),animals,earth,s>0?14:7)
  earth.mesh(w.body.group,new T.MeshStandardMaterial({map:texture(soil,true),roughness:.976,
    side:T.DoubleSide,vertexColors:true}),false)
  const hide=new T.MeshStandardMaterial({roughness:.837,vertexColors:true,side:T.DoubleSide})
  hide.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float stepTime=seconds*(1.158+.26*sin(uv.y))+uv.y;
      float snuffle=sin(3.21*stepTime)+.38*sin(7.664*stepTime);
      transformed.y+=uv.x*(.033*snuffle+.122*smoothstep(.647,.946,sin(.574*stepTime)));
      transformed.x+=.056*sin(1.614*stepTime)*uv.x;
    `)
  }
  const rooting=animals.mesh(w.trim.group,hide)!
  rooting.name='Svinene paa Sortedamsagrene'
  rooting.userData.moving=true
  const heap=floor(f,-11.638,6.23)
  for(let j=0;j<34;j++){
    const u=-10.371+1.47*sin(j*.814),v=6.112+.911*cos(j*.628)
    const h=floor(f,u,v)
    w.body.stone.post(j%2?0x614f36:0x53332a,f.point(u,v),h-.115,h+.172+.144*sin(3*j),.28,.116,6)
  }
  for(const x of [-12.342,-9.173])w.body.wood.post(oak,f.point(x,6.214),heap-.213,heap+1.316,.059)
  rod(w.body.wood,oak,f.pos(-12.432,heap+1.198,6.214),f.pos(-9.032,heap+1.198,6.214),.043)
  for(let i=0;i<4;i++){
    const x=-12.229+i*.758
    const c=[0xaf9281,0x956456,0x6a5654,0x887459][i]
    w.cloth.patch(4,4,.651,{field:c,trim:0x5c4832,braid:0},(u,v)=>{
      const h=heap+1.191-.513*v-.21*v*sin(u*PI)
      return {p:f.pos(x+.679*u,h,6.214+.849*v),grain:[u*.624,v*.83],slack:.069*v,hem:v}
    })
  }
  stand(f,-8.156,6.361,-10.212,6.537,3,'stoop')
  for(let i=0;i<5;i++)w.body.stone.post(i%2?0x564028:0x624b34,f.point(-11.124+.371*i,6.211+.353*sin(i)),
    heap-.143,heap+.471+.36*cos(i*3),1.124,.247,8)
  block(f,-10.535,6.274,3.653,2.237)
  cargo(f,'washTub',4.72,5.497)
  cargo(f,'waterPail',5.571,5.349,.313)
  cargo(f,'case',7.582,5.728,.048)
  stand(f,4.517,4.628,4.716,5.461,8,'stoop')
  stand(f,6.163,4.441,6.153,3.228,19,'watch')
  stand(f,-3.573,4.671,-4.372,3.376,11,'tend')
  for(let i=0;i<17;i++){
    const x=-7.134+i*.823,n=-7.417+.211*sin(i)
    leafy(w.body,f,x,n,floor(f,x,n),1.321,.733+.139*sin(i))
  }
  finishDomestic(w.body)
  w.finish(parent,'Sortedamsagrene',f,253,112)
  promenade([f.point(-.522,12),f.point(-.466,3),f.point(-.457,-5),f.point(.056,-6.29),
    f.point(.594,-3),f.point(.446,6),f.point(.631,11.117)],47,[{at:4,clothes:[3],pause:[19,5]}])
}

export function grain(parent:T.Group){
  keepers(parent)
  const sails=mill.map((f,i)=>millYard(parent,f,i))
  return (time:number,eye:P)=>{
    for(const rotate of sails)rotate(time,eye)
  }
}
