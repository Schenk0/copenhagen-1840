import type {streetVisibility} from './visibility'
import {waterTime} from './materials'
import {wakeShader,wakeUniforms} from './nyhavn/wake'
import * as T from 'three'
import {type P,dist} from './geometry'
import {bankShader,banks,tides} from './coast'
import {nearest} from './world'
import {waterline} from './landing'
import {flat,grid} from './paving'
import {windRipples,windShader} from './waves'

const shade=`
  uniform sampler2D reflected;
  uniform mat4 mirrorSpace;
  uniform vec4 depthW;
  uniform sampler2D reflectedDepth;
  uniform vec3 mirrorOffset;
  uniform float planar;
  varying vec2 river;
  varying float surge;
  vec3 seaMirror(vec3 p,vec3 view,vec3 ray,float distanceToEye,float rough){
    vec3 fall=vec3(.236,.326,.399);
    if(planar<=0.)return fall;
    // The undisturbed plane is an exact projective correspondence. Trace
    // the bent ray a few metres past the surface to displace its reflection.
    vec3 plainPoint=vec3(p.x,${waterline},p.z)+mirrorOffset;
    vec4 a=mirrorSpace*vec4(plainPoint,1.);
    vec4 b=mirrorSpace*vec4(plainPoint+ray*clamp(1.7+.51*distanceToEye,2.,14.),1.);
    vec2 ndc=mix(a.xy/a.w,b.xy/b.w,.91);
    vec2 uv=ndc*.5+.5;
    // The tilted clipping plane means x and y matter when reconstructing
    // reciprocal camera depth. Clamp foreground hits to the water surface.
    float z=texture2D(reflectedDepth,uv).r*2.-1.;
    float iw=clamp(dot(depthW,vec4(ndc,z,1.)),0.,1./max(1.,a.w));
    vec4 delta=mirrorSpace*vec4(mirrorOffset,0.);
    uv+=.5*iw*(ndc*delta.w-delta.xy);
    float edge=max(abs(uv.x-.5),abs(uv.y-.5));
    float keep=(1.-smoothstep(.436,.494,edge))*step(0.,a.w)*planar;
    vec3 colour=textureLod(reflected,clamp(uv,vec2(.015),vec2(.985)),rough).rgb;
    return mix(fall,min(vec3(5.1),colour),keep);
  }`

const light=`
  vec3 p=vec3(river.x,${waterline}+surge,river.y);
  vec3 view=normalize(cameraPosition-p);
  float range=length(cameraPosition-p);
  float edge=smoothstep(-.04,1.64,depth);
  float waveFade=1.-smoothstep(40.,146.,range);
  vec4 a=texture2D(waveField,river/9.63);
  vec4 b=texture2D(waveField,mat2(.042,.057,-.057,.042)*river+vec2(.6));
  vec4 c=texture2D(waveField,mat2(.228,-.159,.159,.228)*river+.017*seconds);
  vec4 d=texture2D(waveField,river*.687-.044*seconds);
  vec2 inclined=(a.xy-.5)*.259+mat2(.61,-.812,.812,.61)*(b.xy-.5)*.242;
  inclined+=(c.xy-.5)*.13+(d.xy-.5)*.076;
  inclined+=trailingRipples(river);
  vec3 ripple=normalize(vec3(-inclined.x,1.,-inclined.y)*vec3(.48+.52*waveFade,1.,.52+.48*waveFade));
  vec3 ray=reflect(-view,ripple);
  float shine=pow(1.-clamp(dot(view,ripple),0.,1.),4.73);
  float fresnel=.037+.936*shine;
  float skyLight=clamp(dot(reflectedLight.indirectDiffuse,vec3(.93)),.12,1.);
  float brightness=clamp(dot(reflectedLight.directDiffuse,vec3(.28)),0.,1.);
  float steepness=clamp(.65*a.a+.33*c.a+.21*b.a,0.,1.);
  vec3 deep=mix(vec3(.006,.026,.026),vec3(.024,.068,.062),brightness);
  deep*=.65+.35*skyLight;
  deep=mix(deep,vec3(.031,.041,.018),.28*(1.-edge));
  vec3 water=deep*(.79+.41*steepness);
  float flash=max(0.,dot(ray,normalize(vec3(85.,81.,34.))));
  vec3 spec=vec3(1.,.93,.79)*brightness*(4.71*pow(flash,917.)+.154*pow(flash,142.));
  vec3 mirrored=seaMirror(p,view,ray,range,.15+.68*steepness+.96*(1.-waveFade));
  vec3 outgoingLight=mix(water,mirrored,fresnel)+spec;
  float bubbles=smoothstep(.651,.784,c.w*.36+d.a*.38+a.z*.26);
  outgoingLight+=bubbles*vec3(.107,.123,.114)*(1.-edge);
  outgoingLight*=.73+.27*smoothstep(.02,.91,depth);
`

