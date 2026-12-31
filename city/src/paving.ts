import {excavation as cellar} from './saebe/site'
import {grocer,tinker} from './bredgade/plan'
import {stairShader} from './cellarStairs'
import {meal} from './hoejbrotorv/plan'
import {excavation} from './dokken/site'
import {bankShader,tides} from './coast'
import * as T from 'three'
import stones from '../assets/stone/setts.webp'
import stoneNormal from '../assets/stone/setts-n.webp'
import stoneBed from '../assets/stone/beds.webp'
import pebbles from '../assets/stone/piksten.webp'
import pebbleNormal from '../assets/stone/piksten-n.webp'
import soil from '../assets/stone/soil.webp'
import { texture } from './surfaces'
import { roadUse } from './traffic'
import type {P} from './geometry'

const corners=stairShader([grocer,tinker,meal])
export const traffic=roadUse()
const surface=new T.MeshStandardMaterial({roughness:.79,polygonOffset:true,polygonOffsetUnits:1.8})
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
  vec2 small(vec2 bed){return mat2(.28,.154,-.154,.28)*bed;}
  vec2 large(vec2 bed){return mat2(.285,-.162,.162,.285)*bed;}
  vec2 sections(vec2 p,vec3 wear) {
    float q=textureLod(deep,p*.019,4.7).r;
    float r=textureLod(deep,p*.031,5.3).g;
    float rock=smoothstep(.37,.478,.61*q+.39*r+.083*wear.g-.04*wear.b);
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
    return smoothstep(.36,.65,ratio+.481*(heights.g-heights.r));
  }
  float bedHeight(float relief,float terrain,float track) {
    float rut=.49+track*.44;
    float bed=(terrain*.059-.008*track);
    float bump=.061*(relief-.614)*(1.-.39*track);
    return clamp(bed+max(bump,-.029-rut*.007),-.057,.012);
  }`

// The depth, normals and two paving sizes are one material. Start them
// together and keep them available for the first shadow and reflection.
const stonesInPlace={
    ...traffic.uniforms,tides,
    deep:{value:texture(stoneBed)},
    rocks:{value:texture(stones,true)},rocksN:{value:texture(stoneNormal)},
    stones:{value:texture(pebbles,true)},stonesN:{value:texture(pebbleNormal)},
    earth:{value:texture(soil)},
}
// The colour and relief run from the player's feet to the horizon. Put
// them first in the queue for full-size textures on the web.
export const pavingMaps=[
  stonesInPlace.rocks.value,stonesInPlace.rocksN.value,
  stonesInPlace.stones.value,stonesInPlace.stonesN.value,
]
surface.userData.outdoors=true
surface.onBeforeCompile=(shader)=>{
  Object.assign(shader.uniforms,stonesInPlace)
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
  shader.fragmentShader=bankShader+excavation+cellar+corners+shape+`
    uniform sampler2D rocks,rocksN,stones,stonesN;
    vec2 tilt(sampler2D image,vec2 uv,vec2 dx,vec2 dy){
      return textureGrad(image,uv,dx,dy).xy*2.-1.;
    }
  `+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=ground;
      float bank=canalDepth(p);
      if(bank>.015||dryDock(p)||soapCellar(p)||cornerStairs(p))discard;
      vec2 bed=beds(p);
      vec2 dx=dFdx(bed),dy=dFdy(bed);
      // XY normal, diffuse green and height share a single texture.
      vec4 soilData=texture2D(earth,p*.581);
      float grain=soilData.a;
      vec3 use=usage(p+vec2(.28,-.45)*(grain-.55));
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
      float crown=smoothstep(.286,.687,relief);
      // Ground is below the sun shadow bias. Trace the edges of the
      // stones here so their crowns cast shadows into the sand between.
      float shadow=0.;
      float nearby=1.-smoothstep(8.,20.,metres);
      if(nearby>0.) {
        // A third step would need a 70.7 mm rise. Even the tallest
        // possible texel above the relief floor gives less than 70 mm.
        for(int i=1;i<=2;i++){
          float stepY=.0083*float(i*i);
          vec2 test=rockFace(bed+vec2(1.049,.4198)*stepY,lod+.34);
          float dh=.061*(1.-.39*use.r)*(mix(test.x,test.y,f)-max(.148,relief));
          shadow=max(shadow,smoothstep(stepY-.004,stepY+.006,dh));
        }
      }
      float broad=textureLod(deep,p*.088,3.82).r;
      float dirt=textureLod(earth,p*.116,3.4).a;
      float rut=use.r*smoothstep(.25,.62,dirt+.163*grain);
      float buildup=textureLod(deep,p*.192,3.36).g;
      float stain=smoothstep(.193,.664,.429*broad+.33*buildup+.24*grain);
      // Fine sand sits in the hollows. Only deep tracks and wide
      // accumulations of spoil can fully bury a stone.
      float loose=.461*(stain-.515)+.595*(grain-.537)+.312*(buildup-.44)
          +.375*rut+.143*use.b+.362*use.g+1.43*(dirt-.548);
      float enclosure=smoothstep(.058,.274,min(use.r,use.g))*(1.-smoothstep(.07,.39,use.b));
      float mud=smoothstep(-.167,.184,loose+.254-relief+.286*enclosure);
      float moisture=-section.y+.195*use.b+.118*use.g+.092*rut+.163*smoothstep(-1.85,0.,bank);
      float damp=smoothstep(.051,.217,moisture+.124*(grain-.56));
      float waterline=moisture-.226*(relief-.41)+.034*(grain-.568);
      float wet=smoothstep(.281,.335,waterline);
      // In an unmixed patch of road only one set of stones can be seen.
      // Keep the gradients from before the branch for stable mip selection.
      vec3 a=vec3(0.),b=vec3(0.);
      vec2 n1=vec2(0.),n2=vec2(0.);
      if(f<1.){
        a=textureGrad(rocks,sampleA,large(dx),large(dy)).rgb*vec3(.392,.493,.675);
        n1=mat2(.869,.494,-.494,.869)*tilt(rocksN,sampleA,large(dx),large(dy));
      }
      if(f>0.){
        b=textureGrad(stones,sampleB,small(dx),small(dy)).rgb*vec3(.816,.848,.872);
        n2=mat2(.876,-.483,.483,.876)*tilt(stonesN,sampleB,small(dx),small(dy));
      }
      vec3 cobble=mix(a,b,f);
      cobble=mix(vec3(dot(cobble,vec3(.31,.56,.13))),cobble,.596);
      float ao=mix(texture2D(deep,sampleA).b,.577+.402*crown,f);
      vec3 soil=pow(max(vec3(.001),soilData.b+vec3(.047,0.,-.048)),vec3(2.2));
      vec3 grit=vec3(.078,.064,.053)*(.441+grain)+.465*min(vec3(.31),soil);
      // Earth raised between the stones coats their sides below the crowns.
      float moss=enclosure*smoothstep(.204,.614,use.g)*smoothstep(.414,.633,
          .46*buildup+.418*grain+.332*broad-.239*crown);
      grit=mix(grit,grit*vec3(.497,.741,.297),moss);
      vec3 dust=mix(cobble,grit,.276-.112*crown);
      vec3 body=mix(dust*(.729+.283*crown)*ao,grit,mud);
      body*=.792+.208*smoothstep(.179,.612,relief+.381*mud);
      body*=mix(vec3(1.09,1.076,1.04),vec3(.51,.481,.452),damp);
      body*=.832+.244*grain+.326*(broad-.5)-.173*use.r-.243*rut-.383*use.g;
      body*=mix(vec3(.85,.832,.778),vec3(1.149,1.118,1.089),smoothstep(.372,.716,dirt));
      diffuseColor.rgb*=max(vec3(.006),body);
    `)
    .replace('#include <roughnessmap_fragment>',`
      float polish=clamp(crown*(.283+.591*use.r)+damp*.42,.0,1.);
      float roughnessFactor=mix(clamp(.907-.367*polish-.118*grain+.168*mud,.34,.96),.132,wet);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 slope=mix(mix(n1*1.246,n2*.941,f),(soilData.rg*2.-1.)*.727,mud*.786);
      slope*=(.766+.234*nearby)*(1.-.39*use.r);
      slope=mix(slope,(soilData.xy-.5)*.069,wet);
      normal=normalize(mat3(viewMatrix)*vec3(slope.x,1.,slope.y));
    `)
    .replace('#include <aomap_fragment>',`
      vec2 local=(ground-wearCentre)/wearSpan;
      float shade=texture2D(roadMask,local+.5).a;
      shade=mix(shade,1.,smoothstep(.331,.49,max(abs(local.x),abs(local.y))));
      reflectedLight.indirectDiffuse*=(.664+.336*crown)*shade;
      float clean=mix(.191,.786,crown*(1.-mud))+.127*damp;
      float sunFraction=1.-shadow*nearby*(.76-.596*mud)*(1.-wet);
      reflectedLight.directDiffuse*=sunFraction;
      reflectedLight.indirectSpecular*=mix(clean*shade,.853,wet);
      reflectedLight.directSpecular*=mix(clean,1.,wet)*sunFraction;
    `)
}

// Fine geometry around the shoes, with progressively wider spacing into the
// distance. Keep samples locked to world positions as the walker advances.
export function grid(samples=32,half=64,rings=4){
  const stride=2**(rings-1),edge=half*stride,far=2260*samples
  const vertices:number[]=[],triangles:number[]=[]
  const ids=new Map<number,number>()
  function vertex(x:number,z:number){
    const key=x*(2*far+1)+z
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
export const flat=new T.PlaneGeometry(4520,4520).rotateX(-Math.PI/2)
const samples=44,rings=5
const relief=grid(samples,56,rings)
// One step of the outer ring is also a whole number of steps of every
// inner ring. Keep height samples on that same lattice as the eye moves.
const snap=samples/2**(rings-1)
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
  paving.position.set(Math.round(x*snap)/snap,0,Math.round(z*snap)/snap)
}
