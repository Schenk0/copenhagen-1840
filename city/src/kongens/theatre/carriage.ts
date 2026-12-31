import * as T from 'three'
import {harnessed} from '../../draught'
import {along,Batch,dist,type Frame,type P,type V} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {createPerson} from '../../people'
import {rectangle} from '../../placement'
import {timber} from '../../siding'
import {groundContact} from '../../traffic'
import {sphere} from '../../trinity/carving'
import {line,under} from '../../wain'
import {prop} from '../../world'
import {theatre} from './plan'

const {sin,cos,PI}=Math
const pitch=0x2d3030,steel=0x473b32,vermilion=0x773627,leaf=0xd7a557
const theatreCoach=along(theatre.point(-3.326,13.137),theatre.point(6.221,7.943))
const lead=3.123

function curve(batch:Batch,f:Frame,points:P[],n:number,c:number,r:number){
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i]
    rod(batch,c,f.pos(x,y,n),f.pos(u,v,n),r)
  }
}

// High rear wheels and C-springs, after the Danish carriage-makers’
// drawing of 1843. The light door and the footboard sit between the hubs.
function runningGear(b:Batch,coach:Frame){
  const put=dress(coach),p=coach.pos
  const heading=Math.atan2(coach.dz,coach.dx)
  put('shafts',.976,0,0,0,1,0,0,0xe68c62)
  groundContact(coach.point(-.064,0),heading,3.546,1.836,.479)
  for(const s of sides){
    for(const front of [true,false]){
      const x=front?.976:-1.109,r=front?.519:.68
      put(front?'forewheel':'hindwheel',x,r,.837*s,s>0?PI:0,front?1:r/.636,0,0,0xf59356)
      groundContact(coach.point(x,.837*s),heading,.348,.176,.811)
      const dx=front?1:-1
      const spring:P[]=Array.from({length:18},(_,i)=>{
        const t=i/17
        return [x+dx*(.502*sin(PI*t)-.11*t),r+.049+.589*(1-cos(t*PI))*.5]
      })
      for(const h of [-.018,.012,.034]){
        curve(b,coach,spring.map(([a,z])=>[a,z+h]),s*.494,steel,.016)
      }
      rod(b,vermilion,p(x,r,-.823),p(x,r,.823),.072,12)
      rod(b,pitch,p(x,r+.612,s*.494),p(x-dx*.137,1.072,s*.494),.039,6)
      const rim:V[]=[]
      for(let j=0;j<=54;j++){
        const a=j*PI/27
        rim.push(p(x+cos(a)*(r-.044),r+sin(a)*(r-.044),s*.872))
      }
      for(let j=1;j<rim.length;j++)rod(b,leaf,rim[j-1],rim[j],.004,4)
      rod(b,leaf,p(x,r,s*.976),p(x,r,s*1.042),.044,10)
    }
    curve(b,coach,[[-1.147,.718],[-.422,.573],[.579,.561],[.884,.543]],s*.511,vermilion,.05)
    for(const x of [-.283,.122]){
      rod(b,pitch,p(x,.806,s*.528),p(x,.42,s*.641),.026)
      rod(b,pitch,p(x,.42,s*.64),p(x,.417,s*.879),.028)
    }
    b.box(pitch,coach,-.076,.437,s*.749,.496,.055,.276)
    for(let i=-4;i<=4;i++)b.box(steel,coach,-.077+i*.046,.47,s*.742,.012,.011,.197)
  }
  prop(rectangle(coach,0,0,3.494,1.843))
  prop(rectangle(coach,lead,0,2.788,1.157))
}

function cushions(b:Batch,f:Frame,x:number,y:number,n:number,w:number,h:number,d:number,c:number){
  const ring=(a:number,l:number,thickness:number)=>{
    const u=cos(a),v=sin(a)
    const r=(Math.pow(u,6)+Math.pow(v,6))**(-1/6)
    return f.pos(x+w*l*r*u,y+h*thickness,n+d*l*r*v)
  }
  for(const s of sides)for(let i=0;i<36;i++){
    const start=i*PI/18,end=(i+1)*PI/18
    const levels=[[.5,0],[.489,.229],[.476,.382],[.417,.443],[.29,.49],[.14,.513],[0,.524]]
    for(let j=1;j<levels.length;j++){
      const [a,u]=levels[j-1],[v,t]=levels[j]
      b.quad(c,ring(start,a,s*u),ring(end,a,s*u),ring(end,v,s*t),ring(start,v,s*t))
    }
    rod(b,0x936850,ring(start,.488,.313*s),ring(end,.488,.313*s),.007)
  }
}

