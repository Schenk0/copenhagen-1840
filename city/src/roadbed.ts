import type {Group} from 'three'
import {yardSoil} from './fladen/soil'
import {Batch,inside,type Frame,type P} from './geometry'
import {readPathMask} from './rosenborg/meadow'

// Draw in metres. The shader and the listener read the same green channel
// for exposed paving. The latter uses the centre of the noisy transition.
export function roadbed(f:Frame,plots:P[][],base:string,res=4){
  const area=plots.flat(),xs=area.map(p=>p[0]),zs=area.map(p=>p[1])
  const x=Math.floor(Math.min(...xs))-1,z=Math.floor(Math.min(...zs))-1
  const w=Math.ceil(Math.max(...xs))-x+1,h=Math.ceil(Math.max(...zs))-z+1
  const canvas=document.createElement('canvas')
  canvas.width=w*res
  canvas.height=h*res
  const g=canvas.getContext('2d',{willReadFrequently:true})!
  g.fillStyle=base
  g.fillRect(0,0,canvas.width,canvas.height)
  g.setTransform(res*f.dx,res*f.dz,res*f.dz,-res*f.dx,res*(f.x-x),res*(f.z-z))
  g.lineCap=g.lineJoin='round'
  function lay(parent:Group,name:string,level=.014,relief?:(b:Batch)=>void){
    const b=new Batch()
    for(const plot of plots)b.surface(0xffffff,plot,()=>level,p=>p)
    // A raised bed can share the level road’s surface and footstep mask.
    relief?.(b)
    const {texture,pixels}=readPathMask(g)
    const mesh=b.mesh(parent,yardSoil(texture,-x,-z,w,h),false)!
    mesh.name=name
    mesh.userData.fixedWorld=mesh.userData.groundDetail=true
    return (p:P)=>{
      const u=p[0]-x,v=p[1]-z
      if(u<0||u>=w||v<0||v>=h)return false
      const at=Math.floor(u*res)+Math.floor(v*res)*res*w
      return pixels[4*at+1]<84&&plots.some(plot=>inside(p,plot))
    }
  }
  return {g,lay}
}
