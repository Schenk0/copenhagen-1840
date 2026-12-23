import * as T from 'three'
import {Batch,frame,random,type P,type V} from '../../geometry'
import {MarketCloth} from '../../marketCloth'
import {sides} from '../../mason'
import {waterTime} from '../../materials'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import {onDuty} from '../../holmen/yard/exterior'
import {rectangle} from '../../holmen/yard/plan'
import {at,basin} from './plan'

const {sin,cos,PI}=Math
const TAU=2*PI,surface=.159
const [x,z]=basin
const point=(i:number,r:number,y:number):V=>[x+r*cos(i*TAU),y,z+r*sin(i*TAU)]

// A short jet, as in Roed’s bench scene. Dappled reflections catch the
// moving ripples but leave the brown stone beneath the water visible.
function water(parent:T.Group){
  const pool=new Batch()
  const a:V=[x,surface,z]
  for(let i=0;i<48;i++){
    pool.tri(0x5d6651,a,point(i/48,1.627,surface),point((i+1)/48,1.627,surface))
  }
  const material=new T.MeshStandardMaterial({roughness:.228,vertexColors:true,side:T.DoubleSide})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.nozzle={value:new T.Vector2(x,z)}
    shader.fragmentShader='uniform float seconds; uniform vec2 nozzle;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        vec2 p=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz-nozzle;
        float d=length(p);
        float wave=sin(43.*d-seconds*18.6)+.61*sin(74.*d-seconds*21.9);
        vec2 chatter=cos(62.*p.yx+p*17.+seconds*3.)+.66*sin(38.*p+seconds*4.6);
        vec2 tilt=(p/max(d,.01)*wave+.361*chatter)*(.013+.091*exp(-2.87*d));
        normal=normalize(mat3(viewMatrix)*vec3(tilt.x,1.,tilt.y));
      `).replace('#include <opaque_fragment>',`
        vec3 eye=normalize(cameraPosition-streetPoint);
        vec3 sky=reflectedStreet(streetPoint,reflect(-eye,streetNormal),.075);
        float shallow=1.-clamp(dot(streetNormal,eye),0.,1.);
        float fres=.227+.868*pow(shallow,3.);
        outgoingLight=mix(outgoingLight*.459,sky*vec3(.785,.915,.873),fres)*(1.-.52*smoothstep(1.47,1.611,d));
        #include <opaque_fragment>
      `)
  }
  pool.mesh(parent,material,false)
  const geometry=new T.OctahedronGeometry(1,0)
  const droplets=new T.MeshStandardMaterial({color:0xb4c7c3,roughness:.089,transparent:true,opacity:.666})
  droplets.userData.outdoors=true
  droplets.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
      vec3 jet=instanceMatrix[3].xyz;
      float time=fract(jet.y+seconds*1.173);
      float speed=4.12+.09*sin(6.31*seconds-5.58*time)+jet.x*.11;
      float t=time*speed*.20387;
      mvPosition.xyz+=vec3(-jet.x+t*jet.x,-jet.y+t*(speed-4.905*t),-jet.z+t*jet.z);
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
    `)
  }
  const jet=new T.InstancedMesh(geometry,droplets,420)
  const r=random(529)
  for(let i=0;i<jet.count;i++){
    const angle=TAU*r()
    const factor=i<182?.038:.173+r()**3*.613
    const radius=i<182?.023:.007+.011*r()
    const m=new T.Matrix4().makeScale(radius,radius*(1.243+2.464*r()),radius)
    m.setPosition(cos(angle)*factor,r(),sin(angle)*factor)
    jet.setMatrixAt(i,m)
  }
  jet.position.set(x,surface+.032,z)
  jet.receiveShadow=true
  parent.add(jet)
}

function lip(work:YardWork){
  const {body,trim}=work
  const finish=[0xad9e84,0x948772,0x938776,0xaca085,0x9c8b73]
  const profile=[[1.881,0],[1.874,.077],[1.82,.096],[1.819,.234],[1.809,.247],[1.616,.243],
    [1.603,.213],[1.603,.151],[1.567,.114],[1.567,0]]
  body.stone.post(0x4a4437,basin,.015,.136,1.808,1.789,39)
  for(let i=0;i<32;i++){
    const a=point((i+.009)/32,1,.1),b=point((i+.987)/32,1,.1)
    const ring=([u,,v]:V)=>([r,h]:number[]):V=>[x+(u-x)*r,h,z+(v-z)*r]
    const l=profile.map(ring(a)),r=profile.map(ring(b))
    const c=finish[(i*3)%finish.length]
    for(let j=1;j<profile.length;j++){
      body.stone.quad(j<3?0x897863:c,l[j-1],r[j-1],r[j],l[j])
      for(const row of [l,r])trim.stone.tri(0x6a604d,row[0],row[j-1],row[j])
    }
  }
  body.iron.post(0x473b2c,basin,.105,.281,.119,.038,14)
  body.iron.post(0x967447,basin,.271,.302,.048,.045,12)
}

function bench(work:YardWork,p:P,look:P,occupied=false){
  const {body,trim}=work
  const a=Math.atan2(look[0]-p[0],look[1]-p[1])
  const f=frame(p,-cos(a),sin(a))
  const colour=occupied?0x725037:0x516353
  for(const s of sides){
    const u=s*1.109
    beam(body.wood,colour,f.pos(u,.012,-.224),f.pos(u,1.022,-.363),.092,.075)
    body.wood.box(colour,f,u,.198,.22,.094,.388,.092)
    body.wood.box(colour,f,u,.337,0,.097,.083,.614)
    for(const z of [-.282,.273])trim.iron.post(0x3f3c35,f.point(u,z),.39,.412,.013,.012,6)
  }
  for(let j=0;j<4;j++)body.wood.box(0x986c45,f,0,.384,(j-1.5)*.136,2.669,.046,.128)
  for(const h of [.707,.921]){
    body.wood.box(colour,f,0,h,-.33,2.642,.161,.048)
    for(const s of sides)trim.iron.box(0x674e38,f,s*1.103,h,-.295,.034,.034,.024)
  }
  body.wood.box(colour,f,0,.196,-.214,2.267,.067,.088)
  prop(rectangle(f,-1.328,1.328,-.39,.251))
  if(!occupied)return
  const lady=f.point(.14,.08)
  onDuty(lady,f.point(.328,1.003),16,'flowers')
  onDuty(f.point(.336,1.081),lady,19,'watch')
  dress(f)('wicker',.931,.407,-.028,.38,.733)
  const cloth=new MarketCloth()
  cloth.patch(18,18,.587,{field:0x89a1a1,trim:0x4a646c,braid:2},(u,v)=>{
    const w=2*v-1
    const wrinkle=.025*cos(19*u+v)+.013*sin(30*u-3*v)
    return {p:f.pos(-1.061+.584*u+.052*sin(5*v),1.019-.354*w*w+.012*cos(26*u),-.329+.123*w+wrinkle),
      grain:[u*.59,v*.864],hem:Math.min(u*.59,(1-u)*.59,.864*(1-v)),slack:w*w*.33}
  })
  cloth.mesh(trim.group)
}

export function fountain(work:YardWork){
  lip(work)
  water(work.body.group)
  bench(work,at(74.072,102.841),basin,true)
  bench(work,at(52.813,56.986),at(52.248,73.11))
  bench(work,at(170.111,133.409),at(170.155,111.219))
}
