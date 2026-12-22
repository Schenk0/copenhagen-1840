import {bankShader,tides} from './coast'
import * as T from 'three'
import stones from '../assets/stone/setts.webp'
import stoneNormal from '../assets/stone/setts-n.webp'
import stoneBed from '../assets/stone/relief.webp'
import pebbles from '../assets/stone/cobblestone_02.webp'
import pebbleNormal from '../assets/stone/cobblestone_02-n.webp'
import soil from '../assets/stone/stony_dirt_path.webp'
import soilNormal from '../assets/stone/stony_dirt_path-n.webp'
import soilBed from '../assets/stone/stony_dirt_path-h.jpg'
import { texture } from './surfaces'
import { roadUse } from './traffic'
import type {P} from './geometry'

const traffic=roadUse()
const surface=new T.MeshStandardMaterial({roughness:.79})
const shape=`
  uniform sampler2D deep, variation;
  uniform sampler2D roadMask;
  uniform vec2 wearCentre;
  uniform float wearSpan;
  varying vec2 ground;

  vec3 usage(vec2 p) {
    vec2 d=(p-wearCentre)/wearSpan;
    float t=1.-smoothstep(.335,.494,max(abs(d.x),abs(d.y)));
    return textureLod(roadMask,d+.5,1.3).rgb*t;
  }
  vec2 beds(vec2 world) {
    return world+.128*sin(.73*world.yx+.21*world)+.052*cos(2.2*world.yx-.41*world);
  }
  float finePatch(vec2 p,vec3 wear) {
    float q=textureLod(deep,p*.029,5.1).r;
    float s=textureLod(deep,p*.046,4.7).g;
    return smoothstep(.467,.588,.61*q+.39*s+wear.g*.156);
  }
  vec2 small(vec2 bed){return mat2(.186,.151,-.151,.186)*bed;}
  vec2 large(vec2 bed){return mat2(.199,-.138,.138,.199)*bed;}
  vec2 rockFace(vec2 bed) {
    float a=textureLod(deep,large(bed),1.4).r;
    float b=textureLod(deep,small(bed),.93).g;
    return vec2((a-.473)*1.51+.5,(b-.373)*1.64+.5);
  }
  float blendStones(float ratio,vec2 heights) {
    return smoothstep(.22,.78,ratio+.27*(heights.g-heights.r));
  }`

