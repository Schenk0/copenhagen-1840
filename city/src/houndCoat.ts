import * as T from 'three'
import {random} from './geometry'

// Rest-space grain and ticking. Projecting the spots obliquely makes the
// left and right flanks distinct without a seam along the spine.
function markings(){
  const n=512, r=random(9382)
  const data=new Uint8Array(n*n*4)
  for(let i=0;i<n*n;i++){
    data[4*i]=r()*256
    data[4*i+2]=128
    data[4*i+3]=255
  }
  for(let k=0;k<1103;k++){
    const spot=k<540
    const radius=spot?1+9*r()**2:10+33*r()
    const strength=spot?.28+.72*r():r()-.5
    const x=r()*n, y=r()*n
    const w=radius*(.54+.69*r()),h=radius*(.71+.46*r())
    for(let i=Math.ceil(x-w);i<x+w;i++)for(let j=Math.ceil(y-h);j<y+h;j++){
      const d=((i-x)/w)**2+((j-y)/h)**2
      if(d>1)continue
      const offset=4*(((j+n)%n)*n+(i+n)%n)
      if(spot)data[offset+1]=Math.max(data[offset+1],strength*255*(1-d*d))
      else data[offset+2]=T.MathUtils.clamp(data[offset+2]+strength*112*(1-d)**2,0,255)
    }
  }
  const map=new T.DataTexture(data,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.anisotropy=4
  map.needsUpdate=true
  return map
}

const varyings=`
  varying vec3 houndRest;
  varying float houndSurface;
`
const colour=`
  vec3 p=houndRest;
  float t=floor(houndSurface+.5);
  vec2 uv=p.xy+p.z*vec2(.676,-.788);
  vec3 grain=texture2D(map,uv*2.76).rgb;
  float skin=grain.r-.5;
  float coarse=texture2D(map,uv*1.41).b-.5;
  float fine=texture2D(map,uv*12.67).b-.5;
  vec3 dye=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
  float gloss=.61;
  float nap=.0;
  float eye=.0;
  float metal=.0;
  vec2 bump=vec2(0.);
  if(t<1.5){
    float below=1.-smoothstep(.273,.373,p.y);
    float neck=smoothstep(.172,.302,p.x)*smoothstep(.342,.535,p.y);
    vec2 strand=vec2(uv.x,uv.y-.18*(p.x+.16)+.68*p.x*p.x);
    vec2 slant=vec2(uv.x+.417*uv.y,uv.y-.542*uv.x);
    strand=mix(strand,slant,neck);
    vec2 fibre=vec2(.336,4.2);
    float line=texture2D(map,strand*fibre).r;
    line=mix(line,texture2D(map,vec2(uv.y,uv.x-.14*p.y)*fibre).r,max(below,t))-.5;
    float noise=coarse*.067+fine*.018+line*.009+.009*(grain.b-.5);
    float back=length((p.xy-vec2(-.158,.512))*vec2(.845,1.))-.153-.077*p.z;
    float rump=length((p.xy-vec2(-.305,.439))*vec2(1.34,.88))-.086-.06*p.z;
    float shoulder=length((p.xy-vec2(.092,.482))*vec2(1.29,.94))-.096+.194*p.z;
    float tail=max(p.x+.278,.363-p.y);
    float head=.658*p.x+.752*p.y-.591;
    float eyeSocket=length(vec3(p.xy-vec2(.389,.634),abs(p.z)-.051));
    float jaw=length((p.xy-vec2(.498,.558))*vec2(1.,.76))-.051;
    float white=.005+.017*smoothstep(.411,.458,p.x)+.007*smoothstep(.661,.683,p.y);
    float blaze=max(abs(p.z+.004*sin(p.x*71.))-white,.316-p.x);
    float mask=min(head,min(blaze,jaw));
    float saddle=min(min(back,rump),min(shoulder,tail));
    float pigment=smoothstep(-.003,.003,max(mask,-saddle)+noise);
    float flecks=texture2D(map,uv*1.263+grain.bb*.011).g;
    float roan=clamp(flecks*1.42+grain.g*.68+fine*.27-.051,0.,.94);
    pigment=max(pigment,roan*(.76+.22*below+.23*smoothstep(.424,.481,p.x)));
    float ridge=smoothstep(.43,.612,p.y);
    vec3 liver=mix(vec3(.101,.043,.024),vec3(.053,.021,.011),ridge);
    liver*=.82+.42*smoothstep(.017,.041,eyeSocket)+.24*coarse;
    if(t<.5)dye*=mix(vec3(.692,.615,.512),liver,pigment);
    else dye*=vec3(.534,.598,.676);
    dye*=.94+.42*line+.144*skin+.234*coarse+.246*fine;
    float dust=1.-smoothstep(.011,.136,p.y+.043*coarse);
    dye=mix(dye,vec3(.158,.087,.043),.43*dust);
    gloss=.635-.066*pigment+.123*line+.092*coarse+.112*dust;
    nap=.112+.051*line;
    bump=vec2(.069*skin,.158*line+.078*fine);
  }else if(t==3.){
    gloss=.103;
    eye=1.;
  }else if(t==5.){
    metal=.81;
    gloss=.38+skin*.22;
    bump=vec2(skin*.106,fine*.179);
  }else{
    gloss=(t==2.?.367:.572)+.18*skin;
    dye*=.941+fine*.558+skin*.213;
    bump=vec2(skin*.16,.162*fine);
  }
  diffuseColor.rgb=max(vec3(.0006),dye);
`

export function houndCoat(){
  const map=markings()
  const m=new T.MeshStandardMaterial({map,normalMap:map,vertexColors:true,side:T.DoubleSide,
    userData:{actor:true,outdoors:true}})
  m.defines={...m.defines,USE_UV1:''}
  m.onBeforeCompile=shader=>{
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      houndSurface=floor(uv1.y*128.);
      houndRest=position;
    `)
    shader.fragmentShader=varyings+shader.fragmentShader
      .replace('#include <map_fragment>',colour)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=gloss;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metal;')
      .replace('#include <normal_fragment_maps>',`
        if(dot(bump,bump)>1e-8)normal=normalize(tbn*vec3(bump,1.));
      `)
      .replace('#include <opaque_fragment>',`
        float edge=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);
        outgoingLight+=nap*edge*(diffuseColor.rgb+vec3(.123))*1.93;
        outgoingLight+=eye*vec3(.108,.118,.139)*smoothstep(.23,.82,normal.y);
        #include <opaque_fragment>
      `)
  }
  return m
}
