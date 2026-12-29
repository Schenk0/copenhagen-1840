import * as T from 'three'
import {dist,type P} from './geometry'
import {streetVisibility} from './visibility'
import {flat,paving} from './paving'

// Keep the real opposing houses in the glass. Store radial distance in the
// alpha channel of opaque surfaces for parallax correction away from the probe.
export const reflectionShader=`
  uniform samplerCube streetEnv, lastEnv;
  uniform vec3 probeOrigin, lastOrigin;
  uniform bool photographing;
  uniform float fadeEnv;
  vec3 fromStreet(samplerCube faces,vec3 centre,vec3 p,vec3 dir,float lod){
    vec3 rel=p-centre;
    float depth=textureLod(faces,dir,1.43).a*64.;
    float t=clamp(depth-dot(rel,dir),.8,65.);
    for(int i=0;i<3;i++){
      vec3 at=rel+dir*t;
      float reach=textureLod(faces,at,1.1).a*64.;
      float delta=reach-length(at);
      t=clamp(t+delta*.86,1.,65.);
    }
    vec3 r=rel+dir*t;
    vec3 c=textureLod(faces,r,lod).rgb;
    return min(c,vec3(3.2));
  }
  vec3 reflectedStreet(vec3 p,vec3 reflected,float roughness){
    float lod=.32+7.*roughness;
    if(photographing||fadeEnv<0.)return vec3(.14,.155,.171);
    vec3 c=fromStreet(streetEnv,probeOrigin,p,reflected,lod);
    if(fadeEnv<1.)c=mix(fromStreet(lastEnv,lastOrigin,p,reflected,lod),c,fadeEnv);
    return c;
  }
`

export function probes(renderer:T.WebGLRenderer,scene:T.Scene){
  const origin=new T.Vector3(),prior=new T.Vector3()
  const visibility=streetVisibility()
  const make=()=>new T.WebGLCubeRenderTarget(384,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    minFilter:T.LinearMipMapLinearFilter,generateMipmaps:true,
  })
  let write=make(),read=make()
  // Glass parallax saturates at 65 metres. Keep enough street for
  // nearby rooflines, while excluding distant yards from the cube.
  const camera=new T.CubeCamera(.11,139,write)
  camera.coordinateSystem=renderer.coordinateSystem
  camera.updateCoordinateSystem()
  const uniforms={
    streetEnv:{value:read.texture},lastEnv:{value:read.texture},
    probeOrigin:{value:origin},lastOrigin:{value:prior},
    photographing:{value:false},fadeEnv:{value:-1}
  }
  let at:P|undefined,face=0,cooldown=0
  const exclude:T.Object3D[]=[]
  function update(p:P,time:number,ground:number,shadowPass:boolean){
    const eye=ground+1.834
    const first=!at
    const here=camera.position
    // A cut can interrupt a capture partway through. Use the sky alone
    // until the new district has all six faces, never the old street.
    if(!first&&(Math.hypot(here.x-p[0],here.z-p[1])>21||Math.abs(here.y-eye)>2.689)){
      uniforms.fadeEnv.value=-1
      face=0
    }
    const arriving=uniforms.fadeEnv.value<0
    if(arriving){
      if(!first&&shadowPass)return false
    }else{
      uniforms.fadeEnv.value=Math.min(1,uniforms.fadeEnv.value+time*2.7)
      cooldown-=time
      if(shadowPass||cooldown>0)return false
      if(!face && (dist(at!,p)<(eye>3.1?2.871:8.6) || uniforms.fadeEnv.value<1))return false
    }
    if(!face){
      camera.position.set(p[0],eye,p[1])
      camera.updateMatrixWorld(true)
      uniforms.lastEnv.value=read.texture
    }
    scene.traverseVisible(o=>{if(o.userData.moving)exclude.push(o)})
    for(const obj of exclude)obj.visible=false
    const target=renderer.getRenderTarget()
    const auto=renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate=false
    uniforms.photographing.value=true
    // At window-reflection resolution the material normal carries the
    // cobble relief. Reserve the displaced geometry for the player's view.
    const stones=paving.geometry
    paving.geometry=flat
    // Only the loading screen takes all six pictures at once. After a
    // jump take one every frame, then resume the slower walking cadence.
    const end=first?6:face+1
    while(face<end){
      write.texture.mipmapsAutoUpdate=face===5
      renderer.setRenderTarget(write,face)
      const direction=camera.children[face] as T.PerspectiveCamera
      visibility.mask(scene,direction,camera.position)
      renderer.render(scene,direction)
      visibility.restore()
      face++
    }
    paving.geometry=stones
    cooldown=.071
    renderer.setRenderTarget(target)
    uniforms.photographing.value=false
    renderer.shadowMap.autoUpdate=auto
    for(const obj of exclude)obj.visible=true
    exclude.length=0
    if(face<6)return true
    prior.copy(origin)
    origin.copy(camera.position)
    at=[origin.x,origin.z]
    uniforms.lastEnv.value=read.texture
    uniforms.streetEnv.value=write.texture
    uniforms.fadeEnv.value=arriving?1:0
    const done=write
    write=read
    read=done
    face=0
    return true
  }
  return {uniforms,update}
}
