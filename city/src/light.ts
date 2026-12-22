import {streetVisibility} from './visibility'
import {metering} from './indoorLight'
import * as T from 'three'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import type { reflectedLight } from './bounce'
import data from '../assets/sky/kloofendal.hdr'

// Approximate local solar time, 08:45 on 10 June at 55.68° N. +Z is south.
export const daylight = new T.Vector3(85, 81, 34)

export function sky(scene: T.Scene, renderer:T.WebGLRenderer) {
  const { data: pixels, width, height } = new HDRLoader().parse(data.buffer)
  const texture = new T.DataTexture(pixels, width, height, T.RGBAFormat, T.HalfFloatType)
  texture.magFilter = texture.minFilter = T.LinearFilter
  texture.flipY = true
  texture.wrapS = T.RepeatWrapping
  texture.needsUpdate = true
  const sphere = new T.Mesh(
    new T.SphereGeometry(430, 36, 24),
    new T.ShaderMaterial({
      uniforms: { clouds: { value: texture }, azimuth: { value: Math.atan2(daylight.z, daylight.x) } },
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 skyDirection;
        void main() {
          skyDirection=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          gl_Position.z=gl_Position.w;
        }`,
      fragmentShader: `
        uniform sampler2D clouds;
        uniform float azimuth;
        varying vec3 skyDirection;
        void main(){
          vec3 d=normalize(skyDirection);
          // Keep the horizon fixed while moving the photographed sun down from 48°.
          float h=asin(max(0.,d.y));
          vec2 uv=vec2(1218./2048.+(atan(d.z,d.x)-azimuth)/6.283185, .5+(h+.12*sin(2.*h))/3.141593);
          vec3 col=texture2D(clouds,uv).rgb*1.78;
          col=mix(vec3(.65,.70,.71),col,smoothstep(0.,.16,d.y));
          gl_FragColor=vec4(min(col,vec3(16.)),1.);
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
    scene.environmentIntensity=.21
    pmrem.dispose()
  }
  return sphere
}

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
  uniform float cycle, feedback;
  varying vec2 coord;

  float metres(float depth) {
    return planes.x*planes.y/(planes.y-depth*(planes.y-planes.x));
  }
  vec3 unproject(vec2 uv) {
    return vec3((2.*uv-1.)*slope,-1.)*metres(texture2D(depthMap,uv).x);
  }
  float contact(vec3 p,float seed){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(-p.z>50.)return 1.;
    float theta=6.283185*seed;
    vec2 dir=vec2(cos(theta),sin(theta));
    float shade=0.;
    vec2 radius=min(.23,.72/-p.z)/slope;
    for(int i=0;i<12;i++){
      float t=(float(i)+.33+.67*fract(seed*6.023))/12.;
      vec3 delta=unproject(coord+dir*radius*t*t)-p;
      float d2=dot(delta,delta);
      float angle=dot(n,delta)*inversesqrt(d2+.00008);
      shade+=max(0.,angle-.068)*max(0.,1.-d2*.48);
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return max(.32,1.-shade*.23*(1.-smoothstep(27.,50.,-p.z)));
  }

  // Integrate light through the sun map along the first part of the ray.
  vec3 air(vec3 p,float seed){
    vec3 dir=mat3(worldFromView)*p;
    float d=length(dir);
    dir/=d;
    float distance=min(95.,d);
    vec3 start=(sunSpace*worldFromView[3]).xyz*.5+.5;
    vec3 stepRay=mat3(sunSpace)*dir*distance/16.;
    float inSun=0.;
    vec3 s=start+stepRay*seed;
    for(int i=0;i<8;i++){
      inSun+=texture(sunlight,s);
      s+=stepRay;
    }
    float mu=dot(dir,normalize(vec3(85.,81.,34.)));
    float halo=.65*pow(max(0.,mu),8.)+2.6*pow(max(0.,mu),64.);
    vec3 shaft=vec3(1.,.88,.64)*(.55+halo)*inSun*.125;
    return (shaft+vec3(.096,.124,.201))*distance*.00061;
  }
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
    float occlusion=contact(p,seed);
    vec3 haze=air(p,seed);
    vec4 raw=texture2D(frame,coord);
    vec3 colour=raw.rgb;
    bool moving=raw.a<.42;
    vec3 current=colour*occlusion+haze;
    vec4 projected=reproject*vec4(vec3(coord,depth)*2.-1.,1.);
    vec3 oldPos=projected.xyz/projected.w*.5+.5;
    vec4 old=sampleHistory(oldPos.xy);
    // Animated bodies do not share the street's motion vector. Give
    // them a short trail and discard it as soon as the street reappears.
    float history=moving?feedback*.35:feedback;
    if(!moving&&old.a<.009)history=0.;
    if(any(greaterThan(abs(oldPos.xy-.5),vec2(.4999)))||projected.w<=0.) history=0.;
    float D=abs(old.a-log2(metres(clamp(oldPos.z,0.,1.))+1.)/10.);
    float movement=length((coord-oldPos.xy)/pixel);
    history*=1.-smoothstep(.004,.019,D)*mix(.43,.92,smoothstep(.8,5.,movement));
    // Limit history to the colours present around this pixel. Add some
    // latitude for high-frequency contact shade, which changes every frame.
    vec3 lo=opponent(colour),hi=lo;
    for(int i=0;i<4;i++){
      vec2 dir=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);
      vec3 q=opponent(texture2D(frame,coord+dir*pixel).rgb);
      lo=min(lo,q);
      hi=max(hi,q);
    }
    vec3 margin=vec3(.014,.004,.004)+abs(opponent(current))*.12;
    vec3 filtered=rgb(clamp(opponent(old.rgb-haze),lo*occlusion-margin,hi*occlusion+margin))+haze;
    float delta=abs(opponent(filtered-current).x);
    history*=1.-.52*smoothstep(.05,.46,delta/(.1+opponent(current).x))*smoothstep(1.,7.,movement);
    gl_FragColor=vec4(mix(current,max(filtered,0.),history),moving?0.:log2(1.-p.z)/10.);
  }`

const glare=`
  uniform sampler2D resolved;
  uniform vec2 pixel;
  varying vec2 coord;
  void main(){
    vec3 total=vec3(0.);
    for(int i=0;i<4;i++){
      vec2 delta=vec2((i==0||i==2)?-1.:1.,i<2?-1.:1.);
      vec3 c=texture2D(resolved,coord+delta*pixel).rgb;
      float peak=max(max(c.r,c.g),c.b);
      total+=c*smoothstep(.5,1.48,peak);
    }
    gl_FragColor=vec4(total*.25,1.);
  }`

const film=`
  uniform sampler2D resolved, glow;
  uniform float exposure;
  uniform vec2 pixel;
  varying vec2 coord;
  vec3 printCurve(vec3 c) {
    // Smooth toe and low-contrast roll-off for whites in direct sunlight.
    vec3 p=c*1.36;
    return (p*(1.68*p+.09))/(p*(1.68*p+1.01)+.234);
  }
  void main(){
    vec3 rgb=texture2D(resolved,coord).rgb;
    vec2 a=pixel*1.21;
    vec3 avg=.25*(texture2D(resolved,coord+vec2(a.x,0.)).rgb+texture2D(resolved,coord-vec2(a.x,0.)).rgb+
       texture2D(resolved,coord+vec2(0.,a.y)).rgb+texture2D(resolved,coord-vec2(0.,a.y)).rgb);
    rgb+=clamp((rgb-avg)*.48,-rgb*.19,rgb*.22);
    vec3 bloom=.31*textureLod(glow,coord,.6).rgb+.39*textureLod(glow,coord,2.1).rgb+.30*textureLod(glow,coord,4.1).rgb;
    rgb+=bloom*.049;
    vec2 offset=coord-.5;
    rgb*=exposure*(1.-.39*dot(offset,offset));
    float grey=dot(rgb,vec3(.2126,.7152,.0722));
    vec3 c=printCurve(max(mix(vec3(grey),rgb,.94)-.003,0.));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)/255.;
  }`

const samples=[
  [0,-1/6],[-.25,1/6],[.25,-7/18],[-.375,-1/18],[.125,5/18],[-.125,-5/18],[.375,1/18],[-.4375,7/18]
]

export function streetView(
  renderer:T.WebGLRenderer, scene:T.Scene, camera:T.PerspectiveCamera,
  light:ReturnType<typeof reflectedLight>['uniforms']
) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const type=hdr ? T.HalfFloatType : T.UnsignedByteType
  const target=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1)})
  const history=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  let last=history(),next=history()
  const bloom=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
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
    cycle:{value:0},
    exposure:{value:1},
  }
  const quad=(fragmentShader:string)=>new FullScreenQuad(new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,vertexShader:vertex,fragmentShader
  }))
  const accumulate=quad(resolve), scatter=quad(glare), finish=quad(film)
  const visibility=streetVisibility()
  let frame=0
  const eye=new T.Vector3(Infinity,0,0)
  let adapt=1
  return {
    resize(){
      renderer.getDrawingBufferSize(size)
      for(const buffer of [target,last,next])buffer.setSize(size.x,size.y)
      bloom.setSize(Math.max(1,Math.floor(size.x/4)),Math.max(1,Math.floor(size.y/4)))
      uniforms.pixel.value.set(1/size.x,1/size.y)
      slope.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
      frame=0
    },
    adapt(dt:number){
      const target=metering(camera)
      if(camera.position.distanceToSquared(eye)>25)adapt=target
      const speed=target<adapt?5.12:2.616
      adapt+=(target-adapt)*(1-Math.exp(-dt*speed))
      uniforms.exposure.value=adapt
      eye.copy(camera.position)
    },
    render(){
      const jitter=samples[frame%samples.length]
      const proj=camera.projectionMatrix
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
      renderer.setRenderTarget(null)
      finish.render(renderer)
      const temp=last
      last=next
      next=temp
      frame++
    }
  }
}
