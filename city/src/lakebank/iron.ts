import * as T from 'three'
import {promenade} from '../company'
import {turn} from '../faelled/site'
import {cottage} from '../faelled/village'
import {Yard,dray,floor,rail,stand,tether} from '../faelled/yard'
import {Batch,frame,random,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides} from '../mason'
import {waterTime} from '../materials'
import {texture} from '../surfaces'
import grit from '../../assets/details/concrete_wall_003-h.jpg'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {ash,block,cargo,iron,oak,tar} from '../stadsgrav/kit'
import {beam,ring} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {foundry as f,foundryStacks,wings} from './site'

const {sin,cos,PI}=Math
const black=0x262525,rust=0x824333,brick=0x994934,clay=0xa77854,bone=0xd4bf95
const p=f.pos
const floorY=floor(f)
const eave=floorY+4.32

function sheds({body,trim}:YardWork){
  const red=body.get('red')
  red.box(0x91513e,f,0,floorY+1.828,-9.244,22.64,4.677,.573)
  const peak=eave+3.517
  for(const s of sides){
    const x=s*11.173
    body.wood.box(0x75503a,f,x,floorY+1.839,-2.723,.293,4.871,13.153)
    body.wood.tri(tar,p(x,eave,3.911),p(x,peak,-2.723),p(x,eave,-9.342),[0,0],[1,1.82],[2,0])
    for(let i=0;i<8;i++){
      const n=-8.927+i*1.801
      body.wood.box(tar,f,x,floorY+1.994,n,.411,4.781,.193)
      if(i<2||i>4)continue
      body.wood.box(black,f,x,eave-1.159,n+.895,.382,1.471,1.44)
      for(let j=0;j<5;j++)trim.wood.box(ash,f,x,eave-1.841+j*.341,n+.894,.405,.047,1.412)
      for(let j=0;j<4;j++)trim.wood.box(ash,f,x,eave-1.157,n+.219+j*.452,.417,1.436,.061)
    }
    const a=4.267*s-2.723
    const edge=-2.723+s*7.42
    const low=-2.723+s*1.15
    body.roof.quad(0x90432f,p(-11.56,eave-.07,edge),p(-11.56,peak-.477,low),
      p(11.56,peak-.477,low),p(11.56,eave-.07,edge),11.14,3.92)
    body.wood.box(tar,f,0,eave-.102,edge,23.179,.227,.232)
    body.wood.box(oak,f,0,eave+.274,a,22.541,.188,.169)
    body.wood.box(black,f,0,peak+.07,low,22.473,1.174,.093)
    for(let i=0;i<6;i++)body.wood.box(oak,f,0,peak-.368+i*.172,low+s*.09,22.513,.084,.144)
    body.roof.quad(0x864533,p(-11.547,peak+.52,low+s*.36),p(-11.547,peak+1.241,-2.723),
      p(11.547,peak+1.241,-2.723),p(11.547,peak+.52,low+s*.36),11.12,.99)
    body.wood.box(tar,f,x,peak+.011,-2.723,.16,1.451,2.284)
    body.wood.tri(oak,p(x,peak+.526,-4.149),p(x,peak+.526,-1.297),p(x,peak+1.249,-2.723))
  }
  for(const n of [3.779,-8.892])for(let i=-1;i<=1;i++){
    const u=i*5.886
    beam(body.wood,tar,p(u-1.234,eave-.103,n),p(u,eave-1.639,n),.143,.161)
    beam(body.wood,tar,p(u+1.234,eave-.103,n),p(u,eave-1.639,n),.143,.161)
  }
  for(const x of [-11.173,-5.886,0,5.886,11.173]){
    const h=floor(f,x,3.779)
    body.stone.box(0x665c4d,f,x,h+.19,3.779,.562,.662,.524)
    body.wood.box(tar,f,x,(eave+h)/2,3.779,.269,eave-h+.197,.282)
    body.wood.box(tar,f,x,eave-.117,-2.722,.2,.26,14.092)
    body.wood.box(oak,f,x,eave+1.427,-2.722,.196,3.12,.211)
    for(const s of sides){
      beam(body.wood,tar,p(x,eave-.018,s*7.364-2.723),p(x,peak,-2.723),.184,.259)
      beam(body.wood,oak,p(x,eave+.117,-2.723),p(x,eave+1.483,s*3.733-2.723),.158,.183)
      trim.iron.box(iron,f,x,eave-.263,s*6.644-2.723,.211,.116,.179)
    }
    if(Math.abs(x)<11)block(f,x,3.779,.55,.541)
  }
  body.wood.box(tar,f,0,eave-.173,3.938,22.497,.366,.377)
  body.wood.box(0x303c35,f,0,eave-.62,4.087,11.711,.831,.174)
  for(const s of sides)body.wood.box(ash,f,0,eave-.62+s*.371,4.177,11.72,.054,.072)
  lettering(trim.iron,bone,f,0,eave-.849,4.182,'A HEEGAARDS JERNSTØBERI',.419,10.971)
}

