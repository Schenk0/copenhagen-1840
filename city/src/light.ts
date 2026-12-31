import type {P} from './geometry'
import {pathMasks} from './rosenborg/meadow'
import {yardMaps} from './nikolaj/earth'
import {pavingMaps} from './paving'
import {boardMaps} from './interiorMaterials'
import {openingNotices} from './shop'
import {finishSurfaces} from './surfaces'
import {handTools} from './handwork'
import {ledgerPage} from './leaf'
import {contact} from './buildings'
import {casement} from './detail'
import {atmosphere} from './airlight'
import {streetVisibility} from './visibility'
import {metering} from './indoorLight'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { capture, type reflectedLight } from './bounce'
import skyMap from '../assets/sky/june.webp'

import {daylight} from './sun'
import {daySky} from './daySky'

export const morningSky = new T.TextureLoader().loadAsync(skyMap)
export function sky(scene: T.Scene, renderer:T.WebGLRenderer,texture:T.Texture) {
  texture.wrapS=T.RepeatWrapping
  texture.needsUpdate=true
  const breeze={value:0}
  const skyUniforms={skyTime:breeze,daySky:{value:texture},azimuth:{value:Math.atan2(daylight.z,daylight.x)}}
  const sphere = new T.Mesh(
    new T.SphereGeometry(430, 36, 24),
    new T.ShaderMaterial({
      uniforms:skyUniforms,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 skyDirection;
        void main() {
          skyDirection=position;
          // The sky is at infinity for the eye and the reflected camera.
          gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position.z=gl_Position.w;
        }`,
      fragmentShader: daySky+`
        varying vec3 skyDirection;
        void main(){
          gl_FragColor=vec4(radiance(normalize(skyDirection),-1.),1.);
        }`,
    })
  )
  sphere.frustumCulled = false
  sphere.renderOrder = 20
  scene.add(sphere)
  if(renderer.extensions.has('EXT_color_buffer_float')){
    // Capture only the daylight dome. Below the horizon the panorama
    // contains modern buildings and is deliberately never sampled.
    const pmrem=new T.PMREMGenerator(renderer)
    scene.environment=pmrem.fromScene(scene,0,.1,500,{size:128}).texture
    scene.environmentIntensity=.138
    pmrem.dispose()
  }
  return {time:breeze,skyUniforms}
}

export type SkyUniforms=ReturnType<typeof sky>['skyUniforms']

const vertex = `
  varying vec2 coord;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`

// Resolve sunlight and screen-space contact shadows with subpixel samples.
// Keep logarithmic view depth in alpha so a newly exposed street surface
// can reject a passer-by's previous pixels.
const resolve = `
  uniform sampler2D frame, depthMap, previous;
  uniform sampler2DShadow sunlight;
  uniform mat4 sunSpace, worldFromView, reproject;
  uniform vec2 slope, planes, pixel;
  uniform float veiling;
  uniform float cycle, feedback;
  varying vec2 coord;

  float metres(float depth) {
    return planes.x*planes.y/(planes.y-depth*(planes.y-planes.x));
  }
  vec3 unproject(vec2 uv) {
    return vec3((2.*uv-1.)*slope,-1.)*metres(texture2D(depthMap,uv).x);
  }
  // Reconstruct from the nearer neighbour on each axis at silhouettes.
  vec3 normalAt(vec3 p){
    vec3 a=p-unproject(coord-vec2(pixel.x,0.));
    vec3 b=unproject(coord+vec2(pixel.x,0.))-p;
    vec3 c=p-unproject(coord-vec2(0.,pixel.y));
    vec3 d=unproject(coord+vec2(0.,pixel.y))-p;
    return normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  }
  float closeContact(vec3 p,float seed){
    // Concentrate samples around the face and folds in clothing.
    // Nearby moving figures have little history to smooth out noise.
    vec3 n=normalAt(p);
    float theta=.193*(seed-.5)+fract(cycle*.618034)*.69;
    vec2 dir=vec2(cos(theta),sin(theta));
    float shade=0.;
    float width=clamp(-p.z*.184,.157,.494);
    vec2 radius=min(.126,.5*width/-p.z)/slope;
    for(int i=0;i<24;i++){
      float t=(float(i)+.33+.421*seed)/24.;
      vec2 uv=coord+dir*(radius*t*t+pixel);
      vec3 delta=unproject((floor(uv/pixel)+.5)*pixel)-p;
      float d2=dot(delta,delta);
      float angle=dot(n,delta)*inversesqrt(d2+.000011);
      shade+=max(0.,angle-.067)*max(0.,1.-d2/(width*width));
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return max(.349,exp2(-shade*.241));
  }
  float contact(vec3 p,float seed){
    // At street level the shadow belongs to an individual step. From
    // above, use a larger footprint to catch roof valleys and the foot
    // of a warehouse by the water. Fade before distant depth loses precision.
    float eye=-p.z;
    float high=smoothstep(8.5,26.,worldFromView[3].y);
    if(eye>64. && (high==0. || eye>=1068.))return 1.;
    float ground=1.-smoothstep(37.,64.,eye);
    float aerial=high*(1.-ground)*(1.-smoothstep(390.,1068.,eye));
    float scale=1.+high*clamp((eye-37.)*.024,0.,9.);
    float bias=.061+high*min(.21,eye*.00023);
    vec3 n=normalAt(p);
    float theta=6.283185*seed;
    vec2 dir=vec2(cos(theta),sin(theta));
    float shade=0.;
    vec2 radius=min(.16,.88*scale/eye)/slope;
    // At distance the footprint covers only a handful of distinct pixels.
    int taps=eye>64.?7:13;
    for(int i=0;i<taps;i++){
      float t=(float(i)+.46+.47*fract(seed*6.023))/float(taps);
      vec2 uv=coord+dir*(radius*t*t+pixel);
      if(high>0.)uv=mix(uv,(floor(uv/pixel)+.5)*pixel,high);
      vec3 delta=unproject(uv)-p;
      float d2=dot(delta,delta);
      float angle=dot(n,delta)*inversesqrt(d2+.00008);
      shade+=max(0.,angle-bias)*max(0.,1.-d2*.317/(scale*scale));
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    float strength=(ground+aerial*.837)*13./float(taps);
    return max(.218,exp2(-shade*.517*strength));
  }
  // Recover the short contact shadow at the foot of a wall or wheel
  // where the depth bias of the sun map would cause a halo of daylight.
  float shortShadow(vec3 p,vec3 sun,float seed){
    if(-p.z>32.)return 1.;
    float blocked=0.;
    float bias=max(.003,-p.z*.00098);
    float reach=min(.41,-p.z*.056);
    for(int i=0;i<7;i++){
      float t=(float(i)+.29+.695*seed)/7.;
      vec3 q=p+sun*(reach*t*t+bias*1.56);
      vec2 at=.5-.5*q.xy/(q.z*slope);
      float outOfView=max(abs(at.x-.5),abs(at.y-.5));
      float delta=-q.z-metres(texture2D(depthMap,at).x);
      float hit=step(bias,delta)*(1.-smoothstep(.028,.149,delta));
      blocked=max(blocked,hit*(1.-t*t)*(1.-smoothstep(.43,.5,outOfView)));
    }
    return 1.-blocked*(1.-smoothstep(19.,32.,-p.z))*.517;
  }
  ${atmosphere}
  vec3 opponent(vec3 c){
    return vec3(dot(c,vec3(.25,.5,.25)),.5*(c.r-c.b),.5*c.g-.25*(c.r+c.b));
  }
  vec3 rgb(vec3 o){return vec3(o.x+o.y-o.z,o.x+o.z,o.x-o.y-o.z);}

  vec4 sampleHistory(vec2 at) {
    // Five bilinear samples approximate a Catmull-Rom reconstruction.
    vec2 grid=at/pixel-.5;
    vec2 f=fract(grid);
    vec2 mid=(floor(grid)+.5)*pixel;
    vec2 a=f*(-.5+f*(1.-.5*f));
    vec2 b=1.+f*f*(-2.5+1.5*f);
    vec2 c=f*(.5+f*(2.-1.5*f));
    vec2 d=f*f*(-.5+.5*f);
    vec2 m=b+c;
    vec2 q=mid+pixel*c/m;
    vec4 old=texture2D(previous,q)*m.x*m.y
      +texture2D(previous,vec2(mid.x-pixel.x,q.y))*a.x*m.y
      +texture2D(previous,vec2(mid.x+2.*pixel.x,q.y))*d.x*m.y
      +texture2D(previous,vec2(q.x,mid.y-pixel.y))*m.x*a.y
      +texture2D(previous,vec2(q.x,mid.y+2.*pixel.y))*m.x*d.y;
    return old/(1.-(a.x+d.x)*(a.y+d.y));
  }
  void main() {
    float depth=texture2D(depthMap,coord).x;
    vec3 p=vec3((2.*coord-1.)*slope,-1.)*metres(depth);
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))+cycle*.618034);
    vec3 sun=normalize(vec3(85.,81.,34.))*mat3(worldFromView);
    vec4 raw=texture2D(frame,coord);
    bool moving=raw.a<.42;
    float occlusion;
    if(moving&&-p.z<12.){
      float shade=closeContact(p,seed);
      occlusion=shade*mix(1.,shortShadow(p,sun,.373+.1*seed),.548);
    }else{
      occlusion=contact(p,seed)*shortShadow(p,sun,seed);
    }
    vec4 scattering=air(p,seed);
    vec3 haze=scattering.rgb*veiling;
    vec3 colour=raw.rgb;
    occlusion*=scattering.a;
    vec3 current=colour*occlusion+haze;
    vec4 projected=reproject*vec4(vec3(coord,depth)*2.-1.,1.);
    vec3 oldPos=projected.xyz/projected.w*.5+.5;
    vec4 old=sampleHistory(oldPos.xy);
    // The alpha tag survives reprojection. Accumulate fine cloth and hair
    // while standing still. At a silhouette only the limited coverage
    // below may survive a change from cloth to background or back.
    bool wasMoving=old.a<.009;
    bool inFrame=all(lessThan(abs(oldPos.xy-.5),vec2(.4999)))&&projected.w>0.;
    float history=inFrame&&moving==wasMoving?feedback:0.;
    float D=abs(old.a-log2(metres(clamp(oldPos.z,0.,1.))+1.)/10.);
    float movement=length((coord-oldPos.xy)/pixel);
    float viewDepth=log2(1.-p.z)/10.;
    // At rest a rope thinner than one pixel alternates with the sky
    // across the eight jitter samples. Both depths belong to the edge.
    // Ease in over 15–63 m and let a pan restore normal rejection.
    float edge=smoothstep(.004,.019,D);
    float still=(1.-smoothstep(.06,.61,movement))*smoothstep(.4,.6,min(old.a,viewDepth));
    if(moving){
      history*=mix(.846,.342,smoothstep(.38,3.8,movement));
    }else{
      history*=1.-edge*mix(.43,.92,smoothstep(.8,5.,movement))*(1.-still);
    }
    // Limit history to the colours present around this pixel. Add some
    // latitude for high-frequency contact shade, which changes every frame.
    vec3 lo=opponent(colour),hi=lo;
    float adjacent=0.;
    for(int i=0;i<4;i++){
      vec2 dir=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);
      vec4 neighbour=texture2D(frame,coord+dir*pixel);
      adjacent+=float(neighbour.a<.42);
      vec3 q=opponent(neighbour.rgb);
      lo=min(lo,q);
      hi=max(hi,q);
    }
    // A fixed tolerance on a face in shade can exceed the entire range
    // from skin to hair. Keep this allowance relative to the local light.
    vec3 margin=moving?vec3(.00082,.00032,.00032):vec3(.014,.004,.004);
    margin+=abs(opponent(current))*(moving?.056:.112);
    vec3 filtered=rgb(clamp(opponent(old.rgb-haze),lo*occlusion-margin,hi*occlusion+margin))+haze;
    if(moving){
      // Camera reprojection alone misses motion across the frame. Test
      // the original sample, before clamping can mask that difference.
      float change=opponent(abs(old.rgb-current)).x/(.007+opponent(current).x);
      history*=1.-.966*smoothstep(.078,.346,change);
    }else{
      filtered=mix(filtered,old.rgb,.9*edge*still);
      float change=abs(opponent(filtered-current).x)/(.1+opponent(current).x);
      history*=1.-.52*smoothstep(.05,.46,change)*smoothstep(1.,7.,movement);
    }
    // At a hat brim or a strand of hair, jitter alternates between
    // cloth and background. Keep a little clipped coverage while the
    // outline still touches this pixel. Drop it as the camera turns.
    if(inFrame&&(moving||wasMoving)&&adjacent>0.){
      float contrast=(hi.x-lo.x)/(.005+hi.x);
      float coverage=mix(.17,.648,smoothstep(.045,.5,contrast));
      history=max(history,feedback*coverage*(1.-smoothstep(.15,2.36,movement)));
    }
    gl_FragColor=vec4(mix(current,max(filtered,0.),history),moving?0.:viewDepth);
  }`

const glare=`
  uniform sampler2D resolved;
  uniform vec2 pixel;
  varying vec2 coord;
  void main(){
    vec3 total=vec3(0.);
    float meter=0.;
    for(int i=0;i<4;i++){
      vec2 delta=vec2((i==0||i==2)?-1.:1.,i<2?-1.:1.);
      vec3 c=texture2D(resolved,coord+delta*pixel).rgb;
      float y=dot(c,vec3(.2126,.7152,.0722));
      meter+=clamp(1.+log2(y+.012)/6.,0.,1.);
      float peak=max(max(c.r,c.g),c.b);
      total+=c*smoothstep(.5,1.48,peak);
    }
    gl_FragColor=vec4(total*.25,meter*.25);
  }`

// Read a small area of the log-luminance pyramid into a single texel.
// Keeping the meter on the GPU avoids a synchronous readback on every frame.
const adaptEye=`
  uniform sampler2D glow, priorMeter;
  uniform float seconds, exposure;
  void main(){
    float mean=0.;
    for(int y=0;y<5;y++){
      for(int x=0;x<7;x++){
        vec2 st=(vec2(float(x),float(y))+.5)/vec2(7.,5.);
        mean+=textureLod(glow,st*.833+.072,4.).a;
      }
    }
    float ev=(mean/35.-1.)*6.;
    float stops=clamp((-2.006-ev)*.521,-.197,1.64);
    stops*=1.-smoothstep(1.,1.64,exposure);
    vec2 sampleEV=texture2D(priorMeter,vec2(.5)).rg;
    float old=dot(sampleEV,vec2(2.5,2.5/255.))-.5;
    float k=seconds<0.?1.:1.-exp(-seconds*(stops<old?3.9:1.75));
    // Encode -0.5 to +2 stops. Keep the high byte clear of saturation in deep shade.
    float result=(mix(old,stops,k)+.5)*.4;
    gl_FragColor=vec4(floor(result*255.)/255.,fract(result*255.),0.,1.);
  }`

const film=`
  uniform sampler2D resolved, glow, eyeMeter;
  uniform float exposure, reconstruction;
  uniform vec2 pixel;
  varying vec2 coord;
  vec3 printCurve(vec3 c) {
    // Smooth toe and low-contrast roll-off for whites in direct sunlight.
    vec3 p=c*1.257;
    return (p*(2.044*p+.039))/(p*(2.019*p+.902)+.251);
  }
  void main(){
    vec4 centre=texture2D(resolved,coord);
    vec3 rgb=centre.rgb;
    float depth=exp2(centre.a*10.)-1.;
    // Subpixel brickwork and distant rigging already pass through the
    // temporal resolve. Preserve their edges on reduced scene grids.
    float blur=smoothstep(15.,63.,depth)*min(.39,.00021/pixel.x);
    vec2 a=pixel*mix(1.21,1.036,reconstruction);
    vec3 avg=.25*(texture2D(resolved,coord+vec2(a.x,0.)).rgb+texture2D(resolved,coord-vec2(a.x,0.)).rgb+
       texture2D(resolved,coord+vec2(0.,a.y)).rgb+texture2D(resolved,coord-vec2(0.,a.y)).rgb);
    float detail=mix(mix(.163,-.29,blur),mix(.414,.024,blur),reconstruction);
    if(centre.a<.009)detail*=.48;
    rgb+=clamp((rgb-avg)*detail,-rgb*.174,rgb*.243);
    vec3 bloom=.31*textureLod(glow,coord,.6).rgb+.39*textureLod(glow,coord,2.1).rgb+.30*textureLod(glow,coord,4.1).rgb;
    rgb+=bloom*.024;
    vec2 sampleEV=texture2D(eyeMeter,vec2(.5)).rg;
    float adjustment=dot(sampleEV,vec2(2.5,2.5/255.))-.5;
    float luminance=dot(rgb,vec3(.297,.579,.124));
    // Keep sky-lit recesses in a cool green-grey register. Let
    // the straw highlights approach paper white without clipping red.
    vec3 shade=vec3(.914,1.003,1.074);
    vec3 sun=vec3(1.088,1.031,.935);
    rgb*=mix(shade,sun,smoothstep(.029,.593,luminance));
    vec2 offset=coord-.5;
    rgb*=exposure*exp2(adjustment)*(1.-.344*dot(offset,offset));
    float grey=dot(rgb,vec3(.2126,.7152,.0722));
    vec3 signal=max(mix(vec3(grey),rgb,.952),0.);
    vec3 c=printCurve(signal);
    float neutral=printCurve(vec3(grey)).r;
    c=mix(c,signal*(neutral/max(grey,.0001)),.47*(1.-smoothstep(.31,1.36,grey)));
    c=clamp(c,0.,1.);
    c=c*.992+vec3(.0023,.0036,.0038);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)/255.;
  }`

const samples=[
  [0,-1/6],[-.25,1/6],[.25,-7/18],[-.375,-1/18],[.125,5/18],[-.125,-5/18],[.375,1/18],[-.4375,7/18]
]

export function streetView(
  renderer:T.WebGLRenderer, scene:T.Scene, camera:T.PerspectiveCamera,
  light:ReturnType<typeof reflectedLight>['uniforms'],
  develop:(source:T.Texture,dt:number)=>boolean
) {
  let delta=0
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const type=hdr ? T.HalfFloatType : T.UnsignedByteType
  const target=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1)})
  const history=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  let last=history(),next=history()
  const bloom=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
  const meter=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false})
  let meterIn=meter(),meterOut=meter()
  const size=new T.Vector2()
  const slope=new T.Vector2()
  const curr=new T.Matrix4(),prev=new T.Matrix4()
  const uniforms={
    ...light,
    frame:{value:target.texture},
    depthMap:{value:target.depthTexture},
    worldFromView:{value:camera.matrixWorld},
    reproject:{value:new T.Matrix4()},
    previous:{value:last.texture},
    resolved:{value:next.texture},
    glow:{value:bloom.texture},
    planes:{value:new T.Vector2(camera.near,camera.far)},
    slope:{value:slope},
    pixel:{value:new T.Vector2()},
    feedback:{value:0},
    veiling:{value:1},
    cycle:{value:0},
    exposure:{value:1},
    reconstruction:{value:0},
    seconds:{value:0},
    priorMeter:{value:meterIn.texture},
    eyeMeter:{value:meterOut.texture},
  }
  const quad=(fragmentShader:string)=>new FullScreenQuad(new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,vertexShader:vertex,fragmentShader
  }))
  const accumulate=quad(resolve), scatter=quad(glare), adjust=quad(adaptEye), finish=quad(film)
  const visibility=streetVisibility()
  // The sides of a booth and the layers of a coat can cover each other
  // several times. Reject hidden fragments before sampling their materials.
  // Leave one depth unit for rounding between the two position shaders.
  const solidDepth=new T.MeshDepthMaterial({
    side:T.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetUnits:1
  })
  const clothDepth=solidDepth.clone()
  clothDepth.onBeforeCompile=shader=>{
    // Textiles fade in the first 31 cm. Let the colour pass handle that
    // region alone so the depth buffer never fills a gap in the weave.
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      'if(gl_FragCoord.w>1./.35)discard;')
  }
  const whole={start:0,count:Infinity,materialIndex:0}
  const cover:T.Material['onBeforeRender']=function(this:T.Material,r,s,c,geometry,object,group){
    if(c!==camera||camera.position.y>9||group||r.getRenderTarget()!==target)return
    if(!this.userData.depthFirst&&!object.userData.depthFirst)return
    if(object instanceof T.InstancedMesh||geometry.morphAttributes.position)return
    const depth=object instanceof T.SkinnedMesh?clothDepth:solidDepth
    r.renderBufferDirect(c,s,geometry,depth,object,whole)
  }
  let frame=0
  const eye=new T.Vector3(Infinity,0,0)
  let adapt=1, elapsed=-1
  // Water can reflect a distant district even on the first frame after a
  // visit. Link its programs during construction, but reserve actual texture
  // uploads for the opening district and the shared cast.
  const seen=new WeakMap<T.Material,number>()
  // A shade can be primed with the first streets, well before the final
  // pass compiles shadow materials. Keep its depth variant across passes.
  const customShadows=new T.Group()
  const maps=new Set<T.Texture>(pavingMaps)
  const sphere=new T.Sphere()
  function compile(root:T.Object3D,focus:T.Vector3,attach:(material:T.Material)=>void,wait:boolean){
    const nearby=new T.Group()
    function prepareMesh(mesh:T.Object3D){
      if(!(mesh instanceof T.Mesh||mesh instanceof T.Points||mesh instanceof T.Sprite)||!mesh.layers.test(camera.layers))return
      const material=mesh.material
      if(Array.isArray(material))return
      if(material.userData.depthFirst||mesh.userData.depthFirst)material.onBeforeRender=cover
      const variant=mesh instanceof T.InstancedMesh?mesh.instanceColor?2:4:mesh instanceof T.SkinnedMesh?8:1
      const prior=seen.get(material)??0
      if(variant&prior)return
      let local=true
      if(mesh instanceof T.InstancedMesh){
        // Goods and boats can start with an empty instance buffer.
        // Prepare the tinted shaders now and leave distant maps for play.
        if(!mesh.count&&!material.userData.preload){
          if(!mesh.instanceColor)return
          local=false
        }
      }else if(mesh.parent!==handTools&&!material.userData.preload&&!material.userData.actor){
        const geom=mesh.geometry
        if(!geom.boundingSphere)geom.computeBoundingSphere()
        sphere.copy(geom.boundingSphere!).applyMatrix4(mesh.matrixWorld)
        local=sphere.distanceToPoint(focus)<=222
      }
      seen.set(material,prior|variant)
      attach(material)
      nearby.children.push(mesh)
      if(mesh instanceof T.Mesh&&mesh.customDepthMaterial){
        if(mesh instanceof T.InstancedMesh){
          const probe=new T.InstancedMesh(mesh.geometry,mesh.customDepthMaterial,1)
          if(mesh.instanceColor)probe.setColorAt(0,new T.Color())
          customShadows.add(probe)
        }else customShadows.add(new T.Mesh(mesh.geometry,mesh.customDepthMaterial))
      }
      if(!local)return
      if(material instanceof T.MeshStandardMaterial||material instanceof T.MeshBasicMaterial){
        if(material.map)maps.add(material.map)
        if(material instanceof T.MeshStandardMaterial){
          if(material.normalMap)maps.add(material.normalMap)
          if(material.roughnessMap)maps.add(material.roughnessMap)
        }
      }
    }
    root.traverse(prepareMesh)
    if(wait){
      handTools.traverse(prepareMesh)
      // A flock can be standing still in an invisible yard. Both plain
      // and individually tinted instances need a program on approach.
      root.traverse(node=>{
        if(node instanceof T.InstancedMesh&&!node.frustumCulled)prepareMesh(node)
      })
    }
    const before=renderer.getRenderTarget()
    renderer.setRenderTarget(target)
    let ready:Promise<T.Object3D>|undefined
    if(wait){
      // Three compiles the colour pass only. The first moving sun map
      // brings untextured laundry fittings and skinned pigeons into view.
      // Shadow passes inherit the lights, but render without scene fog.
      const shadows=new T.Scene()
      const plane=new T.PlaneGeometry()
      // On the bridge there are no house fronts at walking distance.
      // Prepare their first appearance in the water and through the gate.
      const wall=new T.PlaneGeometry()
      wall.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(12),3))
      for(const finish of [contact,casement])prepareMesh(new T.Mesh(wall,finish))
      shadows.add(customShadows)
      const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
      // Tools in the guardhouse and instanced skiffs at Højbro both
      // bring a texture into the moving shadow map for the first time.
      const painted=new T.MeshDepthMaterial({side:T.DoubleSide,map:new T.Texture()})
      const back=new T.MeshDepthMaterial({side:T.BackSide})
      shadows.add(new T.Mesh(plane,depth),new T.Mesh(plane,back),new T.SkinnedMesh(plane,depth),
        new T.Mesh(plane,painted),new T.InstancedMesh(plane,painted,1))
      for(const child of scene.children)if(child instanceof T.Light)shadows.children.push(child)
      renderer.compile(shadows,camera)
      customShadows.clear().removeFromParent()
      nearby.children.push(new T.Mesh(plane,solidDepth),new T.SkinnedMesh(plane,clothDepth))
      // The first district beyond the market casts untinted instances
      // into the sun map. The stalls at the start use per-instance colour.
      nearby.children.push(new T.InstancedMesh(plane,capture,1))
      ready=renderer.compileAsync(nearby,camera,scene)
    }
    else renderer.compile(nearby,camera,scene)
    renderer.setRenderTarget(before)
    renderer.getContext().flush()
    return ready
  }
  return {
    visibility,
    prime(root:T.Object3D,focus:T.Vector3,attach:(material:T.Material)=>void){
      root.updateMatrixWorld()
      compile(root,focus,attach,false)
    },
    async prepare(attach:(material:T.Material)=>void){
      const programs=compile(scene,camera.position,attach,true)
      // Draw the two handwritten faces now, while shaders link. The
      // clerk enters the crowd on the first turn around the monument.
      maps.add(ledgerPage().material.map!)
      // A turn or reflection can expose a distant garden or rampart.
      // Transfer the large path masks while the shader programs link.
      for(const map of pathMasks)renderer.initTexture(map)
      await programs
      // compileAsync only waits for linking. The first draw would still
      // block on attribute and uniform lookups halfway across the market.
      for(const program of renderer.info.programs??[])program.getUniforms()
      await finishSurfaces()
      for(const map of openingNotices)maps.add(map)
      for(const map of boardMaps)maps.add(map)
      for(const map of yardMaps)maps.add(map)
      for(const map of maps)if(map.image&&!map.isRenderTargetTexture)renderer.initTexture(map)
      maps.clear()
    },
    resize(ratio=1){
      // Resolve subpixel samples on the scene grid and draw the final
      // detail pass at display resolution, leaving the HUD untouched.
      renderer.getDrawingBufferSize(size).multiplyScalar(ratio).floor().max(new T.Vector2(1,1))
      uniforms.reconstruction.value=Math.min(1,(1-ratio)*2.94)
      for(const buffer of [target,last,next])buffer.setSize(size.x,size.y)
      bloom.setSize(Math.max(1,Math.floor(size.x/4)),Math.max(1,Math.floor(size.y/4)))
      uniforms.pixel.value.set(1/size.x,1/size.y)
      frame=0
    },
    // A cut changes which surfaces are visible even when the feet stay
    // put. The previous player silhouette must not bleed into eye level.
    cut(){
      frame=0
      eye.set(Infinity,0,Infinity)
    },
    adapt(dt:number,focus:P,attention:number){
      delta=dt
      const target=metering(camera,focus,attention)
      if(camera.position.distanceToSquared(eye)>25){
        adapt=target
        elapsed=-1
      }else if(elapsed>=0)elapsed+=dt
      const speed=target<adapt?5.12:2.616
      adapt+=(target-adapt)*(1-Math.exp(-dt*speed))
      uniforms.exposure.value=adapt
      eye.copy(camera.position)
    },
    render(){
      const jitter=samples[frame%samples.length]
      uniforms.planes.value.y=camera.far
      // Keep the distance haze, but cut the broad forward glow when
      // looking through the hooded objective at the shaded tower.
      uniforms.veiling.value=camera.zoom>3?.156:1
      const proj=camera.projectionMatrix
      slope.set(1/proj.elements[0],1/proj.elements[5])
      proj.elements[8]=jitter[0]*2/size.x
      proj.elements[9]=jitter[1]*2/size.y
      renderer.setRenderTarget(target)
      visibility.mask(scene,camera)
      renderer.render(scene,camera)
      visibility.restore()
      // Resolve to a fixed pixel grid. Including the subpixel jitter in
      // the motion transform would resample and soften stationary scenery.
      proj.elements[8]=proj.elements[9]=0
      curr.multiplyMatrices(proj,camera.matrixWorldInverse)
      uniforms.feedback.value=Math.min(.867,frame/(frame+1))
      uniforms.cycle.value=frame%32
      uniforms.reproject.value.copy(curr).invert().premultiply(frame?prev:curr)
      prev.copy(curr)
      uniforms.previous.value=last.texture
      uniforms.resolved.value=next.texture
      renderer.setRenderTarget(next)
      accumulate.render(renderer)
      renderer.setRenderTarget(bloom)
      scatter.render(renderer)
      uniforms.priorMeter.value=meterIn.texture
      uniforms.eyeMeter.value=meterOut.texture
      uniforms.seconds.value=frame?elapsed:-1
      elapsed=0
      renderer.setRenderTarget(meterOut)
      adjust.render(renderer)
      const meter=meterIn
      meterIn=meterOut
      meterOut=meter
      renderer.setRenderTarget(null)
      if(!develop(next.texture,delta))finish.render(renderer)
      delta=0
      const temp=last
      last=next
      next=temp
      frame++
    }
  }
}
