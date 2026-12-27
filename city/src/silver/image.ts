import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

const vertexShader=`
  varying vec2 coord;
  uniform vec2 extent;
  void main(){
    coord=uv;
    gl_Position=vec4(position.xy*extent,0.,1.);
  }`

// Average the light reaching the plate before the street camera's film
// curve. Store the running mean across two bytes even on non-HDR devices.
const record=`
  varying vec2 coord;
  uniform sampler2D sceneLight,plate;
  uniform vec2 crop;
  uniform float weight;
  void main(){
    vec2 delta=coord-.5;
    vec3 light=texture2D(sceneLight,.5+delta*crop).rgb;
    float energy=dot(light,vec3(.074,.316,.61))*(1.-.487*dot(delta,delta));
    vec2 old=texture2D(plate,coord).rg;
    float mean=mix(old.x+old.y/255.,clamp(energy*.621,0.,1.),weight);
    gl_FragColor=vec4(floor(mean*255.)/255.,fract(mean*255.),0.,1.);
  }`

const inspect=`
  varying vec2 coord;
  uniform vec2 crop;
  uniform sampler2D sceneLight,plate;
  uniform bool focus;
  uniform float tilt;
  float noise(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    vec2 d=coord-.5;
    float corner=dot(d,d);
    vec2 silver=coord*vec2(1564.,1173.);
    float fleck=noise(floor(silver))-.5;
    float fine=noise(floor(silver*1.613))-.5;
    // The operator sees the ground glass from behind, inverted in both axes.
    if(focus){
      vec3 c=texture2D(sceneLight,.5-d*crop).rgb;
      vec3 glass=pow(c/(.282+c),vec3(.522))*(1.-.893*corner);
      gl_FragColor=vec4(glass*vec3(1.,.959,.86)+(.051*fleck+.021*fine),1.);
      return;
    }
    // Turn the plate over. Moving a reflection from dark cloth to bright
    // window light changes the apparent polarity of the silver image.
    vec2 raw=texture2D(plate,vec2(1.-coord.x,coord.y)).rg;
    float energy=raw.x+raw.y/255.;
    float signal=1.-exp(-energy*5.42);
    float stain=smoothstep(.262,.557,corner+.015*sin(d.y*42.));
    float tooth=.026*fleck+.027*fine;
    float mark=noise(floor(vec2(silver.x*.013,silver.y*1.47)))-.5;
    float angle=abs(tilt)+tilt*(.392*d.x+.237*d.y);
    float light=smoothstep(.267,.926,angle);
    vec3 metal=mix(vec3(.103,.111,.119),vec3(.922,.917,.88),light);
    vec3 grain=mix(vec3(.962,.929,.848),vec3(.265,.273,.312),light);
    vec3 surface=mix(metal,grain,signal);
    float rim=min(.5-abs(d.x),.5-abs(d.y));
    surface+=vec3(.053,.046,.026)*exp(-abs(angle-.796)*12.);
    surface*=mix(vec3(1.),vec3(.861,.744,.651),stain);
    surface+=tooth+.017*mark+.038*(1.-smoothstep(.0,.017,rim));
    gl_FragColor=vec4(surface,1.);
  }`

export function silverImage(){
  const target=()=>new T.WebGLRenderTarget(1280,960,{depthBuffer:false})
  let last=target(),next=target()
  const crop=new T.Vector2(1,1)
  const uniforms={
    sceneLight:{value:null as T.Texture|null},plate:{value:last.texture},
    crop:{value:crop},extent:{value:new T.Vector2(1,1)},
    focus:{value:true},weight:{value:1},tilt:{value:0}
  }
  const pass=(fragmentShader:string)=>new FullScreenQuad(new T.ShaderMaterial({
    uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false,side:T.DoubleSide
  }))
  const accumulate=pass(record),show=pass(inspect)
  function draw(renderer:T.WebGLRenderer,source:T.Texture,focusing:boolean,weight:number,tilt:number){
    uniforms.sceneLight.value=source
    uniforms.focus.value=focusing
    uniforms.tilt.value=tilt
    if(weight>0){
      uniforms.weight.value=weight
      uniforms.extent.value.set(1,1)
      renderer.setRenderTarget(next)
      accumulate.render(renderer)
      renderer.setRenderTarget(null)
      const temp=last
      last=next
      next=temp
      uniforms.plate.value=last.texture
    }
    uniforms.extent.value.copy(crop)
    show.render(renderer)
  }
  function save(renderer:T.WebGLRenderer,name:string){
    // Use the free accumulation buffer for the print. Invert y on the
    // way out because the first row read from WebGL is the bottom row.
    const {width,height}=next
    const rgba=new Uint8Array(width*height*4)
    uniforms.extent.value.set(1,-1)
    renderer.setRenderTarget(next)
    show.render(renderer)
    renderer.readRenderTargetPixels(next,0,0,width,height,rgba)
    renderer.setRenderTarget(null)
    const canvas=document.createElement('canvas')
    canvas.width=width
    canvas.height=height
    canvas.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer),width,height),0,0)
    canvas.toBlob(file=>{
      if(!file)return
      const link=document.createElement('a')
      link.href=URL.createObjectURL(file)
      link.download=name+'-1840.png'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),30000)
    })
  }
  function clear(){
    accumulate.material.dispose()
    show.material.dispose()
    last.dispose()
    next.dispose()
    uniforms.sceneLight.value=null
  }
  return {crop,draw,save,clear}
}
