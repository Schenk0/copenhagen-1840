import * as T from 'three'
import {texture} from './surfaces'
import oak from '../assets/details/weathered_brown_planks.webp'
import ridges from '../assets/details/weathered_brown_planks-n.webp'
import trunk from '../assets/details/jolcham_oak_bark_01.webp'
import barkN from '../assets/details/jolcham_oak_bark_01-n.webp'
import linen from '../assets/cast/rough_linen.webp'
import hide from '../assets/cast/brown_leather.webp'
import ashlar from '../assets/details/rough_plaster_brick_04.webp'
import pits from '../assets/details/rough_plaster_brick_04-n.webp'
import earth from '../assets/stone/stony_dirt_path-h.jpg'

// Material codes live in UV1 on the Blender meshes. Keep unlike materials
// in the same instanced draw, e.g. a metal hoop around a basket of carrots.
// The ledger already reaches WebGL 2's 16 fragment texture units.
// Højbro needs dressed stone but no bark, so share that pair of samplers.
export function wares(extra?:T.Texture|'ashlar'){
  const stone=extra==='ashlar'
  const pages=stone?undefined:extra
  const m=new T.MeshStandardMaterial({map:texture(oak,true),normalMap:texture(ridges),vertexColors:true,side:T.DoubleSide})
  m.defines={...m.defines,USE_UV1:''}
  if(pages)m.defines.DAYBOOK=1
  const varying='varying float article; varying vec3 localPos;\n'
  m.onBeforeCompile=shader=>{
    if(pages)shader.uniforms.pages={value:pages}
    Object.assign(shader.uniforms,{
      surface:{value:texture(stone?ashlar:trunk,true)},relief:{value:texture(stone?pits:barkN)},
      leather:{value:texture(hide)},cloth:{value:texture(linen)},grit:{value:texture(earth)}
    })
    shader.vertexShader=varying+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      article=floor(uv1.y*128.);
      localPos=position;
      // Use metres on the sculpted stonework. The bevels and the end
      // faces of turned models can have no width in the workshop UVs.
      if(article==32.)vNormalMapUv=(position.xy+vec2(.91,.34)*position.z)*.582;
    `)
    shader.fragmentShader=(pages?'uniform sampler2D pages;\n':'')+varying+'uniform sampler2D surface,relief,cloth,grit,leather;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        float id=floor(article+.5);
        vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
        float polish=.68;
        float metal=0.;
        vec2 bumps=vec2(0.);
        vec2 noiseAt=localPos.xy+vec2(.376,.651)*localPos.z;
        float mottling=texture2D(grit,noiseAt*2.6).r;
        float faint=texture2D(grit,noiseAt*8.01).r-.5;
        float wear=mottling-.497;
        dye*=.97+wear*.59+faint*.62;
        if(id==0.||id==17.||id==21.||id==22.||id==24.){
          vec2 uv0=st*vec2(.426,.81)+vec2(.341,.23);
          if(id==24.)uv0=vec2(st.y*.386+.16*dye.r,.014+st.x*.091);
          if(id==22.)uv0=st.yx*vec2(.81,.344)+vec2(.056,.0763);
          if(id==21.)uv0.y=st.y*.323+.082;
          vec3 grain=texture2D(map,uv0).rgb;
          dye*=.34+grain*vec3(3.84,5.1,7.6);
          bumps=(texture2D(normalMap,uv0).xy-.5)*1.56;
          if(id==24.){
            dye*=vec3(1.307,1.584,1.843);
            bumps=bumps.yx;
          }
          if(id==17.){
            float rings=length(st*vec2(.81,1.1))*640.+faint*2.;
            dye*=.884+.113*sin(rings);
          }
        }else if(id==31.){
          // Oil paint follows the timber grain. Scuffs let the warm wood
          // show through where the brush coat has worn away.
          vec2 uv0=vec2(localPos.x+.61*localPos.z,localPos.y)*vec2(.34,.673);
          vec3 grain=texture2D(map,uv0).rgb;
          vec2 fibre=texture2D(normalMap,uv0).xy-.5;
          float scuff=smoothstep(.71,.848,mottling+1.23*fibre.y+.373*faint);
          dye*=.807+grain*1.553;
          dye=mix(dye,grain*vec3(1.47,1.23,.846),.48*scuff);
          polish=.534+.26*scuff+.113*wear;
          bumps=fibre*(.616+scuff);
        }else if(id==16.){
          vec2 v=st*1.63;
          dye*=vec3(.39)+texture2D(surface,v).rgb*vec3(4.,4.7,6.1);
          bumps=(texture2D(relief,v).xy-.5)*2.;
          polish=.91;
        }else if(id==26.){
          // A stake is alternately covered and revealed on successive rows.
          vec2 weaveCell=st*vec2(38.,114.);
          vec2 q=fract(weaveCell)-.5;
          float order=mod(floor(weaveCell.x)+floor(weaveCell.y),2.);
          bool over=order>.5&&abs(q.x)<.118;
          float slope=over?q.x*4.48:q.y*1.61;
          float knot=cos(3.141593*slope);
          float detail=1.-smoothstep(.31,1.,length(fwidth(weaveCell)));
          float shade=over?.811:.79+.087*cos(11.34*floor(weaveCell.y));
          dye*=mix(.805,shade+.193*knot+.132*wear,detail);
          bumps=detail*(over?vec2(slope,0.):vec2(.262*sin(3.141593*q.x),slope));
          polish=.624;
        }else if(id==27.){
          dye*=1.067+.19*wear+.07*sin(st.x*1347.+wear);
          bumps=vec2(wear,faint)*.19;
          polish=.652;
        }else if(id==1.){
          vec3 weave=texture2D(cloth,st*4.).rgb;
          dye*=.671+.68*weave.b;
          bumps=weave.xy-.5;
        }else if(id==2.){
          float rib=abs(fract(st.x*134.)-.5);
          dye*=1.+.161*step(.421,rib);
          bumps=vec2(faint*.53,wear*.42);
          polish=.53;
        }else if(id==3.||id==5.||id==13.){
          dye*=1.+faint*.934;
          bumps=vec2(faint*.46,wear*.81);
          polish=id==3.?.63:.45;
        }else if(id==4.){
          float fleck=smoothstep(.55,.849,mottling+.21*faint);
          dye=mix(dye,vec3(.63,.399,.222),fleck*.41);
          polish=.383+.12*faint;
          bumps=vec2(faint,wear);
        }else if(id==6.||id==7.){
          metal=id==6.?.67:.891;
          polish=(id==7.?.291:.468)+.23*faint+.24*wear;
          dye*=1.17+.59*faint;
          bumps=vec2(.33*wear,.56*faint);
        }else if(id==8.||id==12.){
          polish=id==8.?.225:.124;
          dye*=.94+.34*faint;
          metal=id==8.?.01:.22;
        }else if(id==9.||id==18.){
          vec3 fibre=texture2D(cloth,st*3.).rgb;
          dye*=.47+fibre.b*.91;
          if(id==18.)dye*=1.-.52*step(.816,fract(st.x*11.+.014*wear));
          bumps=(fibre.xy-.5)*1.41;
          polish=.904;
        }else if(id==19.){
          vec3 hide=texture2D(leather,st*3.).rgb;
          dye*=.52+hide.b*1.16;
          bumps=(hide.xy-.5)*1.3;
          polish=.441+.13*wear;
        }else if(id==20.){
          vec3 enamel=texture2D(cloth,st*1.6).rgb;
          dye*=.848+enamel.b*.36;
          bumps=(enamel.xy-.5)*.389;
          polish=.336+.093*faint;
        }else if(id==28.||id==29.||id==30.){
          // Low sheen on the fins, glossy mucus on the skin. Russet
          // flecks cluster over the darker part of a cod's back.
          float specks=texture2D(grit,noiseAt*13.).r;
          float dapple=smoothstep(.521,.604,specks+.33*wear);
          if(id==28.){
            dye*=mix(vec3(1.),vec3(.536,.391,.282),dapple*smoothstep(-.037,.005,localPos.y));
          }
          dye*=1.+.26*specks;
          polish=.14+.083*faint+(id==30.?.182:.0);
          metal=id==29.?.011:.106;
          bumps=vec2(faint,wear)*.166;
        }else if(id==10.){
          vec2 scale=st*vec2(193.,148.);
          scale.x+=.5*mod(floor(scale.y),2.);
          vec2 q=fract(scale)-.5;
          float shimmer=1.-smoothstep(.26,.64,length(q));
          dye*=.69+.67*shimmer;
          bumps=q*.28;
          polish=.205+faint*.16;
          metal=.341;
        }else if(id==32.){
          vec3 grain=texture2D(surface,vNormalMapUv).rgb;
          float wearLine=texture2D(surface,vNormalMapUv*vec2(1.76,.341)).r;
          dye*=.31+grain*vec3(2.42,3.21,4.38)+.39*wearLine;
          bumps=(texture2D(relief,vNormalMapUv).xy-.5)*1.48;
          polish=.78+.39*faint;
        }else if(id==23.){
          dye*=.926+.136*texture2D(grit,noiseAt*1.126).r;
          bumps=vec2(wear,faint)*.48;
          polish=.792;
        #ifdef DAYBOOK
        }else if(id==25.){
          dye*=texture2D(pages,st).rgb;
          polish=.863;
          bumps=vec2(wear,faint)*.23;
        #endif
        }else if(id==15.){
          float crust=smoothstep(.411,.584,mottling);
          dye*=.77+.53*crust;
          bumps=vec2(wear,faint)*1.33;
          polish=.83;
        }
        diffuseColor.rgb=dye;
      `)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=polish;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metal;')
      .replace('#include <normal_fragment_maps>','if(dot(bumps,bumps)>1e-8)normal=normalize(tbn*vec3(bumps,1.));')
  }
  return m
}

// A moving prop must reject the street's stationary history, including
// very thin features like goose quills and wheel spokes.
export const carried=wares()
carried.userData.actor=true
