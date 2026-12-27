import type {PerspectiveCamera} from 'three'
import {clamp,type P} from './geometry'
import {floor,telescope} from './optik/plan'

// Look down the instrument's actual optical axis. Keep the angular field
// inside the round aperture consistent across portrait and landscape screens.
export function eyepiece(camera:PerspectiveCamera,lens:HTMLElement,cut:()=>void){
  const {eye,target}=telescope
  let pan=0,tilt=0,field=0,previousZoom=1
  const using=()=>!lens.hidden
  function ready(p:P,height:number){
    const x=p[0]-eye[0],z=p[1]-eye[2]
    return x*x+z*z<1.82**2&&Math.abs(height-floor)<.13
  }
  function open(){
    pan=tilt=0
    field=3.45
    previousZoom=camera.zoom
    lens.hidden=false
    cut()
  }
  function close(){
    if(!using())return
    lens.hidden=true
    camera.zoom=previousZoom
    camera.updateProjectionMatrix()
    cut()
  }
  function zoom(){
    return Math.min(1,camera.aspect)*Math.tan(camera.fov*Math.PI/360)/Math.tan(field*Math.PI/360)
  }
  function look(dx:number,dy:number){
    const scale=zoom()
    pan=clamp(pan+dx/scale,-.054,.054)
    tilt=clamp(tilt+dy/scale,-.055,.035)
  }
  function wheel(delta:number){
    field=clamp(field*Math.exp(delta*.00142),1.49,5.55)
  }
  function aim(){
    camera.position.set(...telescope.camera)
    camera.lookAt(...target)
    camera.rotateY(-pan)
    camera.rotateX(-tilt)
  }
  return {ready,using,open,close,aim,zoom,look,wheel}
}
