import * as T from 'three'
import { type Model,propModel } from './models'
import { createPerson } from './people'
import { draught } from './draught'
import { carried } from './ware'
import { paint } from './materials'

// The cart builder uses metric local coordinates, +X towards the horse
// and +Z towards the right-hand wheel. The front axle carries the shafts.
const axle=.976
const lead=2.147
const leather=new T.MeshStandardMaterial({color:0x37241a,roughness:.574,side:T.DoubleSide,userData:{actor:true}})
const shade=new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,
  map:paint(128,128,c=>{
    const tint=c.createRadialGradient(64,64,0,64,64,64)
    tint.addColorStop(0,'#1b140bff')
    tint.addColorStop(.37,'#180f07a1')
    tint.addColorStop(.614,'#160f0741')
    tint.addColorStop(1,'#23140200')
    c.fillStyle=tint
    c.fillRect(0,0,128,128)
  })})
const plane=new T.PlaneGeometry(1,1)
export function under(object:T.Object3D,x:number,z:number,w:number,d:number){
  const m=new T.Mesh(plane,shade)
  m.position.set(x,.016,z)
  m.rotation.x=-Math.PI*.5
  m.scale.set(w,d,1)
  object.add(m)
}

const local=new T.Vector3()
const normal=new T.Vector3()
const left=new T.Vector3()
const right=new T.Vector3()

