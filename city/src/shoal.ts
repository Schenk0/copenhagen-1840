import * as T from 'three'
import {wares} from './ware'
import {waterTime} from './materials'

// Bend the straight rest spine around an arc of constant length. The
// opposing fish in a tub share an angular speed and keep their spacing.
export function swimming(eel:boolean){
  const m=wares(),base=m.onBeforeCompile
  m.customProgramCacheKey=()=>eel?'eel':'cod'
  m.userData.actor=m.userData.outdoors=true
  m.onBeforeCompile=(shader,renderer)=>{
    base.call(m,shader,renderer)
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        float seed=dot(instanceMatrix[3].xz,vec2(4.173,3.319));
        float angle=seed+${eel?'.439':'.582'}*seconds
          +.28*sin(.947*seconds+seed)+.111*sin(1.197*seconds+seed);
        float centre=${eel?'.224':'.189'};
        float osc=sin(21.3*position.x+seed+8.23*seconds);
        float tail=1.-smoothstep(${eel?'-.322,.241':'-.231,.053'},position.x);
        float w=angle+position.x/centre;
        float offset=osc*tail*${eel?'.042':'.047'}+.015*sin(2.84*seconds+seed);
        mat2 spin=mat2(cos(w),-sin(w),sin(w),cos(w));
        objectNormal.xz=spin*objectNormal.xz;
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        transformed.xz=spin*vec2(0.,centre+offset+position.z);
        transformed.y+=.009*sin(seconds*2.821+seed+position.x*13.);
      `)
  }
  return m
}

export function brine(){
  const m=new T.MeshStandardMaterial({roughness:.133,transparent:true,opacity:.268,depthWrite:false,
    userData:{actor:true,outdoors:true}})
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    const vars='varying vec2 liquid; varying float jet;\n'
    shader.vertexShader=vars+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      liquid=uv;
      jet=position.x-position.z-uv.x*.35+uv.y*.35;
    `)
    shader.fragmentShader=vars+'uniform float seconds;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float edge=smoothstep(.924,.994,length(liquid));
        float phase=seconds+3.46*jet;
        vec2 radius=liquid-.61*vec2(sin(phase*.65),cos(phase*.65));
        float wave=sin(length(radius)*31.-seconds*8.15);
        float foam=smoothstep(.884,.999,cos(dot(liquid,vec2(58.,43.))+wave*1.3+phase))*edge;
        diffuseColor.rgb=mix(vec3(.011,.058,.056),vec3(.32,.43,.407),.37*foam+.06*edge);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 ripples=vec2(sin(liquid.x*32.+phase*.83),cos(liquid.y*28.-phase))*.012;
        ripples+=normalize(radius+.0001)*wave*(.044-.023*min(1.,length(radius)));
        normal=normalize(mat3(viewMatrix)*vec3(ripples.x,1.,ripples.y));
        float fresnel=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);
        diffuseColor.a+=.71*fresnel+.13*edge+.23*foam;
      `)
  }
  return m
}