// The canopy stretches over four bows sharing the same pair of pivots.
// The thin leather is taut across a rib and sags between supports.
function hood(b:Batch,f:Frame){
  const bows:P[]=[[-1.317,1.468],[-1.303,2.373],[-.96,2.496],[-.52,2.477],[-.183,2.368]]
  const fabric=0x39302c,lining=0x884a37
  const sample=(i:number,t:number,v:number,inside:number)=>{
    const [x,h]=bows[i],[u,y]=bows[i+1]
    const edge=1-v*v
    const sag=sin(t*PI)*.024
    return f.pos(x+(u-x)*t+.041*edge+.031*inside,h+(y-h)*t+(.071-sag)*edge-inside*.024,v*(.594-.016*inside))
  }
  for(let i=0;i<4;i++){
    for(let j=0;j<13;j++){
      const t=j/13,a=(j+1)/13
      for(let k=0;k<8;k++){
        const v=k/4-1,r=v+.25
        for(const inner of [0,1])b.quad(inner?lining:fabric,sample(i,t,v,inner),sample(i,a,v,inner),sample(i,a,r,inner),sample(i,t,r,inner))
      }
      for(const s of sides){
        const p=f.pos(-.652,1.497,.566*s)
        b.tri(fabric,p,sample(i,t,s,0),sample(i,a,s,0))
        b.tri(lining,p,sample(i,t,s,1),sample(i,a,s,1))
        rod(b,0x775541,sample(i,t,s,0),sample(i,a,s,0),.014)
      }
    }
    for(const s of sides){
      const a=sample(i,0,s,0)
      rod(b,pitch,f.pos(-.652,1.472,.602*s),a,.029,7)
      rod(b,0x917349,a,f.pos(-.652,1.507,.618*s),.009)
    }
  }
  for(const s of sides){
    const c=f.pos(-.652,1.478,s*.625),edge=sample(3,1,s,0)
    rod(b,pitch,c,edge,.035)
    rod(b,leaf,c,f.pos(-.652,1.478,.673*s),.049,12)
    curve(b,f,[[-1.27,1.572],[-1.077,1.984],[-.951,2.061],[-.654,2.049],[-.297,2.149]],s*.614,steel,.019)
    for(const [x,h] of [[-1.27,1.572],[-.951,2.061],[-.297,2.149]])sphere(b,leaf,f,x,h,s*.631,.031)
  }
  for(let j=0;j<32;j++)rod(b,pitch,sample(3,1,j/16-1,0),sample(3,1,(j+1)/16-1,0),.032)
}

function tub(b:Batch,f:Frame,paint:number,folded:boolean){
  const p=f.pos
  // Curving floor and the rolled upper rail, viewed in elevation.
  const stations=[
    [-1.328,1.417,1.553],[-1.306,1.288,1.544],[-1.254,1.166,1.52],
    [-1.076,.988,1.489],[-.812,.914,1.421],[-.478,.849,1.366],[-.321,.841,1.351],
    [.166,.838,1.35],[.327,.853,1.359],[.502,.923,1.378],[.668,1.05,1.404],[.797,1.264,1.433]
  ]
  for(let j=1;j<stations.length;j++){
    const [x,y,h]=stations[j-1],[u,v,t]=stations[j]
    b.quad(0x3e3029,p(x,y,-.572),p(x,y,.572),p(u,v,.572),p(u,v,-.572))
    for(const s of sides){
      const n=.586*s
      b.quad(paint,p(x,y,n),p(x,h,n),p(u,t,n),p(u,v,n))
      b.quad(0x673e2f,p(x,y,n*.945),p(x,h,n*.945),p(u,t,n*.945),p(u,v,n*.945))
      rod(b,pitch,p(x,y,n),p(u,v,n),.038,6)
      rod(b,pitch,p(x,h,n),p(u,t,n),.038,6)
      for(const [a,c] of [[h,t],[y+.088,v+.088]])rod(b,leaf,p(x,a-.03,n*1.058),p(u,c-.03,n*1.058),.008)
    }
  }
  for(const s of sides){
    for(const x of [-.324,.168])rod(b,0x92755c,p(x,.873,.597*s),p(x,1.341,.597*s),.011)
    rod(b,leaf,p(.027,1.288,.632*s),p(.142,1.283,.632*s),.016)
    const leg:P[]=[[.448,1.369],[.49,1.531],[.633,1.566],[1.267,1.563],[1.31,1.176],[1.581,1.154],[1.691,1.284]]
    curve(b,f,leg,s*.512,vermilion,.053)
    rod(b,leaf,p(.578,1.424,.512*s),p(1.184,1.452,.512*s),.016)
    dress(f)('lantern',.576,1.429,.693*s,0,.686)
    b.box(steel,f,.576,1.431,.553*s,.061,.041,.329)
  }
  b.box(0x48342c,f,-1.301,1.396,0,.086,.402,1.179)
  b.box(0x4c372c,f,.79,1.268,0,.092,.464,1.154)
  b.box(0x442d28,f,.942,1.431,0,.698,.288,1.137)
  b.box(0x704732,f,1.414,1.168,0,.531,.088,1.073)
  b.box(0x7f4532,f,-.859,1.017,0,.636,.223,1.131)
  cushions(b,f,-.872,1.19,0,.749,.193,1.142,0x884237)
  cushions(b,f,.966,1.601,0,.644,.178,1.153,0x613a2d)
  if(!folded)hood(b,f)
  else{
    // Bows laid back together over the boot, strapped in pairs.
    for(let i=0;i<4;i++){
      const rear=-1.477+i*.045,y=1.542+i*.067
      rod(b,i%2?0x503c30:0x40342c,p(rear,y,-.568),p(rear,y,.568),.097,9)
      for(const s of sides)rod(b,pitch,p(-.652,1.472,.602*s),p(rear,y,.573*s),.029,7)
    }
    for(const s of sides){
      rod(b,leaf,p(-.652,1.478,.607*s),p(-.652,1.478,.668*s),.049,12)
      curve(b,f,[[-1.571,1.482],[-1.602,1.597],[-1.423,1.839],[-1.245,1.837],[-1.19,1.506]],s*.347,pitch,.034)
    }
  }
}

