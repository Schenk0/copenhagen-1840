import {trinityLight} from './trinity/radiance'
import type {SkyUniforms} from './light'
import {overcast} from './airlight'
import {roomUniforms,interiorLight} from './indoorLight'
import * as T from 'three'
import {span,skylight,sampleSkylight} from './skylight'
import { probes,reflectionShader } from './reflections'
import type { P } from './geometry'

// Cache the fixed sun and an approximate sky / reflected light field in a
// neighbourhood around the walker. Moving people still use the near shadow.
const cell = 24
const depth = (size:number) => new T.DepthTexture(size,size,T.UnsignedIntType)
export const capture = new T.ShaderMaterial({
  vertexColors:true,
  side:T.DoubleSide,
  vertexShader:`
    varying vec3 tint, location;
    void main() {
      tint = color.rgb;
      vec4 p = vec4(position,1.);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      location=(modelViewMatrix*p).xyz;
      gl_Position=projectionMatrix*vec4(location,1.);
    }`,
  fragmentShader:`
    varying vec3 tint, location;
    void main() {
      float incidence=normalize(cross(dFdx(location),dFdy(location))).z;
      gl_FragColor=vec4(tint,abs(incidence));
    }`
})

const lightHelpers=sampleSkylight+overcast+`
  uniform sampler2DShadow sunlight;
  uniform mat4 sunSpace;
  uniform vec3 lightAnchor;
  uniform mat4 laneSpace;
  uniform sampler2D laneSun;
  uniform float diskPhase;
  // Keep the two sampling loops compact across street materials.
  uniform int discTaps,discSearch;
  float penumbra(sampler2DShadow depth,vec3 q,float radius){
    vec2 a=radius*vec2(.92388,.38268);
    vec2 b=vec2(a.y,-a.x);
    return .25*(texture(depth,q+vec3(a,0.))+texture(depth,q-vec3(a,0.))+
                texture(depth,q+vec3(b,0.))+texture(depth,q-vec3(b,0.)));
  }
  // Difference in metres along the sun ray. Extrapolate the receiving
  // surface to the sample centre so sloping roofs don't shadow themselves.
  float blocker(vec3 q,vec2 grade,vec2 offset){
    vec2 sampleAt=floor(q.xy+offset);
    float hit=texelFetch(laneSun,ivec2(sampleAt),0).r;
    return (q.z-hit)*224.+dot(grade,sampleAt+.5-q.xy);
  }
  float sunlightAt(vec3 p,vec3 n){
    vec3 q=(laneSpace*vec4(p+n*.005,1.)).xyz*.5+.5;
    q.xy*=4096.;
    vec3 plane=(mat3(laneSpace)*n)*vec3(27.,27.,-112.);
    vec2 grade=plane.xy*(54./4096.)/max(.10,plane.z);
    q.z-=(.003+.003*(1.-abs(plane.z)))/224.;

    // Search the projected solar disc for casters. A cornice several
    // storeys up gives a much softer penumbra than a step or threshold.
    float turn=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))+diskPhase);
    vec2 dir=vec2(cos(turn),sin(turn));
    const mat2 spiral=mat2(-.73737,.67549,-.67549,-.73737);
    float closest=blocker(q,grade,vec2(0.));
    float reach=max(0.,closest);
    float hits=step(.0,closest);
    for(int i=1;i<=discSearch;i++){
      float z=blocker(q,grade,dir*(float(i)*1.965));
      hits+=step(.0,z);
      reach+=max(.0,z);
      dir=spiral*dir;
    }
    if(hits==0.)return 1.;
    if(hits==6.)return 0.;
    // About .53 degrees of arc, with a small floor from the texel size.
    float radius=clamp(.00465*(4096./54.)*reach/hits,.971,12.);
    float amount=0.;
    for(int i=0;i<discTaps;i++){
      vec2 offset=dir*radius*sqrt((float(i)+.5)/11.);
      amount+=step(blocker(q,grade,offset),0.);
      dir=spiral*dir;
    }
    return amount/11.;
  }
  float streetShadow(float local,vec3 p,vec3 normal){
    float d=distance(lightAnchor,p);
    float t=smoothstep(19.,24.,d);
    float buildings=t<1.?sunlightAt(p,normal):1.;
    float clouds=cloudShadow(p);
    if(t==0.)return clouds*min(local,buildings);
    vec3 s=(sunSpace*vec4(p+normal*.048,1.)).xyz*.5+.5;
    float farEdge=max(abs(s.x-.5),abs(s.y-.5));
    float vis=penumbra(sunlight,vec3(s.xy,s.z-.000073),.817/4096.);
    return clouds*min(local,mix(buildings,mix(vis,1.,smoothstep(.43,.5,farEdge)),t));
  }
`

