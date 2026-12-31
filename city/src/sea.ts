import type {streetVisibility} from './visibility'
import {daySky} from './daySky'
import type {SkyUniforms} from './light'
import {waterTime} from './materials'
import {wakeShader,wakeUniforms} from './nyhavn/wake'
import * as T from 'three'
import {type P,dist} from './geometry'
import {bankShader,banks,tides} from './coast'
import {nearest} from './world'
import {waterline} from './landing'
import {flat,grid} from './paving'
import {windRipples,windShader} from './waves'

const shade=daySky+`
  uniform sampler2D reflected;
  uniform mat4 mirrorSpace;
  uniform vec4 depthW;
  uniform sampler2D reflectedDepth;
  uniform vec3 mirrorOffset;
  uniform float planar;
  varying vec2 river;
  varying float surge;
  // The oblique clip plane makes reciprocal camera depth a function
  // of x and y as well as z. Recover metres behind the water.
  float travel(vec2 ndc,float surface){
    float z=texture2D(reflectedDepth,.5+.5*ndc).r*2.-1.;
    return max(0.,1./max(.001,dot(depthW,vec4(ndc,z,1.)))-surface);
  }
  vec3 seaMirror(vec3 p,vec3 view,float chop,vec3 ray,float distanceToEye,float rough,out float cover){
    cover=0.;
    if(planar<=0.)return radiance(ray,3.8+rough);
    vec4 anchor=mirrorSpace*vec4(p.x,${waterline},p.z,1.);
    vec4 delta=mirrorSpace*vec4(mirrorOffset,0.);
    vec4 still=anchor+delta;
    vec4 reflectedRay=mirrorSpace*vec4(ray,0.);
    vec2 plane=anchor.xy/max(.01,anchor.w);

    // Let a nearby hull pin its own reflection at the waterline.
    // The undisturbed ray sees the hull before it sees the sky.
    float gap=travel(plane,anchor.w);
    float edge=max(abs(plane.x),abs(plane.y));
    float keep=(1.-smoothstep(.88,.985,edge))*step(0.,anchor.w)*planar;
    cover=keep*(1.-smoothstep(-.046,.62,gap+.081*(chop-.5)))*smoothstep(.064,.375,view.y);
    float reach=min(2.1+.71*distanceToEye,19.);
    float span=mix(.31*reach+gap,reach,smoothstep(.03,reach,gap));
    vec4 hit=still+reflectedRay*min(span,reach);
    vec2 ndc=hit.xy/max(.01,hit.w);
    float iw=1./max(.01,still.w+travel(ndc,still.w));
    ndc+=iw*(ndc*delta.w-delta.xy);
    vec2 uv=.5+.5*mix(ndc,plane,.61*cover);
    vec3 colour=textureLod(reflected,clamp(uv,vec2(.015),vec2(.985)),rough).rgb;
    colour=min(vec3(5.1),colour);
    if(keep>=.999)return colour;
    return mix(radiance(ray,3.8+rough),colour,keep);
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
  // Longer parallel ripples carry the skyline. A crosswind breaks the
  // narrow band where the sun glances directly into the eye.
  vec2 inclined=(a.xy-.5)*.216+mat2(.59,-.807,.807,.59)*(b.xy-.5)*.202;
  float breeze=smoothstep(.367,.705,.68*b.a+.32*a.a);
  inclined+=(c.xy-.5)*(.038+.068*breeze)+(d.xy-.5)*(.015+.045*breeze);
  inclined*=vec2(1.038,.763);
  // Longer, travelling wave trains break up the reflection beyond
  // the breakwaters. The inner canals keep the shorter harbour ripple.
  float sound=openWater(river);
  vec2 spot=mat2(.018,-.015,.009,.023)*river+vec2(.0012,.0038)*seconds;
  // Hold a little directional contrast across the narrow, receding
  // band of water where the automatic footprint averages many crests.
  float crestLevel=clamp(log2(.019*range/max(.25,view.y)),.46,3.8);
  vec4 swellField=textureLod(waveField,spot,crestLevel);
  vec4 lines=textureLod(waveField,mat2(.011,.0056,-.003,.009)*river-.002*seconds,crestLevel*.73);
  float fetch=.052+.948*sound;
  inclined+=(swellField.xy-.5)*vec2(.62,.44)*fetch+(lines.xy-.5)*.208*fetch;
  // Patches of ruffled water travel through the calm. The waves are
  // smaller close to the bank, but boats can still leave a full wake.
  float patchWind=.5+.38*sin(dot(river,vec2(.104,.245))+seconds*.184)
    +.17*sin(dot(river,vec2(.317,.229))+seconds*.296);
  float wind=smoothstep(.193,.837,patchWind+.44*(swellField.z-.5)+.154*(lines.x-.5));
  float gust=wind+.21*breeze;
  vec2 swellSlope=(swellField.xy-.5)*vec2(.141,.116)+(lines.xy-.5)*vec2(.082,-.034);
  vec2 windUV=mat2(.055,-.099,.075,.05)*river-vec2(.017,.011)*seconds;
  vec2 crosswind=textureLod(waveField,windUV,clamp(crestLevel+.368,1.4,4.)).xy-.5;
  inclined+=mix(.738,.376,sound)*(
    inclined*(-.253+.738*gust)+swellSlope*(.216+gust*.686)
    +(c.xy-.5)*vec2(.258,.141)*gust
    +crosswind*vec2(.216,.178)*(.278+.678*wind));
  inclined*=.64+.36*smoothstep(-.21,2.46,depth);
  inclined+=trailingRipples(river);
  vec3 ripple=normalize(vec3(-inclined.x,1.,-inclined.y)*vec3(.61+.39*waveFade,1.,.66+.34*waveFade));
  vec3 ray=reflect(-view,ripple);
  float fresnel=.022+.954*pow(1.-clamp(dot(view,ripple),0.,1.),5.);
  float skyLight=clamp(dot(reflectedLight.indirectDiffuse,vec3(.93)),.12,1.);
  float brightness=clamp(dot(reflectedLight.directDiffuse,vec3(.28)),0.,1.);
  float steepness=clamp(.65*a.a+.33*c.a+.21*b.a,0.,1.);
  vec3 deep=mix(vec3(.005,.017,.017),vec3(.018,.049,.043),brightness);
  deep*=.49+.51*skyLight;
  deep=mix(deep,vec3(.022,.032,.011),.26*(1.-edge));
  vec3 water=deep*(.79+.41*steepness);
  water=mix(water,vec3(.012,.042,.044)*(.24+.67*brightness)*(.78+.46*swellField.z),sound);
  float shallows=1.-smoothstep(.05,3.98,depth+1.6*(swellField.z-.5));
  vec3 jade=mix(vec3(.013,.052,.042),vec3(.014,.04,.055),sound);
  vec3 bed=mix(jade,vec3(.046,.052,.025),shallows*(.57+.32*c.z));
  water=mix(water,bed*(.78+.44*lines.z)*skyLight*(.34+.66*brightness),.48);
  // A glint occurs where a facet faces halfway between sun and eye.
  // Tiny capillary ripples break the sun path without bending the skyline.
  vec3 beam=normalize(vec3(85.,81.,34.));
  vec3 halfway=beam+view;
  vec2 slope=halfway.xz/max(.01,halfway.y)-ripple.xz/ripple.y;
  slope+=((c.xy-.5)*vec2(.293,.121)+(d.xy-.5)*vec2(.123,.085))*(.55+.65*gust+.21*sound);
  slope*=vec2(.771,1.31);
  float delta2=dot(slope,slope);
  float glint=4.4*exp2(-1540.*delta2)*(.97-.18*gust);
  float tail=1./(1.+250.*delta2);
  float flash=pow(max(0.,dot(ray,beam)),3276.);
  vec3 spec=vec3(1.,.844,.605)*brightness*(glint+.216*tail*tail+1.23*flash);
  float cover;
  vec3 mirrored=seaMirror(p,view,d.z,ray,range,.017+.53*steepness+1.1*(1.-waveFade),cover);
  // Catch the hills of the waves, where the sea reflects more sky.
  float chop=clamp(.42*swellField.w+.58*lines.z,0.,1.);
  mirrored*=mix(vec3(1.),vec3(.804,.899,.964)*(.417+.644*chop),sound);
  spec+=vec3(.294,.249,.163)*sound*brightness*smoothstep(.555,.818,swellField.z)
       *pow(max(0.,dot(ray.xz,vec2(.928,.371))),8.);
  water*=1.-.56*cover;
  spec*=1.-.78*cover;
  // Little flashes from an unsettled edge under the hull.
  float lap=smoothstep(.43,.88,cover)*smoothstep(.552,.686,d.w*.63+c.w*.37);
  water+=vec3(.049,.052,.045)*lap;
  vec3 outgoingLight=mix(water,mirrored,fresnel)+spec;
  float bubbles=smoothstep(.651,.784,c.w*.36+d.a*.38+a.z*.26);
  outgoingLight+=bubbles*vec3(.107,.123,.114)*(1.-edge);
  outgoingLight*=.64+.36*smoothstep(.02,1.17,depth);
  outgoingLight*=1.-.12*cover;
`

