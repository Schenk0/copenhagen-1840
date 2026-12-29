import * as T from 'three'
import {Batch,type Frame} from '../geometry'
import {texture} from '../surfaces'
import {impressions,shoePrints} from './impressions'
import lining from '../../assets/details/raked_dirt.webp'
import fibre from '../../assets/details/raked_dirt-n.webp'
import earth from '../../assets/details/dirt_floor.webp'
import grit from '../../assets/details/dirt_floor-n.webp'
import tread from '../../assets/details/hoofmarks.webp'
import marble from '../../assets/details/marble_rock_01.webp'
import salt from '../../assets/details/marble_rock_02.webp'
import {floor,ride} from './roomsPlan'

// Sawdust, earth and bits of straw. The long circuit of the school is
// darker than the middle, where fewer hooves disturb the loose dressing.
const soil=new T.MeshStandardMaterial({
  map:texture(lining,true),normalMap:texture(fibre),side:T.DoubleSide,
  vertexColors:true,roughness:.913
})
soil.onBeforeCompile=shader=>{
  shader.uniforms.impressions=impressions
  shader.uniforms.imprint={value:texture(tread)}
  shader.uniforms.loam={value:texture(earth,true)}
  shader.uniforms.groundGrain={value:texture(grit)}
  shader.fragmentShader=shoePrints+'uniform sampler2D imprint,loam,groundGrain;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 t=vMapUv;
      vec2 p=t*.49;
      vec2 g=mat2(.31,-.23,.23,.31)*t;
      vec3 straw=texture2D(map,p).rgb;
      vec3 earth=texture2D(loam,g).rgb;
      vec2 q=abs(t)-vec2(23.87,4.22);
      float verge=length(max(q,0.))+min(0.,max(q.x,q.y));
      float skin=texture2D(map,g*.082).g;
      float dint=texture2D(loam,p*.35).g;
      float course=smoothstep(1.46,3.98,verge+3.74*(dint-.218));
      float hoof=1.-smoothstep(.007,.34,abs(verge-4.113-.175*skin-.61*dint));
      vec2 trace=vec2(.512,.49)+t.yx*vec2(.01042,.00833);
      vec2 stepMark=texture2D(imprint,trace).rg;
      float rut=stepMark.r+.296*course;
      float printDepth=stepMark.g-.502;
      vec3 turn=hoofRelief(t+vec2(.45*skin,.27*dint))*(.23+.625*course+.26*hoof);
      float clay=clamp(.19+.836*skin+.17*course+.16*dint,.07,.63);
      diffuseColor.rgb*=mix(straw*vec3(1.529,1.08,.987),earth*vec3(.622,.573,.565),clay);
      diffuseColor.rgb*=1.931-.63*course-.42*hoof-.57*dint;
      diffuseColor.rgb*=vec3(.937,1.08,1.19)*(.998-.331*rut+1.585*printDepth+1.731*turn.z);
      float strawLine=sin(32.3*t.y+.461*t.x+7.13*dint+1.64*sin(.617*t.x+.467*t.y))*(1.-smoothstep(.62,2.25,fwidth(32.3*t.y)));
      diffuseColor.rgb*=1.+.031*strawLine*(1.-course);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 tilt=texture2D(normalMap,p).xy-.5;
      vec2 lumps=mat2(.81,.59,-.59,.81)*(texture2D(groundGrain,g).xy-.5);
      vec2 ds=vec2(.00033,0.);
      float du=texture2D(imprint,trace-ds.yx).g-texture2D(imprint,trace+ds.yx).g;
      float dv=texture2D(imprint,trace-ds).g-texture2D(imprint,trace+ds).g;
      normal=normalize(tbn*vec3(2.37*tilt+2.267*lumps+1.67*vec2(du,dv)+2.02*turn.xy,1.));
    `)
}

export function ridingEarth(f:Frame,parent:T.Group){
  const u=ride.run,n=ride.half
  const b=new Batch()
  const at=(x:number,v:number)=>f.pos(x,floor,v)
  b.tri(0xe4cdb9,at(-u,-n),at(-u,n),at(u,n),[-u,-n],[-u,n],[u,n])
  b.tri(0xe4cdb9,at(-u,-n),at(u,n),at(u,-n),[-u,-n],[u,n],[u,-n])
  const m=b.mesh(parent,soil)
  if(m)m.name='Riding floor'
}

// Cut across the seams in a dark slab, with an independent, finer
// white veining continuing round the columns and over each moulding.
export const veined=new T.MeshStandardMaterial({
  map:texture(marble,true),side:T.DoubleSide,roughness:.412,vertexColors:true
})
veined.onBeforeCompile=shader=>{
  shader.uniforms.seam={value:texture(salt,true)}
  shader.vertexShader='varying vec3 block;\n'+shader.vertexShader
    .replace('#include <uv_vertex>',`#include <uv_vertex>
      block=position*vec3(.574,.428,.854);
    `)
  shader.fragmentShader='varying vec3 block; uniform sampler2D seam;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 cut=block.xy+vec2(.576,.358)*block.z;
      vec2 slab=block.zy-vec2(.714,-.203)*block.x;
      float tone=texture2D(map,cut).g;
      float quartz=texture2D(seam,slab*.524).g;
      float vein=smoothstep(.472,.725,1.-quartz);
      float f=1.-smoothstep(.076,.29,tone);
      diffuseColor.rgb*=vec3(.637,.674,.733)*(.457+tone*1.14+quartz*.141);
      diffuseColor.rgb+=vec3(.328,.291,.222)*vein*f;
    `)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.318+.188*quartz+.13*tone,.34,.64);
    `)
}