const startLight=T.ShaderChunk.lights_fragment_begin.replace(
  /getShadow\( directionalShadowMap\[ i \][^;]+?vDirectionalShadowCoord\[ i \] \)/,
  'streetShadow($&,streetPoint,geometricFace)'
)

export function reflectedLight(renderer:T.WebGLRenderer, scene:T.Scene, sun:T.DirectionalLight, direction:T.Vector3, skyUniforms:SkyUniforms){
  // Layer 1 casts fresh silhouettes every frame. All other casters are
  // fixed. Their cached depth maps refresh with the street and district.
  const lane=new T.OrthographicCamera(-27,27,27,-27,8,232)
  const laneSun=depth(4096)
  laneSun.minFilter=laneSun.magFilter=T.NearestFilter
  const nearby=new T.WebGLRenderTarget(4096,4096,{format:T.RedFormat,depthTexture:laneSun})
  const laneSpace=new T.Matrix4()
  const laneCentre=new T.Vector3(Infinity,0,Infinity)
  const overhead = new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,1,73)
  overhead.up.set(0,0,-1)
  const wide = new T.OrthographicCamera(-149,149,149,-149,9,518)
  const roofs=new T.WebGLRenderTarget(1536,1536,{depthTexture:depth(1536)})
  const sunlight=depth(4096)
  sunlight.compareFunction=T.LessEqualCompare
  sunlight.minFilter=sunlight.magFilter=T.LinearFilter
  const streets=new T.WebGLRenderTarget(4096,4096,{type:T.UnsignedShort4444Type,depthTexture:sunlight})
  const neighbourhood=new T.Vector2(Infinity,Infinity)
  const sunSpace=new T.Matrix4()
  const common={
    neighbourhood:{value:neighbourhood},
    weatherTime:{value:0},
    sunlight:{value:sunlight},
    sunSpace:{value:sunSpace},
  }
  const field=skylight(roofs.depthTexture!,streets.texture,common)
  const reflections=probes(renderer,scene)
  const phase={value:0}
  const uniforms={...skyUniforms,roofPlan:{value:roofs.depthTexture},discSearch:{value:5},discTaps:{value:11},diskPhase:phase,...roomUniforms,...common,...reflections.uniforms,laneSpace:{value:laneSpace},laneSun:{value:laneSun},lightAnchor:{value:sun.target.position},probeAtlas:{value:field.texture},skyOrigin:{value:field.origin}}
  const lit=new WeakSet<T.Material>()
  function attach(material:T.Material){
    if(lit.has(material))return
    lit.add(material)
    if(!(material instanceof T.MeshLambertMaterial||material instanceof T.MeshStandardMaterial||material instanceof T.MeshPhongMaterial))return
    const base=material.onBeforeCompile
    // Keep distinct cache keys for the underlying material customisations.
    const key=material.customProgramCacheKey()
    const actor=!!material.userData.actor
    const indoor=!material.userData.outdoors
    const functions=indoor?interiorLight:''
    material.customProgramCacheKey=()=>key+(actor?'-actor':'-skylight')+(indoor?'-interior':'')
    material.onBeforeCompile=function(shader,context){
      base.call(this,shader,context)
      // A variant such as the Round Tower plaster can borrow an already
      // primed material's finish. Its own hook supplies the lighting once.
      if(this!==material)return
      Object.assign(shader.uniforms,uniforms)
      shader.fragmentShader=reflectionShader+lightHelpers+functions+shader.fragmentShader
        .replace('#include <fog_fragment>',`
          #ifdef USE_FOG
           {
            float eyeDistance=length(vViewPosition);
            float airDistance=max(0.,eyeDistance-fogNear);
            float highView=smoothstep(8.5,34.8,abs(cameraPosition.y));
            float skyline=smoothstep(fogFar*mix(.612,.662,highView),fogFar,eyeDistance);
            // Beyond the range of the shafts, skylight lifts distant
            // shadowed facades. Only the sunward haze tends to ochre.
            float fogAmount=1.-exp(-mix(.00091,.00067,highView)*airDistance)*(1.-skyline);
            ${indoor?'fogAmount*=1.-.94*(roomType>1?probeShelter(roomLocation(streetPoint)):inRoom);':''}
            vec3 wind=normalize(-vViewPosition*mat3(viewMatrix));
            float forwardScatter=max(.0,dot(wind,normalize(vec3(85.,81.,34.))));
            vec3 morning=mix(vec3(1.97,1.85,1.76),vec3(2.84,2.38,1.96),pow(forwardScatter,4.));
            vec3 veil=mix(vec3(.276,.343,.473),vec3(.466,.581,.749),highView)
              +vec3(.326,.238,.163)*pow(forwardScatter,4.);
            vec3 distantLight=mix(gl_FragColor.rgb,veil,fogAmount);
            gl_FragColor.rgb=mix(distantLight,morning,skyline*skyline);
           }
          #endif
        `)
        .replace('#include <opaque_fragment>',`
          #include <opaque_fragment>
          #ifdef OPAQUE
            if(photographing)gl_FragColor.a=min(1.,length(vViewPosition)/64.);
            ${actor?'else gl_FragColor.a=.25;':''}
          #endif
        `)
        .replace('#include <lights_fragment_begin>',`
          vec3 streetPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 streetNormal=normalize(normal*mat3(viewMatrix));
          vec3 geometricFace=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))*mat3(viewMatrix));
          ${startLight}
        `)
        .replace('#include <lights_fragment_end>',`
          vec3 bounced=skyAt(streetPoint,streetNormal);
          vec3 indirect=bounced;
          ${indoor?`
          float inRoom=shelter(roomLocation(streetPoint+(roomType>1?.136:.0)*streetNormal));
          if(inRoom>0.){
            vec3 room=fromRoom(streetPoint,streetNormal);
            ${actor?'room*=1.+.647*(1.-smoothstep(.064,.229,room.g));':''}
            bounced=mix(bounced,room,inRoom);
            indirect=mix(indirect,room*(irradiance+iblIrradiance),inRoom);
          }
          ${actor?'totalEmissiveRadiance*=mix(1.,.089,inRoom);':''}
          `:''}
          ${actor?trinityLight:''}
          irradiance=indirect;
          iblIrradiance=vec3(.0);
          #ifdef RE_IndirectSpecular
            radiance*=min(bounced,vec3(1.));
            #ifdef STANDARD
              if(fadeEnv>=0.&&!photographing&&material.roughness<.84){
                vec3 r=reflect(normalize(streetPoint-cameraPosition),streetNormal);
                vec3 local=textureLod(streetEnv,r,1.+material.roughness*6.9).rgb;
                float mixAmount=1.-smoothstep(.59,.84,material.roughness);
                // The outdoor reflection cube sees through party walls.
                // Keep its sky out of sheltered floors and polished stock.
                ${indoor?'local*=mix(vec3(1.),min(bounced*1.73+vec3(.256*material.metalness),vec3(1.)),inRoom);':''}
                radiance=mix(radiance,local*.81,mixAmount);
              }
            #endif
          #endif
          #include <lights_fragment_end>
        `)
    }
    material.needsUpdate=true
  }
  const hidden:T.Object3D[]=[]
  const cutouts=new Map<T.Mesh,T.Material>()
  const moored:T.Mesh[]=[]
  let high=false, streetsPending=false
  function update([x,z]:P,time:number,height:number){
    common.weatherTime.value=time
    phase.value=(phase.value+.618034)%1
    // Cross a corner once. Snapping both axes when either leaves the
    // overlap avoids two 4096² captures a few steps apart on diagonals.
    const offset=Math.max(Math.abs(x-neighbourhood.x),Math.abs(z-neighbourhood.y))
    const shift=offset>=.619*cell
    const ix=shift?cell*Math.round(x/cell):neighbourhood.x
    const iz=shift?cell*Math.round(z/cell):neighbourhood.y
    const outside=height>15
    const moved=!laneCentre.equals(sun.target.position)
    // Keep the roof plan paired with its own centre and the street shadows
    // with their own projection. At walking speed either remains accurate
    // for the next frame, so give each capture a separate turn on the GPU.
    const arrival=outside!==high||offset>cell*1.5
    const roofsDue=arrival||(!moved&&shift)
    const streetsDue=arrival||(!moved&&streetsPending&&!roofsDue)
    const busy=moved||roofsDue||streetsDue
    if(high!==outside){
      high=outside
      const extent=high?467:149
      Object.assign(wide,{left:-extent,right:extent,bottom:-extent,top:extent,far:high?1574:518})
      wide.updateProjectionMatrix()
    }
    scene.traverseVisible(obj=>{
      if(obj instanceof T.Mesh){
        if(moved&&obj.userData.moored)moored.push(obj)
        if(Array.isArray(obj.material))obj.material.forEach(attach)
        else {
          attach(obj.material)
          if(busy&&obj.material.userData.silhouette)cutouts.set(obj,obj.material)
        }
      }
      if(busy && (obj.userData.moving || (obj instanceof T.Mesh&&!obj.castShadow)))hidden.push(obj)
    })
    if(!busy){
      field.step(renderer)
      return false
    }
    const before=renderer.getRenderTarget()
    const prior=renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate=false
    // Only the wide street pass supplies colour to the bounce probes.
    const clearColour=renderer.autoClearColor
    capture.colorWrite=renderer.autoClearColor=false
    scene.overrideMaterial=capture
    for(const obj of hidden)obj.visible=false
    // Nearby leaves cast moving shadows. Keep their alpha masks in
    // the cached district shadows, sky light and volumetric shafts.
    if(moved){
      for(const mesh of moored)mesh.visible=false
      for(const mesh of cutouts.keys())mesh.visible=false
      laneCentre.copy(sun.target.position)
      lane.position.copy(laneCentre).add(direction)
      lane.lookAt(laneCentre)
      lane.updateMatrixWorld()
      laneSpace.multiplyMatrices(lane.projectionMatrix,lane.matrixWorldInverse)
      renderer.setRenderTarget(nearby)
      renderer.render(scene,lane)
      for(const mesh of moored)mesh.visible=true
      moored.length=0
      for(const mesh of cutouts.keys())mesh.visible=true
    }
    if(roofsDue||streetsDue){
      for(const [mesh,material] of cutouts)mesh.material=material.userData.silhouette
      if(roofsDue){
        neighbourhood.set(ix,iz)
        overhead.position.set(ix,71,iz)
        overhead.lookAt(ix,0,iz)
        renderer.setRenderTarget(roofs)
        renderer.render(scene,overhead)
        streetsPending=true
      }
      if(streetsDue){
        renderer.autoClearColor=clearColour
        capture.colorWrite=true
        wide.position.set(ix,0,iz).addScaledVector(direction,high?6.532:2.079)
        wide.lookAt(ix,0,iz)
        wide.updateMatrixWorld()
        sunSpace.multiplyMatrices(wide.projectionMatrix,wide.matrixWorldInverse)
        renderer.setRenderTarget(streets)
        renderer.render(scene,wide)
        field.refresh(renderer,neighbourhood)
        streetsPending=false
      }
      for(const [mesh,material] of cutouts)mesh.material=material
    }
    renderer.setRenderTarget(before)
    for(const obj of hidden)obj.visible=true
    hidden.length=0
    cutouts.clear()
    scene.overrideMaterial=null
    capture.colorWrite=true
    renderer.autoClearColor=clearColour
    renderer.shadowMap.autoUpdate=prior
    return true
  }
  return {update,attach,uniforms:common,reflect:reflections.update}
}