function waterSurface(mirror:T.WebGLRenderTarget,skyUniforms:SkyUniforms){
  const wind=windRipples()
  const uniforms={
    ...skyUniforms,depthW:{value:new T.Vector4()},reflectedDepth:{value:mirror.depthTexture},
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
      surge=swell(river).z*(1.+3.18*openWater(river))*(1.-smoothstep(7.,39.,length(position.xz)));
      transformed.y+=surge;`)
    shader.fragmentShader=bankShader+windShader+wakeShader+shade+'\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float depth=canalDepth(river);
        if(depth<-.28)discard;
      `)
      .replace(/vec3 outgoingLight = [^;]*;/,light)
      // Beyond the last fine ripples let a pixel retain samples of both
      // the rigging and the water behind it. Keep the moving tag up close.
      .replace('#include <opaque_fragment>',`
        #include <opaque_fragment>
        if(waveFade<=0.)gl_FragColor.a=1.;`)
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
export function canals(renderer:T.WebGLRenderer,scene:T.Scene,eye:T.PerspectiveCamera,visibility:ReturnType<typeof streetVisibility>,skyUniforms:SkyUniforms){
  const mirror=new T.WebGLRenderTarget(1,1,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
  })
  mirror.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  const {mesh,wind,uniforms,waves}=waterSurface(mirror,skyUniforms)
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
    // A spectator at the mast crane sees the hulls and yards reflected
    // below. Fade to the real sky above the city and away from shore.
    uniforms.planar.value=overhead?0:(1-T.MathUtils.smoothstep(eye.position.y,34,58))*
      (1-T.MathUtils.smoothstep(range,58,87))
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
      // From the crane the small boats cover fewer pixels. Keep fresh
      // wave motion at display rate and sample the distant view less often.
      const interval=obscured ? .32 : above ? .162 : busy ? .128 : .081
      const changed=camera.zoom!==eye.zoom||camera.aspect!==eye.aspect||
        past.distanceToSquared(eye.position)>stride*stride||heading.dot(look)<turn
      if(changed||time-stamp>interval||stamp<0||time<stamp){
        renderer.getDrawingBufferSize(size)
        const s=Math.min(above?.42:.59,896/size.x,751/size.y)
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
