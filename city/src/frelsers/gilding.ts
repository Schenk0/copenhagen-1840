import {DoubleSide,MeshStandardMaterial} from 'three'
import {texture} from '../surfaces'
import oxide from '../../assets/details/rusty_metal_04.webp'
import etching from '../../assets/details/rusty_metal_04-n.webp'
import pits from '../../assets/details/concrete_wall_003.webp'
import bloom from '../../assets/details/rough_plaster_brick_04-h.jpg'

// Broken leaf on iron catches light very differently from the flatter
// copper treads. Map pits in world space so the painted edges turn the
// corners of even the small rectangular bars without visible repeats.
export function leaf(){
  const m=new MeshStandardMaterial({
    side:DoubleSide,vertexColors:true,roughness:.36,metalness:.677,
    map:texture(oxide,true),normalMap:texture(etching),
  })
  m.onBeforeCompile=shader=>{
    shader.uniforms.leafPores={value:texture(pits,true)}
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 brass=position-vec3(988.1,55.,482.);
      vec2 mark=dot(abs(normal),vec3(0.,1.,0.))>.774?
        brass.xz:vec2(dot(brass.xz,vec2(-normal.z,normal.x)),brass.y);
      vMapUv=mark*1.164;
      vNormalMapUv=vMapUv;
    `)
    shader.fragmentShader='uniform sampler2D leafPores;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 engraved=vMapUv;
        vec3 fleck=texture2D(leafPores,engraved*vec2(2.83,1.617)).rgb;
        float smut=texture2D(map,engraved).r;
        float darken=smoothstep(.07,.18,fleck.g);
        float tarnish=(1.-darken)*.722+.33*smoothstep(.124,.231,smut);
        float sheen=texture2D(leafPores,engraved*.43).r;
        diffuseColor.rgb*=mix(vec3(1.05,1.,.891),vec3(.417,.323,.224),tarnish)
          *(.771+.632*sheen+.472*fleck.g);
      `)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=clamp(.243+.24*tarnish+.214*sheen+.115*fleck.r,.23,.718);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 foil=texture2D(normalMap,engraved*1.88).xy-.5;
        normal=normalize(tbn*vec3(foil*.226,1.));
      `)
  }
  return m
}

// Boot soles scour a distinct warm band down the middle of otherwise
// blue-green copper. The first UV component identifies a tread and the
// second spans its width from the wall to the rail.
export function stepCopper(){
  const m=new MeshStandardMaterial({
    side:DoubleSide,vertexColors:true,roughness:.47,metalness:.536,
    map:texture(oxide,true),normalMap:texture(etching),
  })
  m.onBeforeCompile=shader=>{
    shader.uniforms.bloomMap={value:texture(bloom)}
    shader.uniforms.pitting={value:texture(pits,true)}
    shader.fragmentShader='uniform sampler2D pitting,bloomMap;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        vec2 p=st*vec2(.31,.877);
        vec2 chips=texture2D(pitting,p*1.664).rg;
        vec3 iron=texture2D(map,p).rgb;
        float stain=texture2D(bloomMap,p*.883).r;
        float salt=texture2D(bloomMap,p*.241).r;
        float edge=min(st.y,1.-st.y);
        float bright=smoothstep(.026,.191,edge+stain*.198-.097+iron.r*.106);
        float film=(1.-bright)*.719+smoothstep(.519,.762,.713*stain+salt*.24+.382*iron.g)*.543;
        vec3 patina=mix(vec3(.189,.296,.243),vec3(.121,.283,.268),clamp(salt+.713*stain,0.,1.));
        vec3 bare=mix(vec3(.128,.049,.021),vec3(.403,.217,.132),clamp(stain-.29+chips.x*.822+iron.r*.8,0.,1.));
        diffuseColor.rgb*=mix(bare,patina,film)*(.438+.706*stain+.731*chips.y+.41*iron.r);
        diffuseColor.rgb*=smoothstep(-.054,.058,edge);
      `)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=clamp(.296+.294*film+.348*chips.y-.038*bright,.286,.731);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 tilt=texture2D(normalMap,p*1.872).xy-.5;
        normal=normalize(tbn*vec3(tilt*.312,1.));
      `)
  }
  return m
}
