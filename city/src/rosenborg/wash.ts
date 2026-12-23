import * as T from 'three'
import {texture} from '../surfaces'
import pigment from '../../assets/details/concrete_wall_003.webp'
import tooth from '../../assets/details/concrete_wall_003-n.webp'
import stain from '../../assets/details/rough_plaster_brick_04-h.jpg'
import face from '../../assets/details/red_bricks_04.webp'

// The ochre-red paint and dark ruled joints in the two early views of
// Rosenborg. The wash bridges the bond. Only the faces still show through.
export const redwash=new T.MeshStandardMaterial({map:texture(pigment,true),
  normalMap:texture(tooth),side:T.DoubleSide,roughness:.846,vertexColors:true})
redwash.onBeforeCompile=shader=>{
  shader.uniforms.pitting={value:texture(stain)}
  shader.uniforms.fired={value:texture(face,true)}
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    vec2 p=vec2(dot(position.xz,vec2(-normal.z,normal.x)),position.y);
    vMapUv=abs(normal.y)>.71?position.xz:p;
    vNormalMapUv=vMapUv*.387;
  `)
  shader.fragmentShader='uniform sampler2D pitting, fired;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=vMapUv;
      vec3 dust=texture2D(map,p*vec2(.311,.236)).rgb;
      float lime=texture2D(pitting,p*vec2(.64,.327)).r;
      float tide=texture2D(pitting,p*vec2(.216,.061)).r;
      float brick=texture2D(fired,p*.359).r;
      float stripe=texture2D(map,p*vec2(.57,.118)).r;
      vec2 joint=p/vec2(.286,.088)+.046*vec2(lime-.5,brick-.21);
      vec2 aa=clamp(fwidth(joint)*.51,.0001,.91);
      joint.x+=mod(floor(joint.y),2.)*.5;
      vec2 off=fract(joint+.5)-.5;
      vec2 edge=1.-smoothstep(vec2(.012,.036)-aa,vec2(.012,.036)+aa,abs(off));
      float ink=max(edge.x,edge.y)*smoothstep(.162,.651,.923-lime*.63);
      float wash=.693+dust.r*.346+lime*.108+brick*.582+.184*stripe+.07*tide;
      float blush=smoothstep(.472,.736,dust.r*.77+lime*.33+brick*.291);
      diffuseColor.rgb*=wash*(1.-ink*.45);
      diffuseColor.rgb+=blush*vec3(.055,.042,.026);
      diffuseColor.rgb*=1.-.264*(1.-smoothstep(.832,1.67+.75*tide,p.y));
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 wrinkle=texture2D(normalMap,vNormalMapUv).xy-.5;
      vec2 seam=sign(off)*edge*(1.-smoothstep(.015,.42,aa));
      normal=normalize(tbn*vec3(wrinkle*.76-.18*seam,1.));
    `)
}
