import * as T from 'three'
import {random} from './geometry'
import {texture} from './surfaces'
import hide from '../assets/cast/brown_leather.webp'
import skin from '../assets/details/rough_plaster_brick_04-h.jpg'

// Mipmapped directional fibres. Keep the two grain directions independent
// so stretching along the neck does not repeat the hair on the flanks.
function fibres(){
  const n=512
  const r=random(173481)
  const data=new Uint8Array(n*n*4)
  for(let i=0;i<n*n;i++){
    data[i*4+2]=Math.floor(256*r())
    data[i*4+3]=255
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let a=0,b=0
    for(let i=-6;i<=6;i++){
      const w=7-Math.abs(i)
      a+=(data[4*(y*n+(x+i+n)%n)+2]-128)*w
      b+=(data[4*(((y+i+241)%n)*n+(x+113)%n)+2]-128)*w
    }
    const offset=4*(y*n+x)
    data[offset]=T.MathUtils.clamp(128+a/20,0,255)
    data[offset+1]=T.MathUtils.clamp(128+b/20,0,255)
  }
  const m=new T.DataTexture(data,n,n)
  m.wrapS=m.wrapT=T.RepeatWrapping
  m.generateMipmaps=true
  m.anisotropy=6
  m.minFilter=T.LinearMipMapLinearFilter
  m.magFilter=T.LinearFilter
  m.needsUpdate=true
  return m
}
const fibre=fibres()

const varyings=`
  varying float part;
  varying vec3 localPos;
`

