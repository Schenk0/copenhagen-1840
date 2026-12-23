import * as T from 'three'
import {Batch} from '../geometry'
import type {YardWork} from '../wing'
import {texture} from '../surfaces'
import boards from '../../assets/havn/wood_planks_grey.webp'
import knots from '../../assets/havn/wood_planks_grey-n.webp'
import splits from '../../assets/havn/weathered_planks.webp'
import grain from '../../assets/havn/weathered_planks-n.webp'
import sand from '../../assets/stone/stony_dirt_path-h.jpg'

// Map by arc length along the strakes so the grain runs round the bow.
// The deck uses the same planking with its longitudinal seams caulked.
const material=new T.MeshStandardMaterial({map:texture(boards,true),normalMap:texture(knots),
  vertexColors:true,side:T.DoubleSide,roughness:.735})
material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{
    oak:{value:texture(splits,true)},knot:{value:texture(grain)},grit:{value:texture(sand)}
  })
  shader.fragmentShader='uniform sampler2D oak,knot,grit;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 uv=vMapUv;
      vec2 fibres=uv*vec2(1.13,1.58)+vec2(.332,.58);
      vec3 wood=texture2D(map,uv).rgb;
      vec3 wear=texture2D(oak,fibres).rgb;
      float dust=texture2D(grit,uv*vec2(.18,.49)).g;
      float scratch=texture2D(grit,fibres*2.7).r;
      float seam=abs(fract(uv.x*5.)-.5);
      float profile=smoothstep(.43,.51+fwidth(uv.x)*3.,seam);
      float paint=smoothstep(.047,.23,dot(wear,vec3(.39,.55,.06))+scratch*.081);
      vec3 tone=diffuseColor.rgb;
      tone*=vec3(.491)+wood*vec3(3.21,3.54,4.163)+wear*vec3(2.417,3.421,4.885);
      tone=mix(tone,wood*vec3(1.05,.97,.82),paint*.34);
      diffuseColor.rgb=tone*(.784+.362*dust)*(1.-.231*profile);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 grain=texture2D(normalMap,uv).xy-.5;
      vec2 chips=texture2D(knot,fibres).xy-.5;
      normal=normalize(tbn*vec3(grain*1.14+chips*.62,1.));
    `)
}
export function hullWood(w:YardWork){
  const skin=new Batch()
  return {skin,finish(){
    const m=skin.mesh(w.body.group,material,true)
    if(m)m.name='Dokken · skibsklædning'
  }}
}
