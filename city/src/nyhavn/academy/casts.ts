import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {loadModel} from '../../models'
import models from '../../../assets/nyhavn/casts.glb'
import {hall,pos} from './room'

export type Study='KAS255'|'KAS35'|'KAS199'|'KAS838'|'KAS2118'|'KAS518'|'KAS2120'|
  'KAS1513'|'KAS275'|'KAS615'|'KAS335'|'DEP457'|'KAS27'

const archive=new Map<string,T.BufferGeometry>()

// Decode the integer attributes before applying the packed node scale.
// Both the in-game geometry and the light survey use world coordinates.
export async function loadCasts(){
  const gltf=await loadModel(models)
  gltf.updateMatrixWorld()
  gltf.traverse(obj=>{
    if(!(obj instanceof T.Mesh))return
    const source:T.BufferGeometry=obj.geometry
    const dest=new T.BufferGeometry()
    for(const key of ['position','normal','color']){
      const a=source.getAttribute(key)
      const attr=new T.Float32BufferAttribute(new Float32Array(3*a.count),3)
      for(let i=0;i<a.count;i++)attr.setXYZ(i,a.getX(i),a.getY(i),a.getZ(i))
      dest.setAttribute(key,attr)
    }
    dest.setIndex(source.index)
    dest.applyMatrix4(obj.matrixWorld)
    archive.set(obj.parent?.name||obj.name,dest)
  })
}

export function studies(){
  const pieces:T.BufferGeometry[]=[]
  return {
    add(name:Study,x:number,y:number,d:number,rotation:number,scale=1){
      const shape=archive.get(name)
      if(!shape)throw new Error('Missing Academy cast '+name)
      const m=new T.Matrix4().makeRotationY(rotation-Math.atan2(hall.dz,hall.dx))
      m.scale(new T.Vector3(scale,scale,scale)).setPosition(...pos(x,y,d))
      pieces.push(shape.clone().applyMatrix4(m))
    },
    finish(group:T.Group){
      const material=new T.MeshStandardMaterial({color:0xf9f3e8,roughness:.764,vertexColors:true})
      const mesh=new T.Mesh(mergeGeometries(pieces),material)
      mesh.castShadow=mesh.receiveShadow=true
      mesh.name='Kunstakademiet · gips'
      mesh.layers.enable(1)
      group.add(mesh)
    }
  }
}