const coat=`
  vec3 p=localPos;
  float t=floor(part+.5);
  vec2 st=vMapUv;
  vec3 colour=sRGBTransferEOTF(vec4(vColor.rgb,1.)).rgb;
  float polish=.68;
  float steel=0.;
  float nap=0.;
  float eyelight=0.;
  vec2 uv0=p.xy+vec2(.433,-.618)*p.z;
  vec2 shadeAt=uv0+vec2(.22,-.131);
  vec3 grain=texture2D(map,st*4.3).rgb;
  float dirt=texture2D(stains,shadeAt*4.1).r-.51;
  float detail=texture2D(stains,shadeAt*.74).r-.47;
  float speck=texture2D(filaments,uv0*3.13).b-.5;
  vec2 bumps=vec2(0.);
  if(t==0.){
    float head=smoothstep(.864,1.14,p.x);
    float neck=smoothstep(.312,.824,p.x)*(1.-head)*smoothstep(1.13,1.414,p.y);
    float leg=1.-smoothstep(.592,.969,p.y);
    vec2 stria=uv0*vec2(1.561,3.892);
    stria.y+=p.x*(p.x-.53)*.539;
    vec2 strand=vec2(uv0.x*.641-uv0.y*.641,uv0.y*.641+uv0.x*.641);
    float tangent=texture2D(filaments,stria).r;
    tangent=mix(tangent,texture2D(filaments,vec2(p.x*4.832+p.z*2.881,p.y*1.418)).g,leg);
    tangent=mix(tangent,texture2D(filaments,vec2(.81*uv0.x+.42*uv0.y,uv0.y-.514*uv0.x)*vec2(1.54,4.2)).r,neck);
    tangent=mix(tangent,texture2D(filaments,strand*vec2(1.533,5.51)).r,head);
    float line=tangent-.5;
    float grey=step(2.5,breed.x);
    // Keep eyes, muzzle and lower legs dark on bay horses. The piebald
    // markings and stockings stay bound to the mesh through every pose.
    float soft=smoothstep(.009,.122,colour.r);
    float nose=smoothstep(.332,.546,.5*(p.x-1.029)-.866*(p.y-1.688))*head;
    vec3 dye=mix(colour,colour*coatDye,soft);
    dye=mix(dye,colour, .647*nose);
    float freckles=texture2D(stains,uv0*1.7).r;
    float daub=smoothstep(.451,.75,freckles+.11*detail+.07*dirt);
    if(grey>.5){
      float areas=soft*.71+.29*smoothstep(.59,1.12,p.y);
      vec3 silver=vec3(.58,.54,.49)*smoothstep(.01,.173,colour.r);
      dye=mix(dye,silver*(.71+.439*daub+.8*detail),areas*(1.-nose));
    }
    if(breed.w>.5){
      // Lundbye's flaxen riding horse and Gebauer's pale Springer.
      vec3 pale=breed.w==1.?vec3(.524,.317,.123):vec3(.621,.601,.541);
      float depth=smoothstep(.007,.219,colour.r);
      float area=clamp(soft+.43*smoothstep(.47,1.3,p.y),0.,1.);
      float dapples=.87+.238*daub+.77*detail;
      dye=mix(colour,pale*(.206+.724*depth)*dapples,area*(1.-nose));
    }
    float light=breed.x==1.?1.:0.;
    float left=step(0.,p.z);
    float front=step(0.,p.x);
    float pale=left*light+front*(1.-left)*(breed.x==3.?1.:0.);
    float sock=.0;
    if(breed.y>.5)sock=(1.-smoothstep(.282,.304,p.y+detail*.089+dirt*.056+left*.062+front*.067))*pale;
    float nasal=(p.x-1.029)*.866+(p.y-1.688)*.5;
    float blaze=.0;
    if(head>.0&&breed.z>.1){
      float wiggle=.0051*sin(p.y*38.)+.008*dirt;
      float star=length(vec2(p.z-wiggle,(p.y-1.655)*.741));
      float taper=.006+.005*step(1.59,p.y)+.015*smoothstep(1.58,1.72,p.y);
      float stripe=abs(p.z+.0093*sin(p.y*21.)+wiggle);
      blaze=max(1.-smoothstep(.031,.035,star+detail*.024),breed.z>1.5?1.-smoothstep(taper,taper+.005,stripe):0.);
      blaze*=head*smoothstep(.052,.098,nasal)*smoothstep(1.227,1.357,p.y);
    }
    vec3 white=vec3(.63,.562,.493)*smoothstep(.001,.019,colour.r*1.76);
    colour=mix(dye,white,max(sock,blaze)*.926);
    colour*=.85+.097*daub+.38*detail+.295*dirt+.527*line+.117*speck;
    float road=1.-smoothstep(.094,.32,p.y);
    colour=mix(colour,vec3(.102,.063,.029),road*clamp(.17+.16*dirt,.07,.29));
    polish=.612+.074*line+.144*dirt+.112*detail+.157*road;
    bumps=vec2(.057*dirt+.116*speck,.048*detail+.218*line);
    nap=.116+.19*line;
  }else if(t==1.){
    colour*=.89+dirt*.62;
    bumps=vec2(.089*speck,.161*dirt);
    polish=.652+dirt*.141;
  }else if(t==2.){
    colour*=1.23;
    polish=.094;
    eyelight=1.;
  }else if(t==4.||t==5.||t==13.||t==14.){
    float striation=texture2D(filaments,vec2(st.x*.256,st.y*.83)).g;
    float depth=st.x+.009*cos(16.*st.y);
    float aa=fwidth(depth);
    float streak=sin(depth*139.)*(1.-smoothstep(.007,.022,aa))
      +cos(depth*362.)*(1.-smoothstep(.002,.009,aa));
    if(t==5.){
      float e=min(st.x,1.-st.x);
      float fray=e-.061+.34*(striation-.5)+.063*streak-.223*smoothstep(.55,1.,st.y);
      if(fray<.0)discard;
    }
    if(t==13.)colour=mix(colour,vec3(.43,.39,.33),breed.y>.5&&p.z>0.?.78:0.);
    colour*=.92+.19*streak+.81*(striation-.45)+.59*dirt;
    if(breed.x==2.)colour*=vec3(2.26,1.434,1.118);
    if(breed.w>.5&&t!=14.){
      vec3 flax=breed.w==1.?vec3(.612,.471,.304):vec3(.516,.488,.451);
      if(t==13.)flax*=.132;
      float root=1.-smoothstep(.014,.49,st.y);
      colour=flax*(.611+.083*streak+.308*striation+.526*dirt-.19*root);
    }
    polish=.645+.121*(striation-.5)+.041*streak;
    bumps=vec2(streak*.089,.145*(striation-.5));
    nap=.1;
  }else if(t==7.){
    colour*=.82+.74*dirt+.32*speck;
    polish=.496+.194*dirt;
    bumps=vec2(.173*speck,.247*detail);
  }else if(t==8.||t==9.){
    colour*=.64+grain.b*.917+.27*dirt;
    bumps=(grain.rg-.5)*1.21;
    polish=.396+.154*dirt+.17*grain.b;
  }else if(t==10.||t==11.){
    colour*=1.074+.624*dirt+.48*detail;
    steel=t==10.?.87:.74;
    polish=(t==10.?.322:.501)+dirt*.18;
    bumps=vec2(dirt*.227,speck*.34);
  }else {
    colour*=.85+.45*dirt+.27*speck;
    polish=.782;
  }
  if(mounted>.5){
    // Soft contact shadows below the saddlecloth, the girth and the
    // rider's boot. These are attached to the unposed barrel of the horse.
    float pad=1.-smoothstep(.304,.491,abs(p.x+.117));
    float contact=pad*smoothstep(1.026,1.173,p.y);
    float belt=(1.-smoothstep(.018,.101,abs(p.x-.101)))*smoothstep(.689,.901,p.y);
    if(t==0.)colour*=1.-.581*max(max(contact,belt),pad*.29*smoothstep(.76,1.16,p.y));
    else if(t>7.){
      float leg=1.-smoothstep(.051,.226,abs(p.x-.103+.208*max(.0,p.y-1.312)));
      if(mounted>1.5)leg=p.z<.0?1.-smoothstep(.204,.451,abs(p.x+.08)):.0;
      colour*=1.-.56*leg*smoothstep(1.01,1.246,p.y);
    }
  }
  diffuseColor.rgb=max(colour,vec3(.0005));
`