surface.userData.outdoors=true
surface.onBeforeCompile=(shader)=>{
  Object.assign(shader.uniforms,{
    ...traffic.uniforms,tides,
    deep:{value:texture(stoneBed)},variation:{value:texture(soilBed)},
    rocks:{value:texture(stones,true)},rocksN:{value:texture(stoneNormal)},
    stones:{value:texture(pebbles,true)},stonesN:{value:texture(pebbleNormal)},
    earth:{value:texture(soil,true)},earthN:{value:texture(soilNormal)},
  })
  shader.vertexShader=shape+'\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    ground=(modelMatrix*vec4(position,1.)).xz;
    float weight=1.-smoothstep(4.,12.,length(position.xz));
    if(weight>0.) {
      vec3 wear=usage(ground);
      vec2 shape=rockFace(beds(ground));
      float f=blendStones(finePatch(ground,wear),shape);
      float relief=mix(shape.r,shape.g,f);
      transformed.y+=clamp((relief-.615)*.048-.006*wear.r,-.032,.011)*weight;
    }
  `)
  shader.fragmentShader=bankShader+shape+`
    uniform sampler2D rocks,rocksN,stones,stonesN,earth,earthN;
    vec2 tilt(sampler2D image, vec2 uv){
      return texture2D(image,uv).xy*2.-1.;
    }
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=ground;
      float bank=canalDepth(p);
      if(bank>.015)discard;
      vec2 bed=beds(p);
      vec2 sampleA=large(bed),sampleB=small(bed);
      vec2 heights=rockFace(bed);
      float grain=texture2D(variation,p*.581).r;
      vec3 use=usage(p+vec2(.34,-.78)*(grain-.55));
      float f=blendStones(finePatch(p,use),heights);
      float relief=mix(heights.r,heights.g,f);
      float crown=smoothstep(.15,.64,relief);
      float broad=textureLod(deep,p*.078,3.8).r;
      float dirt=textureLod(variation,p*.096,3.4).r;
      float rut=use.r*smoothstep(.22,.62,dirt+.163*grain);
      float buildup=textureLod(deep,p*.196,3.36).g;
      float stain=smoothstep(.19,.62,.44*broad+.33*buildup+.23*grain);
      float mud=smoothstep(.21,.56,.29*stain+.36*grain+.18*buildup-.39*relief
          +.249*use.r+.10*use.b+.22*use.g+.416*(dirt-.475));
      float damp=smoothstep(.50,.84,.27*grain+.41*stain+.15*rut+.53*use.b+.12*use.g+.24*smoothstep(-1.85,0.,bank));
      vec3 a=texture2D(rocks,sampleA).rgb*vec3(.66,.88,1.43);
      vec3 b=texture2D(stones,sampleB).rgb*vec3(.51,.68,.94);
      vec3 cobble=mix(a,b,f);
      cobble=mix(vec3(dot(cobble,vec3(.31,.56,.13))),cobble,.47);
      float ao=mix(texture2D(deep,sampleA).b,.8+.17*crown,f);
      vec3 soil=texture2D(earth,p*.581).rgb;
      vec3 grit=mix(vec3(.048,.038,.029),vec3(.16,.109,.072),grain)+soil*.58;
      vec3 body=mix(cobble*(.88+.21*crown)*ao,grit,mud);
      body*=mix(vec3(1.08,1.041,.985),vec3(.48,.445,.425),damp);
      body*=.794+.29*grain+.37*(broad-.5)-.183*use.r-.256*rut-.42*use.g;
      body*=mix(vec3(.58,.536,.494),vec3(1.17,1.18,1.21),smoothstep(.285,.71,dirt));
      diffuseColor.rgb*=max(vec3(.009),body);
    `)
    .replace('#include <roughnessmap_fragment>',`
      float polish=clamp(crown*(.296+.273*use.r)+damp*.87,0.,1.);
      float roughnessFactor=clamp(.956-.558*polish-.149*grain+.088*mud,.16,.99);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 n1=mat2(.823,.569,-.569,.823)*tilt(rocksN,sampleA);
      vec2 n2=mat2(.777,-.63,.63,.777)*tilt(stonesN,sampleB);
      vec2 slope=mix(mix(n1*.75,n2*.82,f),tilt(earthN,p*.581)*.56,mud*.89);
      normal=normalize(mat3(viewMatrix)*vec3(slope.x,1.,slope.y));
    `)
    .replace('#include <aomap_fragment>',`
      vec2 local=(ground-wearCentre)/wearSpan;
      float shade=texture2D(roadMask,local+.5).a;
      shade=mix(shade,1.,smoothstep(.331,.49,max(abs(local.x),abs(local.y))));
      reflectedLight.indirectDiffuse*=(.78+.22*crown)*shade;
      // Loose soil scatters reflected sky. The exposed and wetted
      // tops of stones hold on to the bright line at grazing angles.
      float clean=mix(.26,.86,crown*(1.-mud))+.19*damp;
      reflectedLight.indirectSpecular*=clean*shade;
      reflectedLight.directSpecular*=clean;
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
const relief=grid()
export const paving=new T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>(relief,surface)
paving.receiveShadow=true
paving.renderOrder=6
paving.frustumCulled=false
export function moveGround(pos:P,high:boolean){
  paving.geometry=high?flat:relief
  traffic.update(pos)
  paving.position.set(Math.round(pos[0]*2)/2,0,Math.round(pos[1]*2)/2)
}