// Sweep a narrow leather rein over a few control points. A small sag
// between each support keeps the leather taut when the horse takes up pull.
export function line(parent:T.Group,n:number,radius:number,flat=false){
  const section=5, steps=6
  const samples=(n-1)*steps+1
  const points=Array.from({length:n},()=>new T.Vector3())
  const cord=new T.CatmullRomCurve3(points,false,'catmullrom',.211)
  const g=new T.BufferGeometry()
  const attribute=new T.BufferAttribute(new Float32Array(samples*section*3),3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',attribute)
  const faces:number[]=[]
  for(let i=0;i<samples-1;i++)for(let j=0;j<section;j++){
    const a=section*i+j,b=section*i+(j+1)%section
    faces.push(a,b,b+section,a,b+section,a+section)
  }
  g.setIndex(faces)
  const mesh=new T.Mesh(g,leather)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  parent.add(mesh)
  function update(sag:number){
    for(let i=0;i<samples;i++){
      const t=i/(samples-1)
      cord.getPoint(t,local)
      cord.getPoint(Math.max(0,t-.004),left)
      cord.getPoint(Math.min(1,t+.004),right)
      const axis=right.sub(left).normalize()
      left.set(0,1,0).cross(axis).normalize()
      normal.crossVectors(axis,left)
      local.y-=sag*Math.sin(Math.PI*(i%steps)/steps)
      for(let j=0;j<section;j++){
        const a=j*2*Math.PI/section
        const w=Math.sin(a)*radius
        const v=Math.cos(a)*radius*(flat?.448:1)
        attribute.setXYZ(i*section+j,local.x+left.x*v+normal.x*w,local.y+left.y*v+normal.y*w,local.z+left.z*v+normal.z*w)
      }
    }
    attribute.needsUpdate=true
    g.computeVertexNormals()
  }
  return {points,update}
}

export type Load='casks'|'grain'|'greens'|'timber'
const dark=new T.MeshLambertMaterial({color:0x503320})
function box(parent:T.Group){
  const near=new T.Group()
  const far=new T.Group()
  parent.add(near,far)
  function mount(item:T.Object3D,x:number,y:number,z:number,turn=0,k=1){
    const base=new T.Group()
    base.position.set(x,y,z)
    base.rotation.y=turn
    base.scale.setScalar(k)
    base.add(item)
    return base
  }
  function fit(name:Model,x:number,y:number,z:number,turn=0,k=1){
    const close=propModel(name)
    const low=propModel(name,true)
    for(const [obj,level] of [[close,near],[low,far]] as const){
      obj.traverse(o=>{
        if(!(o instanceof T.Mesh))return
        if(o.geometry.hasAttribute('uv1'))o.material=carried
        o.castShadow=false
        o.receiveShadow=true
      })
      level.add(mount(obj,x,y,z,turn,k))
    }
    // A shadow-only copy keeps its lower triangle count at arm's length.
    const silhouette=low.clone()
    silhouette.traverse(o=>{
      if(o instanceof T.Mesh){
        o.castShadow=true
        o.layers.set(1)
        o.material=dark
      }
    })
    parent.add(mount(silhouette,x,y,z,turn,k))
  }
  function show(high:boolean){near.visible=high;far.visible=!high}
  return {fit,show}
}

function loadGoods(fit:ReturnType<typeof box>['fit'],cargo:Load){
  if(cargo==='timber'){
    for(const s of [-1,1])fit('lumber',-.286,.888,s*.226,0,.402)
    fit('deals',-.312,1.264,.011,.014,.524)
    fit('hawser',-.209,1.657,-.006,.169,.551)
  }else if(cargo==='casks'){
    fit('cask',-.874,.887,-.115,.274,1.06)
    fit('cask',-.07,.891,.13,-.862,.974)
    fit('pail',.443,.891,-.254,.13)
    fit('tub',.519,.89,.257,.038,.789)
  }else if(cargo==='grain'){
    for(let i=0;i<3;i++)for(const s of [-1,1]){
      fit('sack',-1+i*.527,.87,s*.251,.716*i+2*s,1.223)
    }
    fit('bundle',.573,.889,.033,.79,1.168)
    fit('bundle',-.771,1.489,-.243,2.273,1.194)
    fit('case',-.289,1.504,.239,.028,.834)
  }else{
    for(const s of [-1,1]){
      for(let i=0;i<2;i++){
        const x=-.82+i*.827,z=.242*s
        fit('case',x,.889,z,.01)
        fit('case',x,1.239,z,.046)
        fit('roots',x-.086,1.581,z,.106)
        fit('cabbage',x+.181,1.581,z+.04,.07)
      }
    }
    fit('sack',.594,.889,.167,1.867,1.178)
    fit('bundle',.583,.887,-.286,.445,1.02)
  }
}

export function wagon(seed:number,variant:number,load:Load){
  const root=new T.Group()
  root.name='Market wagon'
  root.userData.moving=true
  const rack=new T.Group(),pivot=new T.Group()
  root.add(rack,pivot)
  pivot.position.set(axle,0,0)
  const wagon=box(rack),steering=box(pivot)
  wagon.fit('wain',0,0,0)
  loadGoods(wagon.fit,load)
  steering.fit('shafts',0,0,0)
  const wheels=[true,false].map(front=>{
    const hub=new T.Group()
    const block=box(hub)
    const r=front?.519:.636
    const parent=front?pivot:root
    parent.add(hub)
    hub.position.set(front?0:-.973,r,0)
    for(const side of [-1,1]){
      block.fit(front?'forewheel':'hindwheel',0,0,.769*side,side>0?0:Math.PI)
      under(parent,hub.position.x,.769*side,.564,.292)
    }
    return {hub,r,block}
  })
  under(root,0,0,4.963,2.702)
  const animal=draught(variant)
  animal.root.position.x=lead
  under(animal.root,0,0,2.647,1.078)
  pivot.add(animal.root)
  const driver=createPerson(603+seed,load==='greens'?4:3,'drive')
  driver.root.position.set(1.015,.711,.054)
  driver.root.rotation.y=Math.PI/2
  rack.add(driver.root)
  const reins=[-1,1].map(s=>({s,trace:line(pivot,3,.023,true),rein:line(root,4,.013)}))
  const head=animal.head
  const hand=driver.driver!
  const grip=new T.Vector3()
  function update(time:number,dt:number,distance:number,metres:number,speed:number,steer:number,attention:number){
    const high=distance<18.1
    for(const {hub,r,block} of wheels){
      hub.rotation.z=-metres/r
      block.show(high)
    }
    const turn=Math.min(.418,Math.max(-.418,steer))
    pivot.rotation.y=turn
    const rock=.55*Math.sin(5.413*metres+seed)+.211*Math.sin(14.86*metres+seed)+.23*Math.sin(metres*35.89)
    rack.position.y=.012*rock
    rack.rotation.x=.009*rock
    rack.rotation.z=.004*rock
    wagon.show(high)
    steering.show(high)
    const sound=animal.update(time,metres,speed,distance,turn*.277,attention)
    driver.update(time,0,dt,distance)
    hand.sit(time,rock,turn)
    if(distance<63){
      // These matrices are local to the laden wagon, so steering can move
      // the bit independently from the hands holding the reins.
      pivot.updateMatrix()
      rack.updateMatrix()
      driver.root.updateMatrix()
      animal.root.updateMatrix()
      animal.body.updateMatrix()
      animal.neck.updateMatrix()
      head.updateMatrix()
      for(const {s,trace,rein} of reins){
        const body=animal.body.matrix
        const [start,middle,end]=trace.points
        start.set(.822,.719,.533*s)
        end.set(.307,1.242-1.146,.389*s).applyMatrix4(body).applyMatrix4(animal.root.matrix)
        middle.lerpVectors(start,end,.634)
        middle.z=.451*s
        trace.update(speed>.1?.009:.054)
        const [from,ring,loop,bit]=rein.points
        grip.copy(hand.hands[Number(s===-1)])
        from.copy(grip).applyMatrix4(driver.root.matrix).applyMatrix4(rack.matrix)
        ring.set(.111,1.415-1.146,.255*s)
        loop.set(.364,1.349-1.146,.388*s)
        bit.set(.206,-.354,.111*s).applyMatrix4(head.matrix).applyMatrix4(animal.neck.matrix)
        for(const v of [bit,ring,loop])v.applyMatrix4(body).applyMatrix4(animal.root.matrix).applyMatrix4(pivot.matrix)
        rein.update(.022+.009*Math.sin(time*2.6+s))
      }
    }
    return sound
  }
  return {root,update}
}
