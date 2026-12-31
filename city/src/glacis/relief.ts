import * as T from 'three'
import {Batch} from '../geometry'
import {western,eastern} from '../christiansvold/redan'
import {grid,grade} from './site'

export function relief(parent:T.Group,soil:T.Material){
  const {origin:[x0,z0],span,step,cols,rows,width,data,shore}=grid
  const base=new Batch()
  for(const plan of [...shore,western,eastern])base.surface(0xffffff,plan,()=>grade,p=>p)
  const edge=base.mesh(parent,soil,false)!
  edge.name='Glaciset · ved vandet'
  edge.renderOrder=5
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const positions:number[]=[],uv:number[]=[],index:number[]=[],normals:number[]=[]
    const vertices=new Map<number,number>()
    function corner(k:number){
      const known=vertices.get(k)
      if(known!==undefined)return known
      const x=x0+k%width*step,z=z0+Math.floor(k/width)*step
      const id=vertices.size
      vertices.set(k,id)
      positions.push(x,grade+.01*data[k],z)
      const dx=((data[k-1]??0)-(data[k+1]??0))*.005/step
      const dz=((data[k-width]??0)-(data[k+width]??0))*.005/step
      normals.push(dx,1,dz)
      uv.push(x,z)
      return id
    }
    for(let b=0;b<span;b++)for(let a=0;a<span;a++){
      const n=(j*span+b)*width+i*span+a
      const mid=data[n+1]|data[n+width]
      if(mid||data[n])index.push(corner(n),corner(n+width),corner(n+1))
      if(mid||data[n+width+1])index.push(corner(n+1),corner(n+width),corner(n+width+1))
    }
    if(!index.length)continue
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geometry.setIndex(index)
    const hill=new T.Mesh(geometry,soil)
    hill.name='Ved søerne · enge'
    hill.receiveShadow=true
    hill.renderOrder=4
    hill.userData.fixedWorld=true
    parent.add(hill)
  }
}
