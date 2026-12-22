import * as T from 'three'
import {type P,frame,random} from './geometry'
import {propModel,dress} from './models'
import {runoff} from './traffic'
import {carried} from './ware'
import {prop} from './world'
import type {armature} from './costume'
import {reaching} from './handwork'

const {PI,sin,cos}=Math
export const fountain:P=[86.3,-41]
const axle=3.554, reach=1.032
const pail=.521
const stroke=1.623
const cycle=stroke*7+4.16

/** The piston rises on the downward stroke. The first draw primes the pipe. */
function phase(t:number){
  return Math.min(7,(t+cycle)%cycle/stroke)
}
function pressure(t:number){
  const u=phase(t)
  const speed=sin(PI*2*(u-.032))
  return (.923+.077*sin(13.45*u))*Math.max(0,speed)**.77*T.MathUtils.smoothstep(u,.616,1.396)
}

export function waterSound(t:number){
  const u=phase(t)
  return {draw:u<7?Math.floor(u):-1,flow:pressure(t-.286)}
}

function block([x,z]:P,r:number){
  prop(Array.from({length:8},(_,i)=>[x+r*sin(i*PI/4),z+r*cos(i*PI/4)]))
}
export function post(p:P,a:number){
  dress(frame(p,cos(a),sin(a)))('lampPost',0,0,0)
  block(p,.184)
}

export function publicPumps(){
  const a=.386
  const p=frame(fountain,cos(a),sin(a))
  const r=frame([99.5,-22.4],cos(-1.311),sin(-1.311))
  for(const f of [p,r]){
    const at=dress(f)
    at('pump',0,0,0)
    block(f.point(0,0),.196)
    if(f===p){
      block(p.point(0,-reach),.168)
      block(p.point(0,-.52),.088)
      at('waterPail',-pail,.002,0,.225)
      block(f.point(-pail,0),.181)
      runoff([f.point(-.4,.15),f.point(-.79,-.08),f.point(-1.47,-.17),f.point(-2.01,-.81),
        f.point(-3.28,-1.37),f.point(-3.551,-1.297),f.point(-4.182,-1.63)])
    }else{
      const angle=.488
      const {x,y,z}=leverEnd(angle)
      at('leverBeam',0,axle,-.17,0,1,angle)
      at('pumpRod',x,y,-z)
      at('piston',0,axle+.026*cos(angle)+.17*sin(angle),-.17+.17*cos(angle)-.026*sin(angle))
      runoff([f.point(-.317,0),f.point(-.773,.063),f.point(-1.156,.459),f.point(-1.708,.591)])
    }
  }
  post([86.9,-43.1],.391)
  post([84.3,-39.1],.391)
  return {p:p.point(0,-reach),angle:PI-a}
}

function leverEnd(angle:number,v=new T.Vector3()){
  return v.set(0,axle-.047*cos(angle)-.438*sin(angle),.17-.047*sin(angle)+.438*cos(angle))
}

function mechanism(parent:T.Group){
  function part(name:'leverBeam'|'pumpRod'|'piston'){
    const node=new T.Group()
    node.add(propModel(name))
    node.traverse(o=>{
      if(o instanceof T.Mesh){
        o.material=carried
        o.layers.enable(1)
      }
    })
    parent.add(node)
    return node
  }
  const beam=part('leverBeam'),rod=part('pumpRod'),piston=part('piston')
  beam.position.set(0,axle,.17)
  return (angle:number)=>{
    beam.rotation.x=angle
    leverEnd(angle,rod.position)
    piston.position.set(0,axle+.026*cos(angle)+.17*sin(angle),.17-.17*cos(angle)+.026*sin(angle))
    return rod.position
  }
}