function cupola({body}:YardWork,hots:Batch,cast:Batch){
  const base=floor(f,-7.46,-5.063)
  for(const [i,[x,n,height]] of foundryStacks.entries()){
    const y=floor(f,x,n)
    const b=body.get('red')
    b.box(i?brick:0x804837,f,x,y+3.22,n,2.121,6.927,2.104)
    for(let j=0;j<5;j++){
      const u=y+6.261+j*(height-6.57)/5
      const d=1.682-.153*j
      b.box(i?0x935542:0x734338,f,x,u+(height-6.57)/10,n,d,(height-6.57)/5+.017,d)
      body.iron.box(iron,f,x,u+.214,n,d+.09,.121,d+.087)
    }
    for(const [dy,l] of [[-.392,1.214],[-.26,1.358],[-.141,1.318]])
      b.box(0x584033,f,x,y+height+dy,n,l,.158,l)
    body.stone.box(black,f,x,y+height-.067,n,1.036,.08,1.036)
  }
  const q=(x:number,y:number,n:number)=>p(x-7.46,y+base,n-5.063)
  for(const s of sides){
    cast.box(0x62382d,f,-7.46+s*1.222,base+1.461,-4.822,.657,3.292,2.92)
    for(const h of [.31,1.386,2.492,2.951])
      cast.box(iron,f,-7.46+s*1.222,base+h,-4.819,.739,.083,3.047)
    for(const level of [.31,1.386,2.492,2.951]){
      for(const x of [1.01,1.432])sphere(cast,0x765741,f,-7.46+s*x,base+level,-3.289,.051,5)
    }
    beam(cast,iron,q(1.534*s,2.97,1.662),q(.912*s,4.076,1.003),.138,.19)
    cast.box(tar,f,-7.46+s*1.414,base+.511,-3.288,.237,1.294,.211)
  }
  raised(cast,black,f,-7.46,base+2.661,-4.199,2.334,1.243,.766,.091)
  cast.box(black,f,-7.46,base+.617,-3.861,1.914,1.312,.744)
  cast.box(iron,f,-7.46,base+1.926,-3.541,2.356,.209,.191)
  for(let i=0;i<6;i++){
    const u=-7.46+(i-2.5)*.331
    cast.box(0x513f33,f,u,base+1.068,-3.46,.316,.253,.181)
    cast.box(i%2?0x604331:0x684933,f,u,base+2.139,-3.782,.316,.209,.182)
  }
  for(const s of sides){
    cast.box(0x483628,f,-7.46+s*.751,base+2.772,-3.796,.052,.937,.091)
    for(let i=0;i<4;i++)sphere(cast,0x776451,f,-7.46+s*.751,base+2.437+i*.231,-3.734,.039,6)
  }
  hots.quad(0xff912e,q(-.879,1.261,1.237),q(-.879,1.953,1.237),q(.879,1.953,1.237),q(.879,1.261,1.237))
  const r=random(183876)
  for(let i=0;i<46;i++){
    const u=(r()-.5)*1.611,n=r()*.227-3.681
    sphere(i%3?cast:hots,i%3?0x48251e:0xff9732,f,-7.46+u,base+1.268+.139*r(),n,.059+.068*r(),5)
  }
  // Fireclay lip over the receiving ladle. The stream emerges at the
  // open end and strikes the upper surface of the pool.
  for(const s of sides)beam(cast,iron,q(s*.131,1.337,1.411),q(s*.131,1.16,2.936),.065,.16)
  beam(cast,tar,q(0,1.283,1.411),q(0,1.097,2.936),.235,.093)
  beam(hots,0xff8828,q(0,1.333,1.411),q(0,1.156,2.928),.207,.042,.006)
  const ladle=f.point(-7.46,-1.996),h=levelAt(-7.46,-1.996)
  cast.post(black,ladle,h+.23,h+.848,.321,.45,13)
  cast.post(iron,ladle,h+.736,h+.861,.47,.473,13)
  for(const u of [.311,.655])ring(cast,rust,f,-7.46,h+u,-1.996,.282+u*.212,.022,PI/2,13)
  hots.post(0xff9f38,ladle,h+.848,h+.874,.388,.396,13)
  for(const s of sides){
    cast.box(oak,f,-7.46+s*.682,h+.313,-1.996,.122,.647,.194)
    rod(cast,iron,p(-7.46+s*.284,h+.598,-1.996),p(-7.46+s*1.116,h+.598,-1.996),.066)
  }
  block(f,-7.46,-2.094,1.795,1.156)
  return {top:base+1.151,bottom:h+.876}
}