function waterSurface(mirror:T.WebGLRenderTarget){
  const wind=windRipples()
  const uniforms={
    depthW:{value:new T.Vector4()},reflectedDepth:{value:mirror.depthTexture},
    ...wakeUniforms,tides,waveField:wind.waveField,seconds:waterTime,
    mirrorOffset:{value:new T.Vector3()},
    mirrorSpace:{value:new T.Matrix4()},reflected:{value:mirror.texture},planar:{value:0}
  }
  const surface=new T.MeshLambertMaterial({userData:{actor:true}})
  surface.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader=windShader+`
      varying vec2 river;
      varying float surge;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      river=(modelMatrix*vec4(position,1.)).xz;
      surge=swell(river).z*(1.-smoothstep(7.,39.,length(position.xz)));
      transformed.y+=surge;`)
    shader.fragmentShader=bankShader+windShader+wakeShader+shade+'\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float depth=canalDepth(river);
        if(depth<-.28)discard;
      `)
      .replace(/vec3 outgoingLight = [^;]*;/,light)
  }
  const waves=grid(8,28,5)
  const mesh=new T.Mesh(waves,surface)
  mesh.name='Slotsholmskanalen'
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  mesh.userData.moving=true
  mesh.renderOrder=8
  return {mesh,wind,uniforms,waves}
}

/** A mirrored camera shared by all canals. Its oblique near plane removes
 * underwater faces before they can obscure the reflected buildings. */
export function canals(renderer:T.WebGLRenderer,scene:T.Scene,eye:T.PerspectiveCamera,visibility:ReturnType<typeof streetVisibility>){
  const mirror=new T.WebGLRenderTarget(1,1,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
  })
  mirror.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  const {mesh,wind,uniforms,waves}=waterSurface(mirror)
  scene.add(mesh)
  const camera=new T.PerspectiveCamera(),clip=new T.Plane(),q=new T.Vector4(),c=new T.Vector4()
  const look=new T.Vector3(),above=new T.Vector3(0,1,0)
  const past=new T.Vector3(Infinity,0,Infinity),heading=new T.Vector3()
  let waveReady=false,stamp=-1,last:P=[Infinity,Infinity],range=0
  // Three draws the water after the opaque streets. Count only pixels
  // surviving both the canal mask and depth test in the player's view.
  // Read a completed query on a later frame, never wait on the driver.
  const gl=renderer.domElement.getContext('webgl2')!
  const test=gl.createQuery()
  let measuring=false,pending=false,visible=true,sampled=-1,submitted=-1
  mesh.onBeforeRender=(_renderer,_scene,view)=>{
    if(!test||view!==eye||pending||uniforms.planar.value<=0)return
    gl.beginQuery(gl.ANY_SAMPLES_PASSED,test)
    submitted=uniforms.seconds.value
    measuring=true
  }
  mesh.onAfterRender=()=>{
    if(!measuring)return
    gl.endQuery(gl.ANY_SAMPLES_PASSED)
    measuring=false
    pending=true
  }
  function hidden(time:number){
    if(test&&pending&&gl.getQueryParameter(test,gl.QUERY_RESULT_AVAILABLE)){
      visible=gl.getQueryParameter(test,gl.QUERY_RESULT)
      sampled=submitted
      pending=false
    }
    return !visible&&time>=sampled&&time-sampled<.152
  }
  function reflect(){
    camera.position.copy(eye.position)
    camera.position.y=2*waterline-eye.position.y
    camera.up.set(0,1,0).applyQuaternion(eye.quaternion)
    camera.up.y*=-1
    eye.getWorldDirection(look)
    look.y*=-1
    camera.lookAt(look.add(camera.position))
    camera.zoom=eye.zoom
    camera.aspect=eye.aspect
    camera.fov=Math.min(122,eye.fov*1.178)
    camera.far=eye.far
    camera.updateProjectionMatrix()
    // The oblique water clip below tilts the far plane too, admitting
    // whole districts beyond the camera's range on the first glimpse of
    // a canal. Mask with the mirror's original frustum before tilting it.
    visibility.mask(scene,camera,eye.position)
    camera.updateMatrixWorld()
    const projection=camera.projectionMatrix,P=projection.elements
    clip.set(above,-waterline+.034).applyMatrix4(camera.matrixWorldInverse)
    c.set(clip.normal.x,clip.normal.y,clip.normal.z,clip.constant)
    q.set((Math.sign(c.x)+P[8])/P[0],(Math.sign(c.y)+P[9])/P[5],-1,(1+P[10])/P[14])
    c.multiplyScalar(2/c.dot(q))
    P[2]=c.x;P[6]=c.y;P[10]=c.z+1;P[14]=c.w
    camera.projectionMatrixInverse.copy(projection).invert()
    const inv=camera.projectionMatrixInverse.elements
    uniforms.depthW.value.set(inv[3],inv[7],inv[11],inv[15])
    uniforms.mirrorSpace.value.multiplyMatrices(projection,camera.matrixWorldInverse)
    mesh.visible=false
    const auto=renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate=false
    renderer.setRenderTarget(mirror)
    renderer.render(scene,camera)
    visibility.restore()
    renderer.shadowMap.autoUpdate=auto
    mesh.visible=true
  }
  const size=new T.Vector2()
  function update(p:P,time:number,overhead:boolean,busy=false){
    mesh.position.set(Math.round(p[0]),waterline,Math.round(p[1]))
    mesh.updateMatrixWorld()
    uniforms.seconds.value=time
    if(dist(p,last)>2.1){
      range=98
      for(const {a,b} of banks)range=Math.min(range,dist(p,nearest(p,a,b)))
      last=p
    }
    const above=overhead||eye.position.y>15
    mesh.geometry=range>44||above?flat:waves
    const before=renderer.getRenderTarget()
    if(range<94||!waveReady){wind.update(renderer,time);waveReady=true}
    uniforms.planar.value=above?0:1-T.MathUtils.smoothstep(range,58,87)
    if(uniforms.planar.value>0){
      eye.getWorldDirection(look)
      // Reproject the last capture while a wall hides the canal. Limit
      // the distance and angle so a newly revealed edge still has a
      // reflection before its first visibility result comes back.
      const obscured=hidden(time)
      // When light or windows took a capture, prefer a different frame
      // for the water. A cut, sharp turn or zoom still updates at once.
      const stride=obscured ? .82 : Math.max(busy ? .485 : .31,.009*range)/Math.max(1,eye.zoom)
      const turn=obscured ? .987 : busy ? .994 : .997
      const interval=obscured ? .32 : busy ? .128 : .081
      const changed=camera.zoom!==eye.zoom||camera.aspect!==eye.aspect||
        past.distanceToSquared(eye.position)>stride*stride||heading.dot(look)<turn
      if(changed||time-stamp>interval||stamp<0||time<stamp){
        renderer.getDrawingBufferSize(size)
        const s=Math.min(.59,896/size.x,751/size.y)
        mirror.setSize(Math.ceil(size.x*s),Math.ceil(size.y*s))
        past.copy(eye.position)
        heading.copy(look)
        stamp=time
        reflect()
      }
      // Carry distant reflections along the view ray between captures.
      // In the reflected camera, vertical motion has the opposite sign.
      const offset=uniforms.mirrorOffset.value.subVectors(past,eye.position)
      offset.y*=-1
    }
    renderer.setRenderTarget(before)
  }
  return update
}
