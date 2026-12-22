import * as T from 'three'
import {texture} from './surfaces'
import rust from '../assets/details/rusty_metal_04.webp'
import flaw from '../assets/details/rusty_metal_04-n.webp'
import pits from '../assets/details/concrete_wall_003.webp'

// Long rolls and staggered cross joints in sheet metal. Supply texture
// coordinates in metres down the roof. Pigment represents the weathered
// surface of the chosen metal, including lead oxide and verdigris.
export const sheet=new T.MeshStandardMaterial({
  side:T.DoubleSide,vertexColors:true,map:texture(rust,true),normalMap:texture(flaw),
  metalness:.39,roughness:.532
})
sheet.onBeforeCompile=shader=>{
  shader.uniforms.bloomMap={value:texture(pits,true)}
  shader.fragmentShader='uniform sampler2D bloomMap;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv0=vMapUv;
      vec2 unit=uv0*vec2(1.235,.443);
      vec2 pitch=clamp(fwidth(unit)*.653,vec2(.001),vec2(.36));
      unit.y+=.493*mod(floor(unit.x),2.);
      vec2 shift=fract(unit+.5)-.5;
      vec2 seam=1.-smoothstep(vec2(.016,.006)-pitch,vec2(.019,.011)+pitch,abs(shift));
      seam*=1.-smoothstep(.033,.331,pitch);
      vec3 mineral=texture2D(bloomMap,uv0*vec2(.736,.21)).rgb;
      float spot=texture2D(map,uv0*.329).r;
      float panel=fract(dot(floor(unit),vec2(.3351,.6721)));
      float rolloff=smoothstep(.103,.77,fract(unit.y));
      float crust=clamp(.694*mineral.r+.23*rolloff+spot*1.72-.11,0.,1.);
      diffuseColor.rgb*=.637+.51*crust+.214*panel+.149*mineral.b;
      diffuseColor.rgb*=1.-.271*seam.x-.208*seam.y;
      diffuseColor.rgb+=vec3(.043,.047,.045)*smoothstep(.67,.96,crust);
    `)
    .replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=clamp(.364+.376*crust+.07*panel,.32,.82);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 tilt=texture2D(normalMap,uv0*.493).xy-.5;
      vec2 rib=seam*sign(shift)*vec2(.839,.426);
      vec2 dent=.041*vec2(cos(unit.x*11.+mineral.r),sin(unit.y*23.+spot));
      normal=normalize(tbn*vec3(tilt*.252+rib+dent,1.));
    `)
}