// Travel time to each cross-section matters when the flow starts and stops.
// The falling stream narrows as it accelerates and the last drops break away.
function pouring(parent:T.Group){
  const water=new T.MeshStandardMaterial({color:0xb9c6c2,roughness:.075,metalness:.88,
    transparent:true,depthWrite:false,opacity:.714,envMapIntensity:2.26})
  water.userData.actor=true
  water.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      // The centre of a narrow jet transmits much more than its rim.
      float edge = 1. - max(0.,dot(normal,normalize(vViewPosition)));
      diffuseColor.a = .234+.724*pow(edge,1.48);
      outgoingLight *= .64+edge*1.872;
      #include <opaque_fragment>
    `)
  }
  const rows=42,n=9
  const geo=new T.BufferGeometry()
  const points=new T.BufferAttribute(new Float32Array(rows*n*3),3)
  points.setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',points)
  const index:number[]=[]
  for(let i=1;i<rows;i++)for(let j=0;j<n;j++){
    const a=i*n+j,b=i*n+(j+1)%n
    index.push(a,b,b-n,b-n,a-n,a)
  }
  geo.setIndex(index)
  geo.boundingSphere=new T.Sphere(new T.Vector3(-.486,.612,0),.48)
  const jet=new T.Mesh(geo,water)
  const rng=random(164)
  const drops=Array.from({length:31},()=>({speed:.55+1.23*rng(),turn:2*PI*rng(),offset:rng(),r:.002+rng()*.0034}))
  const spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),water,drops.length)
  spray.boundingSphere=new T.Sphere(new T.Vector3(-.49,.4,0),.433)
  const matrix=new T.Matrix4()
  const poolGeo=new T.RingGeometry(.0001,.156,42,12)
  poolGeo.rotateX(-PI*.5)
  const surface=poolGeo.getAttribute('position')
  const pool=new T.Mesh(poolGeo,new T.MeshStandardMaterial({
    roughness:.121,color:0x453e30,metalness:.297,envMapIntensity:1.46,
  }))
  pool.position.set(-pail,.326,0)
  parent.add(jet,spray,pool)
  for(const object of [jet,spray,pool])object.receiveShadow=true
  return (t:number,distance:number)=>{
    if(distance>15){jet.visible=spray.visible=false;return}
    let running=false
    for(let i=0;i<rows;i++){
      const s=i/(rows-1)
      const age=s*.302,emit=t-age
      const q=pressure(emit)
      const ripple=sin(91.63*emit+3.173*cos(31.3*emit))
      const x=-.448-age*(q*.299+.013*ripple)
      const z=age*.017*sin(57*emit+sin(emit*96))
      const y=.931-age*.582-4.905*age*age
      const radius=.0248*Math.sqrt(q/(1+age*12.566))*(.91+.184*ripple)
      if(radius>.0001)running=true
      for(let j=0;j<n;j++){
        const a=2*PI*j/n
        const k=radius*(1+.217*s*sin(a*3+emit*71))
        points.setXYZ(i*n+j,x+k*sin(a),y,z+k*cos(a))
      }
    }
    jet.visible=running
    if(running){
      points.needsUpdate=true
      geo.computeVertexNormals()
    }
    const now=pressure(t-.286)
    let count=0
    for(const {speed,turn,offset,r} of drops){
      const age=(t+offset)%.373,h=speed*age-4.905*age*age
      const q=pressure(t-.286-age)
      if(q<.1||h<0)continue
      const a=turn+sin(15*(t-age))
      const x=-.448-.086*q+.444*age*cos(a)
      const z=age*.471*sin(a)
      if(Math.hypot(x+pail,z)>.153)continue
      const d=r*Math.sqrt(q)
      matrix.makeScale(d,d*(1.07+Math.abs(speed-9.81*age)),d)
      matrix.setPosition(x,.326+h,z)
      spray.setMatrixAt(count++,matrix)
    }
    spray.count=count
    spray.visible=count>0
    spray.instanceMatrix.needsUpdate=count>0
    for(let i=0;i<surface.count;i++){
      const x=surface.getX(i),z=surface.getZ(i)
      const radius=Math.hypot(x-.015,z)
      const strength=pressure(t-.286-radius*1.94)
      const height=(.0013+.0083*strength)*sin(radius*161-t*34+sin(75*z))
      surface.setY(i,height+.0022*now*sin(x*144-z*122+32*t))
    }
    surface.needsUpdate=true
    poolGeo.computeVertexNormals()
  }
}

export function fetchWater(root:T.Group,pose:ReturnType<typeof armature>){
  const ground=new T.Group()
  ground.position.set(0,0,reach)
  ground.rotation.y=PI
  root.add(ground)
  const draw=mechanism(ground)
  const flow=pouring(ground)
  const hand=reaching(pose)
  const grip=new T.Vector3()
  return function work(t:number,distance:number){
    const u=phase(t)
    const angle=-.493*cos(PI*2*u)+.046*sin(4*PI*u)
    const handle=draw(angle)
    const pause=T.MathUtils.smoothstep(u,6.69,7)*(1-T.MathUtils.smoothstep(t%cycle,cycle-1.6,cycle-.38))
    const pull=.5+angle
    const {head,spine,chest,pelvis}=pose
    pelvis.bone.position.z=.016+.028*pull
    spine.bone.rotation.set(.099+.326*pull,.053+.167*pause,.014*sin(t*4.3))
    chest.bone.rotation.set(.044+.062*pull,.087+.105*pause,.025*sin(t*1.348))
    head.bone.rotation.x+=.39-.244*pull-.421*pause
    head.bone.rotation.y=head.bone.rotation.y*pause+.294-.031*pull+.215*pause
    for(const i of [0,1]){
      grip.set(0,handle.y-2.25-.134*i,reach-handle.z)
      hand(i,grip)
    }
    flow(t,distance)
  }
}
