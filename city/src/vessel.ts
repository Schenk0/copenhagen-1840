import * as T from 'three'
import {texture} from './surfaces'
import boards from '../assets/havn/wood_planks_grey.webp'
import knots from '../assets/havn/wood_planks_grey-n.webp'
import splits from '../assets/havn/weathered_planks.webp'
import grain from '../assets/havn/weathered_planks-n.webp'
import linen from '../assets/cast/rough_linen.webp'
import sand from '../assets/stone/stony_dirt_path-h.jpg'

// Keep the grain fixed to the hull as it rocks. The second UV set marks
// the construction materials in boats.py. Instance colour is the trim.
export function shipwright(tide:{value:number}){
  const m=new T.MeshStandardMaterial({map:texture(boards,true),normalMap:texture(knots),
    vertexColors:true,side:T.DoubleSide,roughness:.7})
  m.defines={...m.defines,USE_UV1:''}
  const join='varying float part; varying vec3 plank,paint;\n'
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      pine:{value:texture(splits,true)},knot:{value:texture(grain)},
      sailcloth:{value:texture(linen)},grit:{value:texture(sand)},tide
    })
    shader.vertexShader=join+'uniform float tide;\n'+shader.vertexShader
      .replace('#include <color_vertex>',`
        vColor=vec4(color.rgb,1.);
        paint=vec3(.69,.48,.225);
        #ifdef USE_INSTANCING_COLOR
          paint=instanceColor.rgb;
        #endif
        part=floor(uv1.y*128.);
        plank=position;
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        if(part==6.||part==10.){
          float billow=clamp(uv1.x-.016,0.,1.);
          float t=tide+dot(plank,vec3(.85,-.43,.67));
          transformed.z+=billow*(.091*sin(t*2.42)+.022*sin(t*6.86+plank.y));
          transformed.y+=billow*.034*sin(t*4.01+plank.x);
        }
      `)
    shader.fragmentShader=join+'uniform sampler2D pine,knot,sailcloth,grit;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float id=floor(part+.5);
        vec2 st=vMapUv;
        vec2 detail=plank.xy+vec2(.384,.769)*plank.z;
        float flecks=texture2D(grit,detail*2.81).r-.5;
        float patches=texture2D(grit,detail*.517).r-.5;
        vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
        float polish=.693, metal=0.;
        vec2 bumps=vec2(0.);
        float soak=1.-smoothstep(.007,.114,plank.y+.053*patches+.038*flecks);
        if(id<=3.||id==9.){
          vec2 uv0=st*vec2(.594,.363)+vec2(.043,.235);
          vec2 uv1=uv0*vec2(1.71,1.21)+vec2(.481,.141);
          vec3 a=texture2D(map,uv0).rgb;
          vec3 b=texture2D(pine,uv1).rgb;
          bumps=(texture2D(normalMap,uv0).xy-.5)*.81+(texture2D(knot,uv1).xy-.5)*.46;
          vec3 wood=.335+dot(a,vec3(1.29,1.63,.37))+b*vec3(3.43,4.52,5.91);
          if(id==1.){
            float decay=smoothstep(.15,.43,patches+.49*flecks+b.g*.33);
            dye=mix(paint*dye.g*3.35,dye*vec3(.37,.445,.517),decay);
            bumps*=.57;
            polish=.421;
          }
          if(id==0.||id==2.){
            dye*=.65+paint*.381+vec3(.115,.113,.095);
            polish=.469;
          }
          dye*=wood;
        }else if(id==4.){
          polish=.432;metal=.706;
          bumps=.61*vec2(flecks,patches);
        }else if(id==5.||id==7.){
          vec3 twist=texture2D(sailcloth,st*4.12).rgb;
          float rope=(st.x*.95-st.y*.441)*111.;
          float helix=cos(6.283*rope)*(1.-smoothstep(.28,.65,fwidth(rope)));
          dye*=.54+.892*twist.g+.143*helix;
          bumps=(twist.xy-.5)*.91+.2*helix;
          polish=.897;
        }else if(id==6.||id==10.){
          vec3 flax=texture2D(sailcloth,st*3.).rgb;
          float cut=st.x/.563;
          float edge=1.-smoothstep(.011,.013+fwidth(cut),abs(fract(cut+.5)-.5));
          dye*=.804+.417*flax.g-.161*edge;
          bumps=vec2(.073*edge,0.)+(flax.xy-.5)*.47;
          polish=.863;
        }else{
          bumps=vec2(flecks,patches)*1.31;
          polish=.917;
        }
        diffuseColor.rgb=dye*(1.+.42*patches+.71*flecks)*mix(vec3(1.),vec3(.58,.631,.482),soak);
      `)
      // Transmitted morning light is confined to the canvas. A ferry,
      // moored coaster and vessel under way use the same material.
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if(abs(part-6.)<.5){
          vec3 sunlight=mat3(viewMatrix)*normalize(vec3(85.,81.,34.));
          float through=max(0.,-dot(normal,sunlight));
          totalEmissiveRadiance+=diffuseColor.rgb*vec3(.675,.51,.348)*(.134+through);
        }`)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=polish-.26*soak+.124*flecks;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metal;')
      .replace('#include <normal_fragment_maps>','normal=normalize(tbn*vec3(bumps,1.));')
  }
  return m
}
