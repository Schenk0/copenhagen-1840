import type {Frame} from './geometry'
import {dimensions,dress,type Model} from './models'
import {prop} from './world'

export function rectangle(f:Frame,x:number,n:number,w:number,d:number,yaw=0){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const at=(u:number,v:number)=>f.point(x+c*u-s*v,n+s*u+c*v)
  return [at(-w/2,-d/2),at(-w/2,d/2),at(w/2,d/2),at(w/2,-d/2)]
}

/** Ground-level objects the walker and camera need to go around. */
export function stand(f:Frame){
  const put=dress(f)
  return (name:Model,x:number,n:number,yaw=0,k=1)=>{
    const [w,,d]=dimensions[name]
    put(name,x,.002,n,yaw,k)
    prop(rectangle(f,x,n,w*k*.928,d*k*.928,yaw))
  }
}
