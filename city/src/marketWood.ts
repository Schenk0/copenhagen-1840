import * as T from 'three'
import {texture} from './surfaces'
import boards from '../assets/market/weathered_planks_diff_1k.jpg'
import grain from '../assets/market/weathered_planks_nor_gl_1k.jpg'
import peeling from '../assets/details/wood_peeling_paint_weathered.webp'
import chips from '../assets/details/wood_peeling_paint_weathered-n.webp'

// Muted earths, iron red, a few blue and green shutters. The colours are
// conjectural. Both the horizontal joints and exposed fibres run in plank UVs.
const washes=[
  0x7f523a,0x596257,0x7b6051,0x8c785f,0x615842,0x995d40,
  0x7f836a,0x825c48,0x815b44,0x496157,0xa48464,0x776b5a,
  0x844c37,0x675349,0x615346,0x927157,0x8b614e,0x6a6149,
  0x576868,0x76513b,0x776957,0x605645,0x89503c,0x526755,
  0x997356,0x8b4837,0x607365,0x775746,0x857359,
]
export function boardsAt(i:number){
  return washes[i%washes.length]
}

export function plankMaterial(){
  const m=new T.MeshStandardMaterial({
    map:texture(boards,true),normalMap:texture(grain),
    vertexColors:true,roughness:.822,side:T.DoubleSide
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.paintWear={value:texture(peeling,true)}
    shader.uniforms.chipNormal={value:texture(chips)}
    shader.vertexShader='varying vec3 plankPosition;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
        #include <begin_vertex>
        plankPosition=position;
      `)
    shader.fragmentShader='varying vec3 plankPosition; uniform sampler2D paintWear,chipNormal;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec3 weathered=texture2D(map,p).rgb;
        float value=dot(weathered,vec3(.277,.57,.153));
        vec2 fibre=p.yx*vec2(1.64,1.58);
        vec3 scar=texture2D(paintWear,fibre).rgb;
        vec3 broad=texture2D(paintWear,p.yx*vec2(.457,.313)).rgb;
        float foot=1.-smoothstep(.0,.62,plankPosition.y+.168*scar.r);
        float rubbed=smoothstep(.082,.313,scar.r+.36*broad.r+.037*foot);
        float grooves=clamp(.24+9.616*value,.097,1.29);
        vec3 paint=vColor.rgb*(.823+.49*broad.r)*grooves;
        vec3 bare=weathered*vec3(2.04,1.764,1.524);
        vec3 surface=mix(paint,bare,.137+.737*rubbed);
        surface*=mix(vec3(1.),vec3(.415,.408,.377),foot);
        diffuseColor.rgb*=surface;
      `)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=.861-.212*rubbed-.063*foot;
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 grain=texture2D(normalMap,p).xy-.5;
        vec2 nick=texture2D(chipNormal,fibre).yx-.5;
        normal=normalize(tbn*vec3(grain*1.72+nick*.921,1.));
      `)
  }
  return m
}
