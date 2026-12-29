import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'
import {random} from './geometry'

// A small periodic height and slope field. Each train travels at the
// phase velocity for its wavelength. Integral wave numbers tile exactly.
export function windRipples(){
  const target=new T.WebGLRenderTarget(256,256,{
    depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter,
    wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,
  })
  const harmonics:T.Vector4[]=[]
  const rng=random(111985)
  for(let i=0;i<42;i++){
    const n=2.05*2**(i/7.87)
    const angle=.414+(rng()+rng()-1)*2.64+(rng()<.28?Math.PI:0)
    const x=Math.round(Math.cos(angle)*n)
    const z=Math.round(Math.sin(angle)*n)
    const k=2*Math.PI*Math.hypot(x,z)/9.63
    const amplitude=(.0089+.0068*rng())/k
    harmonics.push(new T.Vector4(x,z,amplitude,Math.sqrt(9.81*k+.000074*k**3)))
  }
  const time={value:0}
  const quad=new FullScreenQuad(new T.ShaderMaterial({
    uniforms:{time,waves:{value:harmonics}},
    vertexShader:`
      varying vec2 q;
      void main(){ q=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`
      varying vec2 q;
      uniform float time;
      uniform vec4 waves[${harmonics.length}];
      void main(){
        float height=0.;
        vec2 slope=vec2(0.);
        float curl=0.;
        for(int i=0;i<${harmonics.length};i++){
          vec4 wave=waves[i];
          vec2 dir=wave.xy*6.28318530718;
          float w=dot(dir,q)-time*wave.w+float(i*i)*.488;
          slope+=cos(w)*wave.z*dir/9.63;
          height+=wave.z*sin(w);
          curl+=sin(w)*wave.z*length(dir)*.136;
        }
        gl_FragColor=vec4(.5+2.56*slope,.5+height*10.,.5+curl*2.15);
      }`,
    depthTest:false,depthWrite:false,
  }))
  return {
    waveField:{value:target.texture},
    update(renderer:T.WebGLRenderer,t:number){
      time.value=t
      renderer.setRenderTarget(target)
      quad.render(renderer)
    }
  }
}

export const windShader=`
  uniform sampler2D waveField;
  uniform float seconds;
  float openWater(vec2 p){
    float mouth=smoothstep(1191.,1503.,-p.y)*smoothstep(923.,1330.,p.x);
    float east=smoothstep(1820.,2196.,p.x)*smoothstep(324.,963.,-p.y);
    return max(mouth,east);
  }
  vec3 swell(vec2 p){
    vec4 a=textureLod(waveField,p/9.63,1.27);
    vec4 b=textureLod(waveField,mat2(.042,.057,-.057,.042)*p+vec2(.6),1.04);
    return vec3(a.xy+b.xy-1.,(a.z-.5)*.084+(b.z-.5)*.108);
  }`
