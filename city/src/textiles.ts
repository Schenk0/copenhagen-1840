import * as T from 'three'
import { texture } from './surfaces'
import palms from '../assets/cast/palms.webp'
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
      palm:{value:texture(palms,true)},
      linen:{value:texture(linen)},
      hide:{value:texture(hide)},
    })
    shader.vertexShader='varying float textile; varying vec4 cut;\n'+shader.vertexShader
      .replace('#include <shadowmap_vertex>',`
        #include <shadowmap_vertex>
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
          // The coarser shadow silhouette can cross the posed cloth and
          // cheeks. Move the receiver just under half a sun-map texel.
          vDirectionalShadowCoord[0]+=directionalShadowMatrix[0]*vec4(shadowWorldNormal*.013,0.);
        #endif
      `)
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        if(floor(uv1.y*128./10.)==6.){
          // Light strikes the bulge of the cornea in front of the iris.
          vec2 pos=fract(uv*vec2(2.,1.));
          vec2 delta=pos-(pos.x<.5?.294:.706);
          vec3 cornea=normalize(vec3(delta*5.7,1.));
          objectNormal=normalize(mix(cornea,objectNormal,smoothstep(.096,.179,length(delta))));
        }
      `)
      .replace('#include <uv_vertex>',`
        #include <uv_vertex>
        textile=floor(uv1.y*128./10.);
        #ifdef USE_COLOR_ALPHA
          // A dyed piece may use another weave on the same pattern.
          if(color.a<.99)textile=floor(color.a*255.+.5);
        #endif
        cut=vec4(position,floor(uv1.x*32.));
      `)
    shader.fragmentShader=`
      varying float textile;
      varying vec4 cut;
      uniform sampler2D iris, linen, hide, palm;
      // Broken-up pores in the unposed face atlas. Fade out each scale
      // before it is small enough to sparkle as the head moves.
      vec3 grainAt(vec2 p){
        vec2 cell=floor(p);
        vec3 noise=fract(cell.xyx*vec3(.1031,.103,.0973));
        noise+=dot(noise,noise.yzx+33.33);
        vec3 seed=fract((noise.xxy+noise.yzz)*noise.zyx);
        vec2 dir=fract(p)-.5-(seed.xy-.5)*.64;
        float w=length(fwidth(p));
        float r=.044+.178*seed.x;
        float point=1.-smoothstep(r*.19,r+.05+w*.5,length(dir));
        return vec3(dir,seed.z)*point*(1.-smoothstep(.42,.93,w));
      }
      // Preserve the mean thread colour once the weave is subpixel.
      float lineAt(float x,float width) {
        float aa=fwidth(x)*.63+.001;
        float d=abs(fract(x+.5)-.5);
        float mask=1.-smoothstep(width-aa,width+aa,d);
        return mix(mask,2.*width,smoothstep(.22,.71,aa));
      }
    `+shader.fragmentShader
      .replace('#include <lights_physical_pars_fragment>',`
        #include <lights_physical_pars_fragment>
        // Approximate light spreading under the skin. Red travels further
        // across the terminator than green and blue. Retain local shadows.
        void portraitLight(const in IncidentLight light,const in vec3 point,const in vec3 n,
                           const in vec3 eye,const in vec3 coat,const in PhysicalMaterial mat,
                           inout ReflectedLight reflected){
          RE_Direct_Physical(light,point,n,eye,coat,mat,reflected);
          if(textile>=3.5&&textile<5.5){
            float d=dot(n,light.direction);
            vec3 spread=vec3(.301,.167,.101);
            vec3 diffuse=max(vec3(.0),(d+spread)/(1.+spread));
            reflected.directDiffuse+=.72*(diffuse-max(0.,d))*light.color*BRDF_Lambert(mat.diffuseColor);
          }
        }
        #undef RE_Direct
        #define RE_Direct portraitLight
      `)
      .replace('#include <map_fragment>',`
        float fade=smoothstep(.099,.311,vViewPosition.z);
        if(fade<1.&&fade<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
        float role=floor(textile+.5);
        vec2 st=vMapUv;
        vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
        float roughnessValue=.81;
        float steel=0.;
        vec2 thread=vec2(0.);
        float skinWrap=0.;
        float nap=0.;
        float part=floor(cut.w+.5);
        // Keep dye variation and ingrained dust fixed to the unposed cut,
        // so the pattern stays in place through a step or a turn.
        vec2 wear=cut.xy+cut.z*vec2(.56,-.39);
        vec4 patina=texture2D(hide,wear*1.24+vec2(.762,.17));
        float fleck=clamp((patina.b-.341)*17.,-1.,1.);
        float dust=1.-smoothstep(.056,.398,cut.y+.053*fleck);

        if(role==4.){
          // Atlas coordinates follow the same landmarks on every face.
          vec2 tile=fract(st*vec2(4.,2.));
          vec2 f=vec2(tile.x-.651,abs(tile.y-.502));
          float orbit=length((f-vec2(-.084,.051))*vec2(23.,29.));
          float bloom=length((f-vec2(-.023,.086))*vec2(14.,21.));
          float cheek=length((f-vec2(-.008,.076))*vec2(13.,24.));
          float nose=length(f*vec2(19.,33.));
          float ear=length((f-vec2(-.073,.203))*vec2(13.,23.));
          float lip=length((f-vec2(.105,0.))*vec2(28.,24.));
          float red=exp(-cheek*cheek)+.76*exp(-nose*nose)+1.2*exp(-ear*ear);
          float oil=1.043*exp(-lip*lip)+max(0.,1.-.81*nose);
          float warmth=.52*exp(-bloom*bloom);
          float shade=exp(-orbit*orbit);
          // Keep the pore and freckle patterns distinct across portraits.
          vec2 offset=floor(st*vec2(4.,2.))*vec2(17.37,31.71);
          vec3 grain=grainAt(tile*vec2(567.,1046.)+offset+.151*sin(tile.yx*642.));
          vec3 spots=grainAt(tile*vec2(91.,173.)+offset+.23*sin(tile.yx*113.));
          float specks=smoothstep(.332,.93,spots.z);
          float freckles=specks*red;
          dye=pow(dye,vec3(.784))*texture2D(map,st).rgb;
          dye*=vec3(.994,.972,.978)*(1.-.14*grain.z);
          if(st.x>.75&&st.y<.5)dye*=1.34;
          // Break up the flush over the cheekbones. The thinner skin at
          // the eye socket is cooler, with less reflected sky under the brow.
          dye*=1.+red*vec3(.037,-.167,-.121)+warmth*vec3(.044,-.121,-.086);
          dye*=1.+fleck*vec3(.034,.081,.099)-shade*vec3(.078,.082,.018);
          dye*=1.-freckles*vec3(.288,.461,.576);
          roughnessValue=clamp(.626+.126*grain.z+.046*fleck-.168*oil,.416,.762);
          thread=grain.xy*1.14+spots.xy*.216;
          skinWrap=.56+.62*red;
        }else if(role==5.){
          dye*=1.+.034*fleck;
          roughnessValue=.649;
          if(part>=19.){
            vec3 grain=grainAt(st*vec2(2940.,1370.)+.19*sin(st.yx*617.));
            vec3 skinTone=texture2D(palm,st).rgb;
            dye=pow(dye,vec3(.764))*skinTone*vec3(.921,.878,.862);
            if(st.x>.75&&st.y<.5)dye*=1.34;
            roughnessValue=.619+.141*grain.z;
            thread=grain.xy*.85;
          }
          skinWrap=.68;
        }else if(role==6.){
          vec3 colour=texture2D(iris,st).rgb;
          float grey=dot(colour,vec3(.219,.714,.067));
          vec3 tint=st.x<.5?vec3(.847,.939,.917):vec3(1.34,.957,.704);
          vec3 ring=mix(tint*grey,colour,.286)*1.291;
          vec3 white=vec3(.976,.926,.867)*grey*1.019;
          dye=mix(.584+.416*dye,vec3(1.),.21)*mix(ring,white,smoothstep(.13,.41,grey));
          roughnessValue=.207;
        }else if(role==7.){
          vec2 fibre=st*vec2(529.,3.7);
          // Keep a lock's broad wave after the finer hairs disappear.
          float width=fwidth(fibre.x);
          float sweep=.62*sin(fibre.y*8.6+cut.x*43.);
          float angle=6.28*fibre.x+sweep+.27*sin(fibre.x*2.7);
          float wave=cos(fibre.x*.75+sweep+cut.z*51.)*(1.-smoothstep(1.6,4.3,width));
          float strand=.68*sin(angle)*(1.-smoothstep(.19,.52,width))
                      +.35*sin(2.17*angle)*(1.-smoothstep(.087,.24,width));
          dye*=.91+.14*wave+.33*strand+.12*fleck;
          nap=.79;
          roughnessValue=.717-.057*wave+.078*strand;
          thread.x=.19*strand+.059*wave;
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
        }else if(role==0.||role==10.||role==13.){
          float felt=1.-step(.5,abs(part-1.));
          // Let the herringbone read across a coat at walking distance.
          // Hat felt retains its finer, more even surface.
          vec3 fibre=texture2D(normalMap,st*mix(2.12,3.3,felt)).rgb;
          float twill=clamp((fibre.b-.462)*mix(3.38,1.93,felt),-.39,.39);
          thread=(fibre.rg-.5)*mix(2.48,1.86,felt);
          nap=1.;
          roughnessValue=.911-.085*felt+.031*fleck-.084*twill;
          dye*=1.078+twill+mix(.158,.372,felt)*fleck;
          if(felt>.5){
            vec3 tufts=grainAt(st*vec2(589.,352.));
            thread+=tufts.xy*1.72;
            dye*=.924+.591*tufts.z;
          }
          if(role==13.){
            // Pairs of narrow pale threads on a wider dark warp stripe.
            // The skirt UVs follow the gathers down from the waistband.
            float warp=st.x*11.;
            float bar=lineAt(warp,.203);
            float pair=lineAt(warp+.136,.024)+lineAt(warp-.136,.024);
            dye*=1.162-.641*bar;
            dye+=pair*vec3(.114,.077,.046);
          }else if(role==10.){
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
          vec3 weave=texture2D(linen,st*2.69).rgb;
          thread=(weave.rg-.5)*2.09;
          nap=.482;
          dye*=1.024+.096*fleck+clamp((weave.b-.661)*2.18,-.24,.24);
          roughnessValue=.794+.039*fleck;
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
            roughnessValue=.659+.097*fleck;
            thread*=.678;
            dye*=.968+.15*lineAt(st.x*107.,.066);
          }
          if(role==14.){
            // A folded square crosses the shoulders on the bias.
            vec2 sett=vec2(st.x+st.y,st.x-st.y)*10.8;
            float over=lineAt(sett.x,.147)+lineAt(sett.y,.147);
            float pin=max(lineAt(sett.x+.303,.033),lineAt(sett.y+.303,.033));
            dye*=1.1-.384*over;
            dye+=pin*vec3(.122,.091,.058);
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
        totalEmissiveRadiance+=skinWrap*dye*vec3(.09,.043,.018)*(1.-max(0.,dot(normal,normalize(vViewPosition))));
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
        #if NUM_DIR_LIGHTS > 0
          if(role==7.){
            // A band of sunlight travels across the grain when a lock
            // turns, strongest where it crosses the half-vector at right angles.
            vec3 midway=normalize(normalize(vViewPosition)+directionalLights[0].direction);
            // The cotangent frame can shrink along a tightly curled lock.
            float slope=dot(tbn[1],midway)*inversesqrt(max(.001,dot(tbn[1],tbn[1])));
            float ribbon=exp(-slope*slope*19.)*smoothstep(.16,.88,dot(normal,midway));
            reflectedLight.directSpecular+=reflectedLight.directDiffuse*ribbon*vec3(.562,.531,.491);
          }
        #endif
        if(skinWrap>0.){
          reflectedLight.indirectDiffuse*=vec3(1.132,1.105,1.073);
          reflectedLight.directSpecular*=.76;
          reflectedLight.indirectSpecular*=.81;
        }
        if(role==6.){
          // Small reflection high on the cornea where the street opens
          // to the sky. Scale it by the light reaching the eyes.
          vec3 eyeDir=normalize(vViewPosition);
          vec3 opening=normalize(eyeDir+vec3(.218,.417,.91));
          float sky=dot(reflect(-eyeDir,normal),viewMatrix[1].xyz);
          float glimmer=pow(max(0.,dot(normal,opening)),192.)+.041*smoothstep(-.08,.67,sky);
          float light=dot(irradiance,vec3(.83));
          float nearEye=1.-smoothstep(1.63,5.74,vViewPosition.z);
          reflectedLight.indirectSpecular+=glimmer*nearEye*min(1.74,light*2.33)*vec3(.96,.979,1.);
          reflectedLight.directSpecular*=.29+.71*nearEye;
        }
      `)
  }
  return mat
}
