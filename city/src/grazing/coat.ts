import * as T from 'three'
import {texture} from '../surfaces'
import grain from '../../assets/grazing/grain.webp'
import type {Species} from './rig'

const fleece=[0xddd0b6,0xcac0ac,0xe4ddca,0xd7c2a1,0xb9afa0,0x897566,0xd6c6a9]
const markings=[0x75624f,0x4e3e32,0xad9682,0x65594e,0x59483c,0x352c28,0x80776d]
const cattle=[0x704128,0x57321f,0x8f5636,0x573f34,0x814934,0x261f1b,0x693520]
export function baseColour(species:Species,slot:number){
  return species==='cow'?cattle[slot]:species==='lamb'?0xe6dcc6:fleece[slot]
}

const varying=`
  varying vec3 hidePoint;
  varying vec2 hideTags;
`

// Project the coat before skinning. The larger locks follow the body
// geometry while the finer fibres break up the surface normals in sunlight.
const shade=`
  vec3 p=hidePoint;
  vec2 at=p.xy+vec2(.571,-.763)*p.z;
  float part=floor(hideTags.x*32.);
  float kind=floor(hideTags.y*128.);
  vec3 pigment=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
  vec3 field=texture2D(map,at*1.548+seed*.17).rgb-.5;
  float fibre=texture2D(map,at*4.815+field.rb*.0032).r-.5;
  float ridges=texture2D(map,at*10.611+field.gb*.0174).r-.5;
  float grain=texture2D(map,at*.571+seed*.07).b-.5;
  bool cattle=species>1.5;
  float fine=fibre+.53*ridges;
  float gloss=.713, nap=.0;
  vec2 bump=vec2(0.);
  if(kind<.5){
    float angle=smoothstep(.363,.597,p.x)*smoothstep(.339,.532,p.y);
    float legs=1.-smoothstep(.156,.337,p.y);
    vec2 fur=mix(vec2(at.x,at.y+.42*p.x*p.x),vec2(at.y,p.x+.43*p.z+.058*sin(21.*p.y)),legs+.67*angle);
    float hair=texture2D(map,fur*vec2(.642,2.127)+vec2(.011*grain)).g-.5;
    float smudge=.039*field.b+.016*fibre+.007*hair;
    float fleece=(cattle||part==1.)?.0:(1.-smoothstep(.515,.551,p.x+smudge))*smoothstep(.251,.319,p.y+smudge);
    float face=smoothstep(.612,.758,p.x);
    float side=abs(p.z+.016*field.b+.006*fibre);
    vec3 hide=hairColour;
    if(cattle){
      float crown=length((p.xy-vec2(.71,.64))*vec2(.86,1.))-.071;
      float blaze=max(.609-p.x,max(side-.014,min(crown,p.y-.617)));
      float socks=.077+.024*seed+.183*grain;
      // The light underside reaches unequally up each flank. Let the
      // coat grain break its edge into patches at the hip and shoulder.
      float hip=p.x+.132+(seed-.65)*.59+.42*p.z+.21*(p.y-.4);
      float flank=p.y-.266-.28*max(0.,1.-5.73*abs(hip))-.064*p.z+.151*grain;
      float piedMask=min(min(blaze,p.y-socks),flank)+smudge+.036*grain;
      float piebald=1.-smoothstep(-.008,.003,piedMask);
      if(seed<.48||seed>.92)piebald*=face*.51;
      else piebald*=.892;
      hide=mix(hide,vec3(.692,.613,.504),piebald);
      hide*=.734+.317*smoothstep(.179,.46,p.y)+.214*grain+.178*field.b;
      hide=mix(hide,vec3(.492,.378,.251),.62*smoothstep(.777,.809,p.x));
    }else{
      float cheek=.24*face+smoothstep(.471,.577,p.x)*(field.b+.531*hair);
      hide*=1.+cheek+.31*grain;
      float blaze=.015+.027*seed+.016*grain-side;
      float white=smoothstep(-.008,.003,blaze)*smoothstep(.643,.69,p.x);
      float muzzle=smoothstep(.747,.782,p.x+smudge)*.476;
      hide=mix(hide,vec3(.597,.497,.381),max(white*(.76-.483*seed),muzzle));
      vec3 wool=woolColour*(.951+.657*field.r+.232*field.b+.416*fibre+.39*ridges);
      float dirt=1.-smoothstep(.243,.538,p.y+.061*grain-.013*field.r);
      wool*=vec3(1.)-dirt*vec3(.3,.332,.382);
      hide=mix(hide,wool,fleece);
    }
    float socket=length(vec3(p.xy-vec2(.696,.604),abs(p.z)-.067));
    hide*=.356+.644*smoothstep(.016,.043,socket);
    pigment*=hide*(1.+.391*hair+.229*field.b+.159*fine);
    nap=.092+.164*fleece;
    gloss=.641+.172*fleece+.109*hair+.114*fine;
    bump=vec2((.069+.37*fleece)*fine,.139*hair+.473*fleece*field.r);
  }else if(kind==3.){
    gloss=.133;
  }else{
    gloss=(kind==4.?.267:kind==2.?.41:.581)+.177*fine;
    pigment*=1.+.142*field.b+.234*fibre;
    bump=vec2(.133*fine,.08*field.g);
  }
  diffuseColor.rgb=max(vec3(.002),pigment);
`

export function coat(){
  const map=texture(grain)
  const woolColour={value:new T.Color()},hairColour={value:new T.Color()}
  const seed={value:0},species={value:0}
  const material=new T.MeshStandardMaterial({map,normalMap:map,vertexColors:true,
    side:T.DoubleSide,userData:{actor:true,outdoors:true}})
  material.defines={...material.defines,USE_UV1:''}
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{woolColour,hairColour,seed,species})
    shader.vertexShader=varying+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      hidePoint=position;
      hideTags=uv1;
    `)
    shader.fragmentShader=varying+`
      uniform vec3 woolColour, hairColour;
      uniform float seed, species;
    `+shader.fragmentShader
      .replace('#include <map_fragment>',shade)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=gloss;')
      .replace('#include <normal_fragment_maps>',`
        if(dot(bump,bump)>1e-8)normal=normalize(tbn*vec3(bump,1.));
      `)
      .replace('#include <opaque_fragment>',`
        float fuzz=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.77);
        outgoingLight+=nap*fuzz*(diffuseColor.rgb+vec3(.086))*1.59;
        if(kind==3.)outgoingLight+=vec3(.113,.131,.15)*smoothstep(.21,.89,normal.y);
        #include <opaque_fragment>
      `)
  }
  function dye(kind:Species,colour:number){
    const slot=colour%fleece.length
    species.value=kind==='cow'?2:kind==='lamb'?1:0
    seed.value=(slot*.557+.169)%1
    woolColour.value.setHex(baseColour(kind,slot))
    hairColour.value.setHex(kind==='cow'?cattle[slot]:markings[slot])
  }
  return {material,dye}
}