function equipage(parent:T.Group,coach:Frame,paint:number,folded:boolean){
  const b=new Batch()
  runningGear(b,coach)
  tub(b,coach,paint,folded)
  const lacquer=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
    roughness:.403,metalness:.142,map:timber.map})
  lacquer.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 coachWorld;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\ncoachWorld=position;')
    shader.fragmentShader='varying vec3 coachWorld;\n'+shader.fragmentShader.replace(
      '#include <map_fragment>',`
      vec2 uv0=vec2(dot(coachWorld.xz,vec2(.521,.731)),coachWorld.y);
      float wear=texture2D(map,uv0*1.817).r;
      diffuseColor.rgb*=.82+wear*1.63;
      `)
  }
  const mesh=b.mesh(parent,lacquer)!
  mesh.layers.enable(1)
  mesh.name='Kalechevogn'
}

export function waiting(parent:T.Group,{coach,paint,folded,coat,driver:costume}={
  coach:theatreCoach,paint:0x364243,folded:false,coat:2,driver:4
}){
  const shift=coach===theatreCoach?0:coat*5.79+3.9
  const root=new T.Group()
  root.name=shift?'Ved Hôtel d’Angleterre':'Ved teatret'
  root.userData.moving=true
  parent.add(root)
  equipage(root,coach,paint,folded)
  const delay=shift+21
  const animal=harnessed(coat,coach,lead,0,delay),driver=createPerson(214+Math.round(shift),costume,'drive')
  const heading=Math.atan2(coach.dz,coach.dx)
  const team=new T.Group()
  team.position.set(coach.x,0,coach.z)
  team.rotation.y=-heading
  root.add(team)
  animal.root.position.x=lead
  under(animal.root,0,0,2.69,1.073)
  driver.root.position.set(.991,.862,.031)
  driver.root.rotation.y=PI/2
  team.add(animal.root,driver.root)
  const joint=driver.driver!
  const harness=sides.map(s=>({s,trace:line(team,3,.023,true),rein:line(team,4,.012)}))
  const p=coach.point(lead,0)
  return (time:number,eye:P)=>{
    const d=dist(eye,p)
    root.visible=d<126
    if(!root.visible)return
    const look=d>3.74?0:(eye[0]-p[0])*sin(heading)-(eye[1]-p[1])*cos(heading)
    animal.update(time+delay,0,0,d,0,look)
    time+=shift
    driver.update(time,0,.016,d)
    joint.sit(time,0,0)
    if(d>45)return
    const {head,neck,body}=animal
    for(const bone of [animal.root,head,neck,body,driver.root])bone.updateMatrix()
    for(const {s,trace,rein} of harness){
      const [a,b,c]=trace.points
      a.set(.822,.719,.533*s)
      c.set(.307,.096,.389*s).applyMatrix4(body.matrix).applyMatrix4(animal.root.matrix)
      b.lerpVectors(a,c,.634)
      b.z=.451*s
      trace.update(.054)
      const [hand,ring,loop,bit]=rein.points
      hand.copy(joint.hands[Number(s===-1)]).applyMatrix4(driver.root.matrix)
      ring.set(.111,.269,.255*s)
      loop.set(.364,.203,.388*s)
      bit.set(.206,-.354,.111*s).applyMatrix4(head.matrix).applyMatrix4(neck.matrix)
      for(const v of [bit,ring,loop])v.applyMatrix4(body.matrix).applyMatrix4(animal.root.matrix)
      rein.update(.069+.008*sin(time*1.61+s))
    }
  }
}
