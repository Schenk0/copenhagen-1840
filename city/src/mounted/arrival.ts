import {MathUtils,Quaternion,Vector3,type PerspectiveCamera} from 'three'
import {entry,type Horse} from './bridle'
import {amager} from '../christiansvold/site'
import {el} from '../map'

const {smoothstep}=MathUtils
const first=new Vector3(1248,109,862)
const look=new Vector3()
const ride=new Quaternion()

// The camera closes on the moving rider. Distance along the bridge is
// the clock, so a slow frame can't put the camera through the timber gate.
export function arrival(){
  const root=document.documentElement
  const screen=el('arrival-screen')
  const city=el('arrival-title')
  const still=el('arrival-still')
  const sound=el('sound')
  const slot=document.createTextNode('')
  const active=()=>root.classList.contains('approach')
  function start(){
    if(slot.isConnected)return
    screen.hidden=false
    still.style.opacity=city.style.opacity=screen.style.opacity='1'
    root.classList.add('approach')
    sound.before(slot)
    const options=el('arrival-options')
    options.prepend(sound)
    options.querySelector('a')!.onclick=finish
    el('arrival-skip').onclick=finish
  }
  // The foot link is live while the game script is still downloading.
  if(active()&&location.hash&&location.hash!=='#ride')root.classList.remove('approach')
  if(active())start()
  function finish(){
    if(!active())return
    slot.replaceWith(sound)
    root.classList.remove('approach')
    screen.hidden=true
  }
  function frame(camera:PerspectiveCamera,horse?:Horse){
    if(!horse?.arriving||horse.progress>=entry.chase){finish();return}
    const t=(horse.progress-entry.start)/(entry.chase-entry.start)
    const out=1-smoothstep(t,0,1)
    // Clear the last trees by the toll road before dropping behind the
    // rider. Keep the horse in view through the turn on the island.
    const eye=camera.position
    ride.copy(camera.quaternion)
    const high=eye.y
    eye.lerp(first,out**1.45)
    eye.y=high+(first.y-high)*out**1.87
    const yaw=Math.atan2(amager.x-eye.x,eye.z-amager.z)-.091*smoothstep(out,.55,1)
    const pitch=.079+.141*out+.241*out*(1-out)
    camera.lookAt(look.set(eye.x+Math.sin(yaw),eye.y-Math.tan(pitch),eye.z-Math.cos(yaw)))
    camera.quaternion.slerp(ride,smoothstep(t,.61,1))
    still.style.opacity=String(1-smoothstep(t,0,.089))
    city.style.opacity=String(1-smoothstep(t,.111,.39))
    screen.style.opacity=String(1-smoothstep(t,.831,1))
  }
  return {start,frame,finish,get active(){return active()}}
}
