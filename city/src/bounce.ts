import {volume,exchangeLight} from './indoorLight'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { probes,reflectionShader } from './reflections'
import type { P } from './geometry'

// Cache the fixed sun and an approximate sky / reflected light field in a
// neighbourhood around the walker. Moving people still use the near shadow.
const span = 160
const cell = 24
const resolution = 352
const depth = (size:number) => new T.DepthTexture(size,size,T.UnsignedIntType)
const capture = new T.ShaderMaterial({
  vertexColors:true,
  side:T.DoubleSide,
  vertexShader:`
    varying vec3 tint;
    void main() {
      tint = color.rgb;
      vec4 p = vec4(position,1.);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,
  fragmentShader:`
    varying vec3 tint;
    void main() {
      gl_FragColor=vec4(tint,1.);
    }`
})

const probeShader = `
  uniform sampler2D roof, palette;
  uniform sampler2DShadow sunlight;
  uniform mat4 sunSpace;
  uniform vec2 neighbourhood;
  varying vec2 uv0;

  // Eight height levels packed in a 4 x 2 atlas. Spend more of the samples
  // near ground level, where awnings and shop displays interrupt the light.
  const float span = ${span}.;
  void main() {
    vec2 grid = uv0 * vec2(4.,2.);
    float layer = dot(floor(grid),vec2(1.,4.));
    float h = exp2(layer*.625)-1.;
    vec2 st = fract(grid);
    vec2 here = (st-.5) * vec2(span,-span) + neighbourhood;
    float opening=0.,reflected=0.;
    vec2 escape=vec2(0.);
    // The projected area above each local horizon gives the diffuse
    // skylight on a horizontal patch. Keep the first azimuthal moment so
    // a face turned towards a square sees more sky than a face in a corner.
    vec2 ray=vec2(.97785,.2093);
    for(int i=0;i<16;i++){
      float slope=0.,reach=0.;
      vec2 hit=st;
      float r=.39;
      for(int j=0;j<8;j++){
        vec2 q=st+ray*r*vec2(1.,-1.)/span;
        float top=70.-texture2D(roof,q).x*72.;
        float grade=(top-h-.123)/r;
        if(grade>slope){
          reach=r;
          slope=grade;
          hit=q;
        }
        r*=1.917;
      }
      float projected=1./(1.+slope*slope);
      vec3 albedo=texture2D(palette,hit).rgb;
      float luminance=dot(albedo,vec3(.29,.59,.12));
      vec2 wall=ray*(reach*.772-.167);
      float y=h+slope*reach*.47;
      vec3 sampleAt=vec3(here.x+wall.x,y,here.y+wall.y);
      vec3 lightUV=(sunSpace*vec4(sampleAt,1.)).xyz*.5+.5;
      float sun=texture(sunlight,vec3(lightUV.xy,lightUV.z-.0005));
      float cosine=max(0.,dot(-ray,vec2(.702,.281)));
      float power=(.27+sun*cosine*1.72)*(.25+.55*clamp(luminance,.08,.72));
      float bounced=(1.-projected)*power*smoothstep(.04,1.3,reach);
      reflected+=bounced;
      opening+=projected;
      escape+=ray*(projected+bounced);
      ray=mat2(.9238795,.3826834,-.3826834,.9238795)*ray;
    }
    gl_FragColor=vec4(opening/16.,reflected/16.,.5+escape*.086);
  }`

const lightHelpers=`
  uniform vec2 neighbourhood;
  uniform sampler2D probeAtlas;
  uniform sampler2DShadow sunlight;
  uniform mat4 sunSpace;
  uniform vec3 lightAnchor;
  uniform mat4 laneSpace;
  uniform sampler2DShadow laneSun;
  float penumbra(sampler2DShadow depth,vec3 q,float radius){
    vec2 a=radius*vec2(.92388,.38268);
    vec2 b=vec2(a.y,-a.x);
    return .25*(texture(depth,q+vec3(a,0.))+texture(depth,q-vec3(a,0.))+
                texture(depth,q+vec3(b,0.))+texture(depth,q-vec3(b,0.)));
  }
  float sunlightAt(vec3 p,vec3 n){
    vec3 q=(laneSpace*vec4(p+n*.013,1.)).xyz*.5+.5;
    q.z-=.000016;
    return penumbra(laneSun,q,.833/4096.);
  }
  vec4 probe(vec2 q,float layer){
    return texture2D(probeAtlas,(vec2(mod(layer,4.),floor(layer*.25))+q)*vec2(.25,.5));
  }
  vec3 skyAt(vec3 p,vec3 n) {
    vec3 at=p+n*.418;
    vec2 delta=(at.xz-neighbourhood)*vec2(1.,-1.)/${span}.;
    float coverage=(1.-smoothstep(.325,.467,max(abs(delta.x),abs(delta.y))))*(1.-smoothstep(15.,23.,at.y));
    if(coverage<=0.)return vec3(1.);
    float f=clamp(log2(1.+max(0.,at.y))*1.6,0.,6.999);
    vec2 q=delta+.5;
    vec4 irradiance=mix(probe(q,floor(f)),probe(q,floor(f)+1.),fract(f));
    float diffuse=clamp(irradiance.r+dot(irradiance.ba-.5,n.xz)*.86,0.,1.);
    float up=n.y*.5+.5;
    float bounce=irradiance.g*(1.576-.83*up);
    // Lime, clay and granite pass warm light back into shaded streets.
    vec3 incoming=mix(vec3(.091,.109,.147),vec3(.94,1.,1.092),diffuse);
    incoming*=.574+.426*up;
    incoming+=vec3(1.43,1.06,.71)*(bounce+.083*(1.-up));
    return mix(vec3(1.),min(incoming,vec3(1.46)),coverage);
  }
  float streetShadow(float local,vec3 p,vec3 normal){
    float d=distance(lightAnchor,p);
    float t=smoothstep(19.,24.,d);
    float buildings=t<1.?sunlightAt(p,normal):1.;
    if(t==0.)return min(local,buildings);
    vec3 s=(sunSpace*vec4(p+normal*.048,1.)).xyz*.5+.5;
    float farEdge=max(abs(s.x-.5),abs(s.y-.5));
    float vis=penumbra(sunlight,vec3(s.xy,s.z-.000073),.817/4096.);
    return min(local,mix(buildings,mix(vis,1.,smoothstep(.43,.5,farEdge)),t));
  }
`

const startLight=T.ShaderChunk.lights_fragment_begin.replace(
  /getShadow\( directionalShadowMap\[ i \][^;]+?vDirectionalShadowCoord\[ i \] \)/,
  'streetShadow($&,streetPoint,streetNormal)'
)

export function reflectedLight(renderer:T.WebGLRenderer, scene:T.Scene, sun:T.DirectionalLight, direction:T.Vector3){
  // Layer 1 casts fresh silhouettes every frame. All other casters are
  // fixed. Their cached depth maps refresh with the street and district.
  const lane=new T.OrthographicCamera(-27,27,27,-27,8,232)
  const laneSun=depth(4096)
  laneSun.compareFunction=T.LessEqualCompare
  laneSun.minFilter=laneSun.magFilter=T.LinearFilter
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
  const streets=new T.WebGLRenderTarget(4096,4096,{format:T.RedFormat,depthTexture:sunlight})
  const field=new T.WebGLRenderTarget(4*resolution,2*resolution,{depthBuffer:false})
  const neighbourhood=new T.Vector2(Infinity,Infinity)
  const sunSpace=new T.Matrix4()
  const common={
    neighbourhood:{value:neighbourhood},
    sunlight:{value:sunlight},
    sunSpace:{value:sunSpace},
  }
  const ambient=new FullScreenQuad(new T.ShaderMaterial({
    uniforms:{...common,roof:{value:roofs.depthTexture},palette:{value:roofs.texture}},
    vertexShader:`
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:probeShader,
    depthTest:false,depthWrite:false,
  }))
  const reflections=probes(renderer,scene)
  const uniforms={roomLight:{value:volume},...common,...reflections.uniforms,laneSpace:{value:laneSpace},laneSun:{value:laneSun},lightAnchor:{value:sun.target.position},probeAtlas:{value:field.texture}}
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
    const functions=indoor?exchangeLight:'' 
    material.customProgramCacheKey=()=>key+(actor?'-actor':'-skylight')+(indoor?'-interior':'')
    material.onBeforeCompile=(shader,context)=>{
      base.call(material,shader,context)
      Object.assign(shader.uniforms,uniforms)
      shader.fragmentShader=reflectionShader+lightHelpers+functions+shader.fragmentShader
        .replace('#include <fog_fragment>',`
          #ifdef USE_FOG
            float eyeDistance=length(vViewPosition);
            float airDistance=max(0.,eyeDistance-fogNear);
            float horizon=smoothstep(fogFar*.612,fogFar,eyeDistance);
            float fogAmount=1.-exp(-.00079*airDistance)*(1.-horizon);
            ${indoor?'fogAmount*=1.-.94*shelter(roomLocation(streetPoint));':''}
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogAmount);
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
          ${startLight}
        `)
        .replace('#include <lights_fragment_end>',`
          vec3 bounced=skyAt(streetPoint,streetNormal);
          ${indoor?`
          float inRoom=shelter(roomLocation(streetPoint));
          if(inRoom>0.)bounced=mix(bounced,fromRoom(streetPoint,streetNormal),inRoom);
          ${actor?'totalEmissiveRadiance*=mix(1.,.089,inRoom);':''}
          `:''}
          irradiance*=bounced;
          iblIrradiance*=bounced;
          #ifdef RE_IndirectSpecular
            radiance*=bounced;
            #ifdef STANDARD
              if(fadeEnv>=0.&&!photographing&&material.roughness<.84){
                vec3 r=reflect(normalize(streetPoint-cameraPosition),streetNormal);
                vec3 local=textureLod(streetEnv,r,1.+material.roughness*6.9).rgb;
                float mixAmount=1.-smoothstep(.59,.84,material.roughness);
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
  function update([x,z]:P){
    const ix=cell*Math.round(x/cell),iz=cell*Math.round(z/cell)
    const refresh=ix!==neighbourhood.x||iz!==neighbourhood.y
    const moved=!laneCentre.equals(sun.target.position)
    scene.traverseVisible(obj=>{
      if(obj instanceof T.Mesh){
        if(moved&&obj.userData.moored)moored.push(obj)
        if(Array.isArray(obj.material))obj.material.forEach(attach)
        else {
          attach(obj.material)
          if((refresh||moved)&&obj.material.userData.silhouette)cutouts.set(obj,obj.material)
        }
      }
      if((refresh||moved) && (obj.userData.moving || (obj instanceof T.Mesh&&!obj.castShadow)))hidden.push(obj)
    })
    if(!refresh&&!moved)return
    if(refresh){
    neighbourhood.set(ix,iz)
    overhead.position.set(ix,71,iz)
    overhead.lookAt(ix,0,iz)
    wide.position.set(ix,0,iz).addScaledVector(direction,2.079)
    wide.lookAt(ix,0,iz)
    wide.updateMatrixWorld()
    sunSpace.multiplyMatrices(wide.projectionMatrix,wide.matrixWorldInverse)
    }
    const before=renderer.getRenderTarget()
    const prior=renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate=false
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
    if(refresh){
    for(const [mesh,material] of cutouts)mesh.material=material.userData.silhouette
    renderer.setRenderTarget(roofs)
    renderer.render(scene,overhead)
    renderer.setRenderTarget(streets)
    renderer.render(scene,wide)
    for(const [mesh,material] of cutouts)mesh.material=material
    renderer.setRenderTarget(field)
    ambient.render(renderer)
    }
    renderer.setRenderTarget(before)
    for(const obj of hidden)obj.visible=true
    hidden.length=0
    cutouts.clear()
    scene.overrideMaterial=null
    renderer.shadowMap.autoUpdate=prior
  }
  return {update,uniforms:common,reflect:reflections.update}
}