const levelAt=(x:number,n:number)=>floor(f,x,n)
// The mouth and full ladle light only the ironwork and moulding sand.
// Keep the falloff local and reuse the clock that drives the canals.
function floorLight(cast:Batch,w:Yard,top:number,bottom:number){
  const at=(x:number,n:number)=>p(x,levelAt(x,n)+.024,n)
  for(let n=-9;n<4;n++)for(let x=-11;x<11;x++){
    cast.quad(0x876f56,at(x,n),at(x+1,n),at(x+1,n+1),at(x,n+1))
  }
  const clay=new T.MeshStandardMaterial({roughness:.886,vertexColors:true,side:T.DoubleSide})
  clay.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.furnace={value:new T.Vector3(...p(-7.46,top+.443,-3.024))}
    shader.uniforms.pour={value:new T.Vector3(...p(-7.46,bottom+.207,-1.842))}
    shader.uniforms.sand={value:texture(grit)}
    shader.vertexShader='varying vec3 site;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      site=position;
    `)
    shader.fragmentShader=`
      varying vec3 site;
      uniform vec3 furnace,pour;
      uniform sampler2D sand;
      uniform float seconds;
      float warmth(vec3 from,vec3 facing){
        vec3 delta=from-site;
        float incidence=max(.0,dot(facing,normalize(mat3(viewMatrix)*delta)));
        return (.096+.87*incidence)/(.227+dot(delta,delta));
      }
    `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      float flutter=.984+.089*sin(seconds*11.116)+.049*sin(seconds*3.771);
      vec2 st=site.xz+site.y*vec2(.785,.491);
      float grain=texture2D(sand,st*.179).r+.672*texture2D(sand,mat2(.364,.291,-.291,.364)*st).r;
      float heat=warmth(furnace,normal)+.425*warmth(pour,normal);
      float albedo=.45+2.15*diffuseColor.r;
      diffuseColor.rgb*=.377+.842*grain;
      totalEmissiveRadiance+=vec3(.523,.095,.013)*heat*(.385+.633*grain)*flutter*albedo;
    `)
  }
  cast.mesh(w.body.group,clay,false)
}

function patterns(w:YardWork){
  const {body,trim}=w,put=dress(f)
  for(let j=0;j<3;j++){
    const x=2.21+j*2.557,n=-1.047-.19*j,h=levelAt(x,n)
    body.wood.box(tar,f,x,h+.252,n,1.638,.551,3.46)
    body.stone.box(0xa9855b,f,x,h+.53,n,1.51,.062,3.41)
    for(const s of sides){
      body.iron.box(iron,f,x+s*.611,h+.264,n,.096,.568,3.511)
      body.wood.box(ash,f,x+s*.808,h+.584,n,.086,.091,3.599)
      const u=n+s*.811
      body.wood.box(oak,f,x,h+.549,u+s*.834,1.677,.121,.113)
      const c=j<2?black:clay
      body.iron.post(c,f.point(x,u),h+.56,h+.574,.582,.618,16)
      ring(trim.iron,c,f,x,h+.609,u,.541,.067,PI/2,18)
      for(let k=0;k<8;k++){
        const a=PI*k/4
        rod(trim.iron,j<2?iron:oak,p(x,h+.587,u),p(x+.521*cos(a),h+.586,u+.521*sin(a)),.038)
      }
      body.iron.post(c,f.point(x,u),h+.55,h+.712,.157,.146,9)
      body.iron.post(black,f.point(x,u),h+.707,h+.714,.067,.067,8)
    }
    block(f,x,n,1.707,3.579)
  }
  const h=cargo(f,'table',-3.714,-4.49,.013,1.148)
  put('pot',-4.064,h,-4.386,.187,.74)
  put('board',-3.38,h,-4.492)
  put('axe',-3.716,h+.046,-4.653,.061)
  cargo(f,'case',-2.534,-4.212,.177)
  cargo(f,'cask',-4.734,-4.363,.144)
  cargo(f,'roundwood',-3.747,-7.33,.102)
  for(const x of [-1.57,2.35]){
    cargo(f,'lumber',x,-7.614,.068,.771)
    cargo(f,'sack',x-.341,-6.542,.423)
  }
  for(const x of [-6.953,-5.814,-4.772]){
    const y=levelAt(x,6.711)
    turnings(body.iron,iron,f,x,6.711,[[y,.409],[y+.088,.479],[y+.171,.42],[y+.188,.382],
      [y+1.724,.381],[y+1.816,.451],[y+1.888,.426],[y+2.034,.217],[y+2.165,.199]],11)
    for(const v of [.281,.76,1.559])ring(trim.iron,rust,f,x,y+v,6.711,.391,.019,PI/2)
    raised(trim.iron,black,f,x,y+1.196,7.049,.417,.439,.081,.046)
    for(let i=-2;i<3;i++)trim.iron.box(0x695a4c,f,x+i*.064,y+1.211,7.141,.034,.283,.015)
    block(f,x,6.711,.926,.912)
  }
  cargo(f,'cask',-9.948,6.33)
  cargo(f,'chest',6.412,6.727,.021)
  cargo(f,'case',7.611,6.824,-.118)
  cargo(f,'sack',5.417,6.739,.182)
}

