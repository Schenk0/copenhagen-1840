import {extraPastures} from './fields'
import {drove} from '../strandvej/drove'
import * as T from 'three'
import {resident} from '../crowd'
import {dist,type P} from '../geometry'
import {elevation,grade,pastures} from '../glacis/site'
import {ease} from '../hoof'
import {loadModel,additionalModels} from '../models'
import {under} from '../contact'
import livestock from '../../assets/grazing/flock.glb'
import {baseColour,coat} from './coat'
import {makeHerd} from './pasture'
import {makeRig,prepare,type Species} from './rig'

let meshes:ReturnType<typeof prepare>
export async function loadGrazers(){
  meshes=prepare(await loadModel(livestock))
  additionalModels(livestock,meshes.refine)
}

// Freeze a low silhouette in the same stance the rigs ease into at range.
// Three draws cover all the distant fields, without updating their bones.
function distant(rig:ReturnType<typeof makeRig>,species:Species,count:number){
  rig.pose(species,100,0,0,0,0,1,0,0)
  rig.root.updateMatrixWorld(true)
  const geometry=rig.skin.geometry.clone()
  const {position,color,uv1}=geometry.attributes
  const p=new T.Vector3()
  for(let i=0;i<position.count;i++){
    rig.skin.getVertexPosition(i,p)
    const part=Math.floor(uv1.getX(i)*32)
    const dark=species!=='cow'&&(position.getX(i)>.54||position.getY(i)<.268||part===1)
    const k=dark?.245:1
    color.setXYZ(i,color.getX(i)**2*k,color.getY(i)**2*k,color.getZ(i)**2*k)
    position.setXYZ(i,p.x,p.y,p.z)
  }
  geometry.computeVertexNormals()
  geometry.deleteAttribute('skinIndex')
  geometry.deleteAttribute('skinWeight')
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.846,userData:{actor:true,outdoors:true}})
  const far=new T.InstancedMesh(geometry,material,count)
  far.instanceMatrix.setUsage(T.DynamicDrawUsage)
  far.frustumCulled=false
  far.visible=false
  far.name='Overdrev · '+species
  far.receiveShadow=true
  far.setColorAt(0,new T.Color())
  return far
}

export function grazing(parent:T.Group){
  const fields=[...pastures,...extraPastures,drove].map((p,i)=>makeHerd(i,p))
  for(const [index,u,v,id] of [[0,12,-7,19],[3,-12,8,3],[4,12,11,8],[6,9,13,19],[8,11,-8,3],[15,8,7,19]]){
    const [x,z]=fields[index].centre
    const here:P=[x+u,z+v]
    resident(here,Math.atan2(-u,v),id,'watch',grade+elevation(...here))
  }
  const animals=new T.Group()
  animals.name='Faar og Køer'
  animals.userData.moving=true
  parent.add(animals)
  // Two fields are further apart than the active radii. Reuse one
  // flock's worth of rigs as the walker travels across the countryside.
  const limit=Math.max(...fields.map(f=>f.herd.length))
  const live=Array.from({length:limit},()=>{
    const {material,dye}=coat()
    const rig=makeRig(meshes,material)
    rig.root.visible=false
    under(rig.root,-.033,0,1.472,.673)
    animals.add(rig.root)
    return {...rig,dye}
  })
  const size=fields.reduce((n,f)=>n+f.herd.length,0)
  const far={
    cow:distant(live[0],'cow',size),
    ewe:distant(live[0],'ewe',size),
    lamb:distant(live[0],'lamb',size)
  }
  const groups=Object.values(far)
  animals.add(...groups)
  const pose=new T.Object3D()
  const up=new T.Vector3(0,1,0),normal=new T.Vector3()
  const tint=new T.Color()
  function place(object:T.Object3D,[x,z]:P,yaw:number,scale:number){
    const h=.483*scale
    normal.set(elevation(x-h,z)-elevation(x+h,z),2*h,elevation(x,z-h)-elevation(x,z+h)).normalize()
    object.quaternion.setFromUnitVectors(up,normal)
    object.rotateY(yaw)
    object.position.set(x,grade+elevation(x,z),z)
    object.scale.setScalar(scale)
  }
  return (_time:number,dt:number,eye:P,call:(p:P,species:Species)=>void)=>{
    let used=0
    for(const mesh of groups)mesh.count=0
    for(const field of fields){
      const offset=dist(field.centre,eye)
      if(offset>315+field.r)continue
      if(offset<54+field.r)field.tick(Math.min(dt,.053),eye)
      for(const f of field.herd){
        const {species,p,scale,yaw,colour}=f
        const range=dist(p,eye)
        if(range>315)continue
        if(range<46&&f.graze<.259&&f.trot<.632)call(p,species)
        if(range<54&&used<limit){
          const actor=live[used++]
          actor.root.visible=true
          actor.dye(species,colour)
          place(actor.root,p,yaw,scale)
          const strength=ease(range,54,39)
          actor.pose(species,range/scale,f.age,f.phase,f.walk*strength,f.trot,
            1+(f.graze-1)*strength,f.look*strength,f.alert*strength)
        }else{
          const batch=far[species]
          place(pose,p,yaw,scale)
          pose.updateMatrix()
          batch.setMatrixAt(batch.count,pose.matrix)
          batch.setColorAt(batch.count,tint.setHex(baseColour(species,colour)))
          batch.count++
        }
      }
    }
    for(let i=used;i<limit;i++)live[i].root.visible=false
    for(const mesh of groups){
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=true
      mesh.instanceColor!.needsUpdate=true
    }
  }
}
