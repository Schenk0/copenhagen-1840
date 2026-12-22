import * as T from 'three'
import {type V} from './geometry'

export type Mooring={
  // The eye is fixed in the vessel's frame. The other end may be made
  // fast to a second boat lying alongside, or to a post on the quay.
  eye:V
  end:V
  aboard?:T.Matrix4
  thickness:number
  slack:number
}

const step=10,edges=5
export function moorings(scene:T.Scene,capacity:number,mat:T.Material){
  const n=capacity*(step+1)*edges
  const tube=new T.BufferGeometry()
  const corners:number[]=[]
  const st:number[]=[]
  const normal=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
  const position=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
  const angles=Array.from({length:edges},(_,i)=>new T.Vector2(Math.cos(i*2*Math.PI/edges),Math.sin(i*2*Math.PI/edges)))
  for(let i=0;i<capacity;i++){
    for(let j=0;j<=step;j++)for(let k=0;k<edges;k++){
      const a=i*(step+1)*edges+j*edges+k
      const b=a+(k===edges-1?1-edges:1)
      if(j<step)corners.push(a,b,a+edges,b,b+edges,a+edges)
      st.push(k/edges*.114,(j/step)*2.735)
    }
  }
  tube.setIndex(corners)
  tube.setAttribute('uv',new T.Float32BufferAttribute(st,2))
  tube.setAttribute('uv1',new T.Float32BufferAttribute(Array.from({length:n*2},(_,i)=>i%2?(5.5/128):0),2))
  tube.setAttribute('color',new T.Float32BufferAttribute(Array.from({length:n*3},(_,i)=>[.582,.465,.33][i%3]),3))
  tube.setAttribute('normal',normal)
  tube.setAttribute('position',position)
  const rig=new T.Mesh(tube,mat)
  rig.name='Fortøjninger'
  rig.userData.moving=true
  rig.receiveShadow=true
  rig.castShadow=true
  rig.frustumCulled=false
  rig.layers.enable(1)
  scene.add(rig)
  let used=0
  const a=new T.Vector3(),b=new T.Vector3(),p=new T.Vector3(),basis=new T.Vector3()
  const tx=new T.Vector3(),ty=new T.Vector3(),tz=new T.Vector3()
  return {
    add({eye,end,aboard,thickness,slack}:Mooring,frame:T.Matrix4){
      a.fromArray(eye).applyMatrix4(frame)
      b.fromArray(end)
      if(aboard)b.applyMatrix4(aboard)
      tx.set(b.z-a.z,0,a.x-b.x).normalize()
      for(let j=0;j<=step;j++){
        const t=j/step
        p.lerpVectors(a,b,t)
        p.y-=slack*4*t*(1-t)
        tz.subVectors(b,a)
        tz.y-=slack*4*(1-2*t)
        ty.crossVectors(tz,tx).normalize()
        for(const v of angles){
          basis.copy(tx).multiplyScalar(v.x).addScaledVector(ty,v.y)
          normal.setXYZ(used,basis.x,basis.y,basis.z)
          basis.multiplyScalar(thickness).add(p)
          position.setXYZ(used++,basis.x,basis.y,basis.z)
        }
      }
    },
    finish(){
      rig.visible=used>0
      if(!used)return
      tube.setDrawRange(0,6*step*used/(step+1))
      for(const attr of [normal,position]){
        attr.clearUpdateRanges()
        attr.addUpdateRange(0,used*3)
        attr.needsUpdate=true
      }
      used=0
    }
  }
}
