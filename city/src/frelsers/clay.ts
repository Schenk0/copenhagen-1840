import {Mesh,type Group} from 'three'
import {redBrick} from '../siding'
import {texture} from '../surfaces'
import lime from '../../assets/details/concrete_wall_003.webp'
import stain from '../../assets/details/rough_plaster_brick_04-h.jpg'

// Van Haven's brickwork mixes occasional yellow bricks into the red.
// Keep whole bricks distinct and vary the fire colour within each.
// Alternate headers with stretchers. Fade the mortar to its average
// coverage before the narrow joints shrink to subpixel stripes.
function kiln(){
  const m=redBrick.clone()
  m.onBeforeCompile=shader=>{
    shader.uniforms.lime={value:texture(lime,true)}
    shader.uniforms.stain={value:texture(stain)}
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 n=normal;
      vec2 p=position.xz-vec2(1001.634,466.16);
      vec2 plane=abs(n.y)>.82?p:vec2(dot(p,vec2(-n.z,n.x)),position.y);
      vMapUv=plane;
      vNormalMapUv=plane;
    `)
    shader.fragmentShader='uniform sampler2D lime,stain;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 r=mat2(.8253,.5646,-.5646,.8253);
        float damage=texture2D(stain,p*.451).r;
        vec3 pits=texture2D(lime,p*vec2(.673,.551)).rgb;
        float age=texture2D(lime,p*.157+r*p*.051).r;
        float scrape=texture2D(stain,p*vec2(.241,.072)).r;
        float tile=texture2D(map,p*vec2(.344,.38)).r;
        vec2 shift=vec2(damage-.479,pits.r-.38)*.01;
        float row=floor((p.y+shift.y)/.063);
        float header=mod(row,2.);
        vec2 size=vec2(.228-.114*header,.063);
        vec2 cell=(p+shift)/size+vec2(.5*header+mod(floor(row*.5),2.)*.5,0.);
        vec2 index=floor(cell);
        vec3 h=fract(index.xyx*vec3(.11369,.13787,.10987));
        h+=dot(h,h.yzx+17.73);
        h=fract((h.xxy+h.yzz)*h.zyx);
        vec2 at=fract(cell)-.5;
        vec2 edge=(.5-abs(at))*size;
        vec2 freq=fwidth(p);
        vec2 aa=clamp(freq,vec2(.0003),vec2(.053));
        vec2 mortar=1.-smoothstep(.004-aa*.46,.007+aa*.46,edge);
        mortar=mix(mortar,vec2(.009)/size,smoothstep(.22,.96,freq/size));
        float joint=max(mortar.x,mortar.y);
        float fine=1.-smoothstep(.023,.078,freq.y);
        float light=smoothstep(.873,.921,h.z+.12*(age-.46));
        vec3 hue=mix(vec3(.611,.596,.711),vec3(1.364,1.411,1.53),h.y);
        hue*=mix(vec3(1.16,.762,.69),vec3(.827,1.042,1.06),h.x);
        hue=mix(hue,vec3(1.38,1.912,1.882),light);
        hue=mix(vec3(.92,.958,.964),hue,fine);
        float old=.39+tile*1.374+pits.g*.266+.292*damage;
        vec3 fired=hue*old*vec3(.74,.672,.757);
        vec3 pointing=vec3(.87,1.23,1.46)*(.51+.577*pits.g+.332*damage);
        float leak=clamp(.489+.64*age+.356*scrape,.559,1.132);
        diffuseColor.rgb*=mix(fired,pointing,joint)*leak;
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 surface=texture2D(normalMap,p*.367).xy-.5;
        vec2 lip=mortar*sign(at)*.771*(1.-smoothstep(.013,.046,freq));
        normal=normalize(tbn*vec3(surface*1.23+lip,1.));
      `)
  }
  return m
}

export function brickwork(g:Group){
  const m=kiln()
  for(const mesh of g.children){
    if(mesh instanceof Mesh&&mesh.material===redBrick)mesh.material=m
  }
}
