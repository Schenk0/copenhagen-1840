import {bankShader,tides} from './coast'
import * as T from 'three'
import stones from '../assets/stone/setts.webp'
import stoneNormal from '../assets/stone/setts-n.webp'
import stoneBed from '../assets/stone/beds.webp'
import pebbles from '../assets/stone/rounded.webp'
import pebbleNormal from '../assets/stone/rounded-n.webp'
import soil from '../assets/stone/soil.webp'
import { texture } from './surfaces'
import { roadUse } from './traffic'
import type {P} from './geometry'

const traffic=roadUse()
const surface=new T.MeshStandardMaterial({roughness:.79})
const shape=`
  uniform sampler2D deep, roadMask, earth;
  uniform vec2 wearCentre;
  uniform float wearSpan;
  varying vec2 ground;
  varying float groundLevel;

  vec3 usage(vec2 p) {
    vec2 d=(p-wearCentre)/wearSpan;
    float t=1.-smoothstep(.335,.494,max(abs(d.x),abs(d.y)));
    return textureLod(roadMask,d+.5,.67).rgb*t;
  }
  vec2 beds(vec2 world) {
    return world+.15*sin(.65*world.yx+.21*world)+.041*cos(2.1*world.yx-.41*world);
  }
  vec2 small(vec2 bed){return mat2(.443,.286,-.286,.443)*bed;}
  vec2 large(vec2 bed){return mat2(.285,-.162,.162,.285)*bed;}
  vec2 sections(vec2 p,vec3 wear) {
    float q=textureLod(deep,p*.019,4.7).r;
    float r=textureLod(deep,p*.031,5.3).g;
    float rock=smoothstep(.403,.527,.61*q+.39*r+.081*wear.g);
    float s=textureLod(earth,p*.129,3.8).a;
    float hollows=.46*(q-.46)+.41*(r-.44)+1.4*(s-.56);
    return vec2(rock,hollows);
  }
  vec2 rockFace(vec2 bed,float lod) {
    float a=textureLod(deep,large(bed),lod).r;
    float b=textureLod(deep,small(bed),max(.0,lod-.65)).g;
    return vec2((a-.465)*1.48+.5,(b-.441)*1.32+.5);
  }
  float blendStones(float ratio,vec2 heights) {
    return smoothstep(.203,.792,ratio+.253*(heights.g-heights.r));
  }
  float bedHeight(float relief,float terrain,float track) {
    float rut=.49+track*.44;
    float bed=(terrain*.059-.008*track);
    float bump=.047*(relief-.636);
    return clamp(bed+max(bump,-.027-rut*.008),-.055,.012);
  }`