function forecourt(w:Yard){
  for(const [i,h] of wings.entries())cottage(w,h,[6,3,5,9][i])
  for(const s of sides){
    const x=s*23.731
    rail(w,f.point(x,-18),f.point(x,21),'boards')
    rail(w,f.point(x,21),f.point(x*.57,21))
    rail(w,f.point(x,-18),f.point(0,-18))
  }
  dray(w,turn(f,9.138,14.427,-.041),'field')
  tether(w.body.group,f,12.549,13.082,1.686,2)
  cargo(f,'case',-12.431,5.122)
  cargo(f,'basket',-12.341,4.517,.081)
  stand(f,-6.097,-1.747,-7.451,-2.132,3,'ram')
  stand(f,-9.152,-2.806,-7.946,-3.847,8,'watch')
  stand(f,-3.783,-3.647,-3.786,-4.525,3,'tend')
  stand(f,.833,-1.012,2.15,-1.679,8,'stoop')
  stand(f,6.085,1.448,6.34,-1.44,11,'talk')
  stand(f,7.213,1.576,6.158,1.27,3,'watch')
  stand(f,-6.652,7.748,-6.41,6.61,10,'browse')
  stand(f,-8.314,7.936,-6.671,7.52,11,'talk')
  stand(f,8.243,13.162,8.942,14.152,3,'tend')
  const loop=[[-9.991,11.709],[-3.728,10.657],[3.366,9.133],[9.416,8.517],[8.46,10.872],[2,12.853],
    [-2.114,16.245],[-7.035,19.415],[-9.41,17.713]]
  promenade(loop.map(([u,n])=>f.point(u,n)),45,[{at:4,clothes:[3],pause:[16,4]},{at:19,clothes:[10,5]}])
}

export function ironworks(parent:T.Group){
  const w=new Yard()
  const glow=new Batch(),cast=new Batch()
  sheds(w)
  const {top,bottom}=cupola(w,glow,cast)
  floorLight(cast,w,top,bottom)
  patterns(w)
  forecourt(w)
  const gold=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  glow.mesh(w.body.group,gold,false)
  w.finish(parent,'Blaagaard · Heegaards Jernstøberi',f,406)

  const moving=new T.Group()
  moving.userData.moving=true
  moving.name='Formeriet · udstik'
  const spout=new Batch()
  const origin=frame([0,0],1,0)
  spout.post(0xffcf67,[0,0],0,1,.054,.085,6)
  spout.box(0xffdf8d,origin,0,.512,.057,.061,.975,.024)
  const stream=spout.mesh(moving,gold,false)!
  const base=p(-7.46,bottom,-2.085)
  stream.position.set(...base)
  const tails=new T.BufferGeometry(),data=new Float32Array(2*3*29)
  const pos=new T.BufferAttribute(data,3)
  tails.setAttribute('position',pos)
  const sparks=new T.LineSegments(tails,new T.LineBasicMaterial({color:0xff9926,transparent:true}))
  sparks.frustumCulled=false
  sparks.position.set(...base)
  moving.add(sparks)
  parent.add(moving)
  return (time:number,[x,z]:P)=>{
    if(!(moving.visible=(x-f.x)**2+(z-f.z)**2<72*72))return
    const pulse=.913+.069*sin(4*time)+.05*cos(22.39*time)
    stream.scale.set(pulse,top-bottom,pulse)
    gold.color.setRGB(1,pulse,.79+.16*pulse)
    sparks.material.opacity=.593+.139*sin(time*12.7)
    for(let j=0;j<29;j++){
      const a=j*7.313,life=.376+.193*sin(a*5)
      const t=(time+j*.18271)%life
      const q=1.256+.686*cos(a*3.164)
      for(const k of [0,1]){
        const v=Math.max(0,t-.021*k)
        pos.setXYZ(2*j+k,q*cos(a)*v,Math.max(0,4.912*v*(life-v)),q*sin(a)*v)
      }
    }
    pos.needsUpdate=true
  }
}
