import * as T from 'three'
import { texture } from './surfaces'
import heads from '../assets/cast/faces.webp'
import irises from '../assets/cast/iris.webp'
import wool from '../assets/cast/poly_wool_herringbone.webp'
import linen from '../assets/cast/rough_linen.webp'
import hide from '../assets/cast/fabric_leather_02.webp'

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
    shader.vertexShader='varying float textile; varying vec4 cut;\n'+shader.vertexShader
      .replace('#include <uv_vertex>',`
        #include <uv_vertex>
        textile=floor(uv1.y*128./10.);
        cut=vec4(position,floor(uv1.x*32.));
      `)
    shader.fragmentShader=`
      varying float textile;
      varying vec4 cut;
      uniform sampler2D iris, linen, hide;
      // Preserve the mean thread colour once the weave is subpixel.
      float lineAt(float x,float width) {
        float aa=fwidth(x)*.63+.001;
        float d=abs(fract(x+.5)-.5);
        float mask=1.-smoothstep(width-aa,width+aa,d);
        return mix(mask,2.*width,smoothstep(.22,.71,aa));
      }
    `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float fade=smoothstep(.165,.486,vViewPosition.z);
        if(fade<1.&&fade<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
        float role=floor(textile+.5);
        vec2 st=vMapUv;
        vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
        float roughnessValue=.81;
        float steel=0.;
        vec2 thread=vec2(0.);
        float skin=0.;
        float nap=0.;
        float part=floor(cut.w+.5);
        // Keep dye variation and ingrained dust fixed to the unposed cut,
        // so the pattern stays in place through a step or a turn.
        vec2 wear=cut.xy+cut.z*vec2(.56,-.39);
        vec4 patina=texture2D(hide,wear*1.24+vec2(.762,.17));
        float fleck=clamp((patina.b-.341)*17.,-1.,1.);
        float dust=1.-smoothstep(.056,.398,cut.y+.053*fleck);

        if(role==4.){
          dye*=texture2D(map,st).rgb;
          dye*=vec3(1.,.945,.924);
          roughnessValue=.68;
          skin=1.;
        }else if(role==5.){
          roughnessValue=.68;
          skin=1.;
        }else if(role==6.){
          vec3 colour=texture2D(iris,st).rgb;
          dye*=colour*vec3(.804,.763,.712)+vec3(.006,.003,.001);
          roughnessValue=.19;
        }else if(role==7.){
          vec2 fibre=st*vec2(738.,2.8);
          float angle=6.28*fibre.x+.62*sin(fibre.y*8.6)+.27*sin(fibre.x*2.7);
          float comb=1.-smoothstep(.19,.52,fwidth(fibre.x));
          float strand=.68*sin(angle)+.35*sin(2.17*angle);
          dye*=.89+.084*cos(fibre.x*.75)*comb+comb*.37*strand;
          dye*=.92+.19*fleck;
          nap=.86;
          roughnessValue=.676+.056*strand*comb;
          thread.x=.17*comb*strand;
        }else if(role==3.){
          roughnessValue=.36;
          steel=.79;
        }else if(role==2.){
          vec4 leather=texture2D(hide,st*2.83+vec2(.57,.118));
          thread=(leather.rg-.5)*1.48;
          roughnessValue=clamp(.19+.767*leather.a+.105*dust,.31,.81);
          float ageing=clamp((leather.b-.341)*5.21+.215*fleck,-.47,.47);
          dye*=vec3(.825,.79,.78)+ageing*vec3(.96,1.08,1.18);
          dye=mix(dye,vec3(.124,.093,.062),dust*.153);
        }else if(role==0.||role==10.){
          vec3 fibre=texture2D(normalMap,st*3.3).rgb;
          float felt=1.-step(.5,abs(part-1.));
          thread=(fibre.rg-.5)*1.98;
          nap=1.;
          roughnessValue=.892-.066*felt+.024*fleck;
          dye*=clamp(.044+fibre.b*2.24+.104*fleck,.41,1.62);
          dye*=1.+felt*.331*fleck;
          if(role==10.){
            // Blue warp, madder weft and two narrow pale checks, after
            // the 1840 hvergarn dress at the National Museum.
            vec2 sett=st*vec2(18.,16.8);
            float a=lineAt(sett.x,.211);
            float b=lineAt(sett.y,.235);
            float light=max(lineAt(sett.x+.269,.029),lineAt(sett.y-.269,.027));
            float dark=max(lineAt(sett.x+.384,.036),lineAt(sett.y+.382,.034));
            dye*=mix(vec3(1.186,.929,.926),vec3(.326,.575,.942),.49*(a+b));
            dye*=1.-.56*dark;
            dye+=light*vec3(.077,.059,.044);
          }
          dye=mix(dye,vec3(.16,.117,.081),dust*.198);
        }else{
          vec3 weave=texture2D(linen,st*3.84).rgb;
          thread=(weave.rg-.5)*1.74;
          nap=.482;
          dye*=1.+.065*fleck;
          roughnessValue=.78;
          dye*=.37+weave.b*.99;
          if(role==8.){
            dye*=1.-.43*lineAt(st.x*37.,.08);
          }
          if(role==9.){
            vec2 tile=st*92.;
            dye*=.53+.29*lineAt(tile.x,.25)+.29*lineAt(tile.y,.25);
          }
          if(role==11.){
            float stripe=lineAt(st.x*31.,.204);
            float seam=lineAt(st.x*31.-.326,.023);
            dye*=mix(vec3(1.071),vec3(.23,.268,.287),stripe)*(1.-.57*seam);
          }
          if(role==12.){
            nap=.704;
            roughnessValue=.576+.047*fleck;
            thread*=.412;
            dye*=.968+.15*lineAt(st.x*107.,.066);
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
      .replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        // Grazing light picks up short wool fibres. Suppress the broad
        // dielectric glare on the face of the fabric, leaving a soft edge.
        float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.79);
        vec3 glint=mix(vec3(1.),vec3(.472+1.18*grazing),nap);
        reflectedLight.directSpecular*=glint;
        reflectedLight.indirectSpecular*=glint;
        reflectedLight.directDiffuse*=1.+.24*grazing*nap;
        reflectedLight.indirectDiffuse*=1.+.31*grazing*nap;
      `)
  }
  return mat
}