surface.userData.outdoors=true
surface.onBeforeCompile=(shader)=>{
  Object.assign(shader.uniforms,{
    ...traffic.uniforms,tides,
    deep:{value:texture(stoneBed)},
    rocks:{value:texture(stones,true)},rocksN:{value:texture(stoneNormal)},
    stones:{value:texture(pebbles,true)},stonesN:{value:texture(pebbleNormal)},
    earth:{value:texture(soil)},
  })
  shader.vertexShader=shape+'\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    ground=(modelMatrix*vec4(position,1.)).xz;
    float weight=1.-smoothstep(6.,17.,length(position.xz));
    groundLevel=0.;
    if(weight>0.) {
      vec3 wear=usage(ground);
      vec2 shape=rockFace(beds(ground),1.71);
      vec2 section=sections(ground,wear);
      float f=blendStones(section.x,shape);
      float relief=mix(shape.r,shape.g,f);
      groundLevel=bedHeight(relief,section.y,wear.r)*weight;
      transformed.y+=groundLevel;
    }
  `)
  shader.fragmentShader=bankShader+shape+`
    uniform sampler2D rocks,rocksN,stones,stonesN;
    vec2 tilt(sampler2D image, vec2 uv){
      return texture2D(image,uv).xy*2.-1.;
    }
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=ground;
      float bank=canalDepth(p);
      if(bank>.015)discard;
      vec2 bed=beds(p);
      // XY normal, diffuse green and height share a single texture.
      vec4 soilData=texture2D(earth,p*.581);
      float grain=soilData.a;
      vec3 use=usage(p+vec2(.31,-.615)*(grain-.55));
      vec2 section=sections(p,use);
      float metres=length(vViewPosition);
      vec3 eyeRay=normalize(vViewPosition*mat3(viewMatrix));
      float lod=clamp(log2(.249*metres),.0,4.62);
      vec2 heights=rockFace(bed,lod);
      float f=blendStones(section.x,heights);
      float relief=mix(heights.r,heights.g,f);
      // Correct the small amount of relief lost between the mesh vertices.
      // Keep the correction subpixel beyond the first two courses of huts.
      float parallax=1.-smoothstep(7.,17.,metres);
      if(parallax>0.){
        float delta=bedHeight(relief,section.y,use.r)-groundLevel;
        vec2 shift=eyeRay.xz*parallax/max(.273,eyeRay.y);
        vec2 offset=shift*clamp(delta,-.019,.019);
        vec2 refined=rockFace(bed+offset,lod);
        float high=mix(refined.x,refined.y,f);
        float slope=bedHeight(high,section.y,use.r)-groundLevel;
        float fraction=clamp(abs(delta)/(abs(delta-slope)+.0001),.115,1.);
        bed+=offset*fraction;
        heights=mix(heights,refined,fraction);
        relief=mix(heights.r,heights.g,f);
      }
      vec2 sampleA=large(bed),sampleB=small(bed);
      float crown=smoothstep(.244,.617,relief);
      float broad=textureLod(deep,p*.088,3.82).r;
      float dirt=textureLod(earth,p*.116,3.4).a;
      float rut=use.r*smoothstep(.25,.62,dirt+.163*grain);
      float buildup=textureLod(deep,p*.192,3.36).g;
      float stain=smoothstep(.193,.664,.429*broad+.33*buildup+.24*grain);
      float loose=.437*stain+.973*(grain-.523)+.28*(buildup-.42)-.605*(relief-.426)
          +.304*rut+.166*use.b+.374*use.g+1.102*(dirt-.536);
      float mud=smoothstep(.044,.478,loose);
      float moisture=-section.y+.175*use.b+.118*use.g+.116*rut+.21*smoothstep(-1.85,0.,bank);
      float damp=smoothstep(.014,.181,moisture+.124*(grain-.56));
      float waterline=moisture-.226*(relief-.41)+.034*(grain-.568);
      float wet=smoothstep(.207,.237,waterline);
      vec3 a=texture2D(rocks,sampleA).rgb*vec3(.454,.546,.749);
      vec3 b=texture2D(stones,sampleB).rgb*vec3(3.23,3.44,3.65);
      vec3 cobble=mix(a,b,f);
      cobble=mix(vec3(dot(cobble,vec3(.31,.56,.13))),cobble,.63);
      float ao=mix(texture2D(deep,sampleA).b,.577+.402*crown,f);
      vec3 soil=pow(max(vec3(.001),soilData.b+vec3(.047,0.,-.048)),vec3(2.2));
      vec3 grit=vec3(.092,.074,.056)*(.371+grain)+soil*.727;
      // Earth raised between the stones coats their sides below the crowns.
      vec3 dust=mix(cobble,grit,.42-.273*crown);
      vec3 body=mix(dust*(.78+.303*crown)*ao,grit,mud);
      body*=mix(vec3(1.09,1.076,1.04),vec3(.48,.443,.403),damp);
      body*=.832+.244*grain+.326*(broad-.5)-.116*use.r-.097*rut-.383*use.g;
      body*=mix(vec3(.81,.784,.737),vec3(1.176,1.172,1.17),smoothstep(.372,.716,dirt));
      diffuseColor.rgb*=max(vec3(.006),body);
    `)
    .replace('#include <roughnessmap_fragment>',`
      float polish=clamp(crown*(.328+.413*use.r)+damp*.52,0.,1.);
      float roughnessFactor=mix(clamp(.972-.46*polish-.124*grain+.034*mud,.34,.96),.132,wet);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 n1=mat2(.869,.494,-.494,.869)*tilt(rocksN,sampleA);
      vec2 n2=mat2(.84,-.543,.543,.84)*tilt(stonesN,sampleB);
      vec2 slope=mix(mix(n1*1.256,n2*.98,f),(soilData.rg*2.-1.)*.895,mud*.81);
      slope=mix(slope,(soilData.xy-.5)*.069,wet);
      normal=normalize(mat3(viewMatrix)*vec3(slope.x,1.,slope.y));
    `)
    .replace('#include <aomap_fragment>',`
      vec2 local=(ground-wearCentre)/wearSpan;
      float shade=texture2D(roadMask,local+.5).a;
      shade=mix(shade,1.,smoothstep(.331,.49,max(abs(local.x),abs(local.y))));
      reflectedLight.indirectDiffuse*=(.734+.263*crown)*shade;
      float clean=mix(.203,.654,crown*(1.-mud))+.164*damp;
      reflectedLight.indirectSpecular*=mix(clean*shade,.853,wet);
      reflectedLight.directSpecular*=mix(clean,1.,wet);
    `)
}

// Fine geometry around the shoes, with progressively wider spacing into the
// distance. Keep samples locked to world positions as the walker advances.
export function grid(samples=32,half=64,rings=4){
  const stride=2**(rings-1),edge=half*stride,far=624*samples
  const vertices:number[]=[],triangles:number[]=[]
  const ids=new Map<number,number>()
  function vertex(x:number,z:number){
    const key=x*65536+z
    const saved=ids.get(key)
    if(saved!==undefined)return saved
    const index=vertices.length/3
    ids.set(key,index)
    vertices.push(x/samples,0,z/samples)
    return index
  }
  // Square rings double the mesh spacing without leaving cracks. On the
  // inside of each ring, split the edge shared with the finer neighbour.
  for(let step=1;step<=stride;step*=2){
    const outer=half*step,inner=step===1?0:outer/2
    for(let x=-outer;x<outer;x+=step){
      for(let z=-outer;z<outer;z+=step){
        if(x>=-inner&&x<inner&&z>=-inner&&z<inner)continue
        const a=vertex(x,z),b=vertex(x,z+step),c=vertex(x+step,z+step),d=vertex(x+step,z)
        if(z===inner&&x>=-inner&&x<inner){
          const m=vertex(x+step/2,z)
          triangles.push(a,b,m,m,b,c,m,c,d)
        }else if(z===-inner-step&&x>=-inner&&x<inner){
          const m=vertex(x+step/2,z+step)
          triangles.push(a,b,m,a,m,d,d,m,c)
        }else if(x===inner&&z>=-inner&&z<inner){
          const m=vertex(x,z+step/2)
          triangles.push(a,m,d,m,c,d,m,b,c)
        }else if(x===-inner-step&&z>=-inner&&z<inner){
          const m=vertex(x+step,z+step/2)
          triangles.push(a,b,m,a,m,d,b,c,m)
        }else triangles.push(a,b,d,b,c,d)
      }
    }
  }
  for(const s of [-1,1]){
    for(let i=-edge;i<edge;i+=stride){
      const a=s*i,b=s*(i+stride),c=a*far/edge,d=b*far/edge
      triangles.push(vertex(edge*s,a),vertex(edge*s,b),vertex(far*s,c),vertex(far*s,c),vertex(edge*s,b),vertex(far*s,d))
      triangles.push(vertex(a,-edge*s),vertex(b,-edge*s),vertex(c,-far*s),vertex(c,-far*s),vertex(b,-edge*s),vertex(d,-far*s))
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  return geo
}
export const flat=new T.PlaneGeometry(1248,1248).rotateX(-Math.PI/2)
const relief=grid(48,80,5)
export const paving=new T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>(relief,surface)
paving.receiveShadow=true
paving.renderOrder=6
paving.frustumCulled=false
export function moveGround(pos:P,high:boolean,camera:T.Vector3){
  paving.geometry=high?flat:relief
  traffic.update(pos)
  // Centre the finest rings on the road we see between camera and feet.
  const trail=high?0:.45
  const x=pos[0]+trail*(camera.x-pos[0]),z=pos[1]+trail*(camera.z-pos[1])
  paving.position.set(Math.round(x*3)/3,0,Math.round(z*3)/3)
}