export function horsecoat(variant:number,mounted=0) {
  const m=new T.MeshStandardMaterial({map:texture(hide),normalMap:texture(hide),side:T.DoubleSide,
    vertexColors:true,userData:{actor:true}})
  m.defines={...m.defines,USE_UV1:''}
  const coats=[
    new T.Vector3(.685,.72,.799),new T.Vector3(.254,.39,.462),
    new T.Vector3(1.357,1.58,1.29),new T.Vector3(.443,.881,1.378),
  ]
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      filaments:{value:fibre},stains:{value:texture(skin)},mounted:{value:mounted},
      coatDye:{value:coats[variant%4]},
      breed:{value:new T.Vector4(variant%4,variant%2,variant%3,variant===5?1:variant===6?2:0)}
    })
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      part=floor(uv1.y*128.);
      localPos=position;
    `)
    shader.fragmentShader=varyings+`
      uniform sampler2D filaments, stains;
      uniform float mounted;
      uniform vec3 coatDye;
      uniform vec4 breed;
    `+shader.fragmentShader
      .replace('#include <map_fragment>',coat)
      .replace('#include <color_fragment>','')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=polish;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=steel;')
      .replace('#include <normal_fragment_maps>',`
        if(dot(bumps,bumps)>1e-8)normal=normalize(tbn*vec3(bumps,1.));
      `)
      .replace('#include <lights_fragment_begin>',`
        float edge=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.8);
        totalEmissiveRadiance+=nap*edge*diffuseColor.rgb*2.381;
        totalEmissiveRadiance+=eyelight*vec3(.098,.112,.129)*smoothstep(.35,.8,normal.y);
        #include <lights_fragment_begin>
      `)
  }
  return m
}
