import * as T from 'three'
import { texture } from './surfaces'
import heads from '../assets/cast/faces.webp'
import irises from '../assets/cast/iris.webp'
import wool from '../assets/cast/poly_wool_herringbone.webp'
import linen from '../assets/cast/rough_linen.webp'
import hide from '../assets/cast/brown_leather.webp'

/** One shaded surface per outfit, including eyes, hair, cloth, horn and leather.
 * Codes in UV1 match sewing.py. The fibre maps pack normal XY and luma together. */
export function textiles() {
  const mat=new T.MeshStandardMaterial({
    map:texture(heads,true),normalMap:texture(wool),
    vertexColors:true,side:T.DoubleSide,userData:{actor:true}
  })
  mat.defines={...mat.defines,USE_UV1:''}
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      iris:{value:texture(irises,true)},
      linen:{value:texture(linen)},
      hide:{value:texture(hide)},
    })
    shader.vertexShader='varying float textile;\n'+shader.vertexShader
      .replace('#include <uv_vertex>',`
        #include <uv_vertex>
        textile=floor(uv1.y*128./10.);
      `)
    shader.fragmentShader='varying float textile; uniform sampler2D iris, linen, hide;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float fade=smoothstep(.24,.643,vViewPosition.z);
        if(fade<1.&&fade<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
        float role=floor(textile+.5);
        vec2 st=vMapUv;
        vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
        float roughnessValue=.81;
        float steel=0.;
        vec2 thread=vec2(0.);
        float skin=0.;
        if(role==4.){
          dye*=texture2D(map,st).rgb;
          roughnessValue=.61;
          skin=1.;
        }else if(role==5.){
          roughnessValue=.68;
          skin=1.;
        }else if(role==6.){
          dye*=texture2D(iris,st).rgb*.82;
          roughnessValue=.19;
        }else if(role==7.){
          vec2 fibre=st*vec2(174.,2.8);
          float angle=6.28*fibre.x+.62*sin(fibre.y*8.6)+.27*sin(fibre.x*2.7);
          float comb=1.-smoothstep(.19,.52,fwidth(fibre.x));
          float strand=.68*sin(angle)+.35*sin(2.17*angle);
          dye*=.84+.21*cos(fibre.x*.75)+comb*.37*strand;
          roughnessValue=.53+.081*strand*comb;
          thread.x=.17*comb*strand;
        }else if(role==3.){
          roughnessValue=.36;
          steel=.79;
        }else if(role==2.){
          vec3 leather=texture2D(hide,st*3.1).rgb;
          thread=(leather.rg-.5)*.81;
          roughnessValue=.53-leather.b*.23;
          dye*=.54+1.15*leather.b;
        }else if(role==0.){
          vec3 fibre=texture2D(normalMap,st*3.3).rgb;
          thread=(fibre.rg-.5)*1.13;
          roughnessValue=.84;
          dye*=.47+fibre.b*1.41;
        }else{
          vec3 weave=texture2D(linen,st*3.84).rgb;
          thread=(weave.rg-.5)*.84;
          roughnessValue=.78;
          dye*=.37+weave.b*.99;
          if(role==8.){
            float thread=fract(st.x*37.);
            dye*=.57+.43*step(.16,thread);
          }
          if(role==9.){
            vec2 tile=fract(st*92.);
            dye*=.53+.29*step(.5,tile.x)+.29*step(.5,tile.y);
          }
        }
        diffuseColor.rgb=dye;
      `)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughnessValue;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=steel;')
      .replace('#include <normal_fragment_maps>',`
        if(dot(thread,thread)>1e-8)normal=normalize(tbn*vec3(thread,1.));
      `)
      .replace('#include <emissivemap_fragment>',`
        // A little warm wrap in the thin, backlit edge of the ear and cheek.
        totalEmissiveRadiance+=skin*dye*vec3(.09,.043,.018)*(1.-max(0.,dot(normal,normalize(vViewPosition))));
      `)
  }
  return mat
}
