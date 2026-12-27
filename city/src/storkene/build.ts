import * as T from 'three'
import type {P} from '../geometry'
import {flowers} from './meadow'
import {wader} from './movement'
import {feeding} from './plan'

export function buildStorkene(parent:T.Group){
  flowers(parent)
  const flock=new T.Group()
  flock.name='Storkene'
  flock.visible=false
  parent.add(flock)
  const birds=feeding.map((_,i)=>wader(flock,i))
  function update(time:number,dt:number,eye:P,beat:(p:P,power:number)=>void){
    if(Math.abs(eye[0]-1848)>189||Math.abs(eye[1]-966)>168){
      if(flock.visible)for(const bird of birds)bird.reset()
      flock.visible=false
      return
    }
    flock.visible=true
    for(const bird of birds)bird.update(time,dt,eye,beat)
  }
  // A level gaze cuts off the feet, then the wings. In the guided
  // eye-level view follow the nearest bird ahead through its takeoff.
  function gaze([x,z]:P,y:number,heading:number){
    if(!flock.visible)return
    let weight=0,tilt=0
    for(const {position:p} of birds){
      const dx=p.x-x,dz=p.z-z
      const d=Math.hypot(dx,dz)
      if(d>18||d<.01)continue
      const facing=(dx*Math.sin(heading)-dz*Math.cos(heading))/d
      const rise=T.MathUtils.smoothstep(p.y-y,1.52,3.54)
      const reach=d/(1+rise)
      const interest=T.MathUtils.smoothstep(facing,.719,.917)*(1-T.MathUtils.smoothstep(reach,5.75,9))
      const pull=interest*(1+4*rise)/Math.max(1,reach)
      tilt+=pull*T.MathUtils.clamp(Math.atan2(y+1.528-p.y,d),-.196,.227)
      weight+=pull
    }
    if(weight>0)return tilt/Math.max(.096,weight)
  }
  return {update,gaze}
}
