import * as T from 'three'
import {texture} from '../surfaces'
import {type Work} from '../mason'
import lime from '../../assets/details/plastered_wall_03.webp'
import plasterN from '../../assets/fronts/renderNormal.webp'
import stain from '../../assets/details/concrete_wall_003.webp'
import rough from '../../assets/details/rough_plaster_brick_04-h.jpg'
import erosion from '../../assets/details/rough_plaster_brick_04.webp'
import erosionN from '../../assets/details/rough_plaster_brick_04-n.webp'
import fired from '../../assets/details/worn_brick_wall.webp'
import firedN from '../../assets/details/worn_brick_wall-n.webp'
import {yellowBrick} from '../siding'
import {ascent,axis,centre,drum,footing,span,tau,threshold,west} from './site'
import {shaftLight} from './radiance'

const base={vertexColors:true,side:T.DoubleSide}
const salts={value:texture(stain,true)}
const pits={value:texture(rough)}

// The imported mopper had red ends. Each yellow course becomes a red
// one as it turns a right angle. Fade the joints before they can alias.
const bond=`
  vec3 mopper(vec2 p,float turn,float wear,float grit,out vec2 slope){
    vec2 sampleWidth=fwidth(p);
    vec2 bed=p+vec2(.014,.009)*(grit-.5);
    float row=floor(bed.y/.052);
    float end=mod(row+turn,2.);
    vec2 scale=vec2((1.+end)/.184,1./.052);
    vec2 uv=scale*bed+vec2(.25*row,0.);
    vec2 pixel=sampleWidth*scale;
    float sharp=1.-smoothstep(.24,.86,max(pixel.x,pixel.y));
    vec2 cell=fract(uv)-.5;
    vec2 joint=.5-abs(cell)-mix(.003,.006,grit)*scale;
    vec2 edge=smoothstep(-.47*pixel-.024,.47*pixel+.024,joint);
    vec2 arris=edge*(1.-edge);
    slope=sign(cell)*arris*sharp*2.15;
    vec3 hash=fract(floor(uv).xyx*vec3(.1031,.103,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    float burn=fract((hash.x+hash.y)*hash.z)-.5;
    vec3 clay=mix(vec3(.997,.964,.882),vec3(.756,.552,.501),end);
    clay=mix(clay,vec3(.861,.791,.739),wear)*(1.+.60*burn);
    vec3 lime=vec3(1.15,1.19,1.245)+.269*grit;
    vec3 bricks=mix(lime,clay,edge.x*edge.y)*(1.-.91*max(arris.x,arris.y));
    return mix(vec3(.926,.866,.796),bricks,sharp);
  }
`

const brickwork=new T.MeshStandardMaterial({...base,map:texture(erosion,true),normalMap:texture(erosionN),roughness:.913})
brickwork.userData.outdoors=true
brickwork.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{salts,pits})
  const coords='varying vec3 church;\n'
  shader.vertexShader=coords+shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    mat2 local=mat2(${axis.dx},${axis.dz},${axis.dz},${-axis.dx});
    vec2 plan=local*(position.xz-vec2(${centre}));
    vec2 face=local*normal.xz;
    church=vec3(plan,step(.75,abs(face.x)));
    vMapUv=abs(normal.y)>.82 ? plan : vec2(dot(plan,vec2(-face.y,face.x)),position.y);
    vNormalMapUv=vMapUv;
  `)
  shader.fragmentShader=coords+'uniform sampler2D salts,pits;\n'+bond+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=vMapUv;
      float rain=texture2D(pits,p*vec2(.78,.086)).r;
      float bloom=texture2D(salts,p*vec2(.131,.183)).r;
      float lime=texture2D(map,p*.406).g;
      float grit=texture2D(pits,p*1.278).r;
      float wear=smoothstep(.22,.69,.42*rain+.41*bloom+.34*lime);
      vec2 slope;
      vec3 fired=mopper(p,step(.5,church.z),wear*.57,grit,slope);
      float bay=abs(fract((church.x-${west})/${span})-.5)*${span};
      float drip=1.-smoothstep(.0,.68,abs(bay-.93));
      float below=1.-smoothstep(.0,1.54,abs(p.y-15.91+.48*rain));
      float dark=1.-smoothstep(.18,1.21,p.y-.71*rain);
      float wet=smoothstep(2.31,2.911,bay+.356*rain);
      float shade=1.-.39*dark-.19*wet-.39*drip*below-.19*smoothstep(18.64,19.53,p.y);
      diffuseColor.rgb*=fired*shade*(.344+.45*bloom+.36*rain+1.24*lime+.259*grit);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 pores=texture2D(normalMap,vMapUv*.406).xy-.5;
      normal=normalize(tbn*vec3(pores*3.48+slope,1.));
    `)
}

export function dressBrickwork(main:Work){
  for(const mesh of main.group.children){
    if(mesh instanceof T.Mesh && mesh.material===yellowBrick)mesh.material=brickwork
  }
}

// Cylindrical masonry unrolled in metres. The grey fields were plastered
// until the 1950 restoration. Brick remained exposed on the ribs.
export const drumSurface=new T.MeshStandardMaterial({...base,map:texture(lime,true),normalMap:texture(plasterN),roughness:.846})
drumSurface.userData.outdoors=true
drumSurface.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{salts,pits})
  shader.fragmentShader='uniform sampler2D salts,pits;\n'+bond+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=vMapUv;
      float rib=step(64.,p.x);
      p.x-=rib*128.;
      float y=p.y;
      float weather=texture2D(salts,p*vec2(.19,.132)).r;
      float leach=texture2D(pits,p*vec2(.673,.143)).r;
      float grit=texture2D(pits,p*.973).r;
      float grime=texture2D(pits,p*.192+vec2(.053,.791)).r;
      float paint=texture2D(map,p*.322).r;
      float panel=p.x/${drum*tau/8};
      float seam=abs(fract(panel+.5)-.5);
      float border=smoothstep(.35,.47,seam);
      float water=smoothstep(.273,.558,weather+.21*leach-.098*grime);
      float salt=smoothstep(.54,.728,leach+.19*grit-.151*weather);
      float run=1.-smoothstep(.0,.418,.943*leach+.121*grime-.16*water);
      float leak=texture2D(pits,p*vec2(.392,.072)+vec2(.39,.2)).r;
      float stain=smoothstep(.329,.563,.44*leak+.64*grime-.213*grit);
      float crack=smoothstep(.452,.543,grit*.52+run*.372+weather*.155);
      float patina=clamp(.596+.442*paint+.51*weather+.176*grit-.146*water, .45,1.27);
      float exposed=max(rib,clamp((.14*crack+.72*run)*stain,.0,.86));
      vec2 slope;
      vec3 kilned=mopper(p,0.,.49*leach,grit,slope)*(.368+.67*paint+.62*weather+.44*grit);
      vec3 finish=mix(vec3(patina),kilned,exposed);
      float opening=floor(panel+.5)/8.;
      float sill=fract((${threshold+.423}-y)/${ascent}+opening-${footing});
      float edge=1.-smoothstep(.015,.083,abs(seam-.134));
      float spill=(1.-smoothstep(.0,.45,sill))*(.34+.66*edge)*(1.-smoothstep(.14,.212,seam));
      float activeWindow=opening==0. ? step(7.,y)*(1.-step(20.,y)) : step(2.,y)*(1.-step(29.,y));
      float drip=spill*activeWindow*(.14+.53*run+.34*stain);
      float shoe=1.-smoothstep(2.08,3.11,y+leach*.46);
      float soot=.24*smoothstep(31.1,33.,y+run*.59)+.22*border*(1.-rib);
      diffuseColor.rgb*=finish*(1.-soot-.22*shoe-.105*salt-.14*run-.145*stain)*(1.-drip);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 pore=texture2D(normalMap,p*.41).xy-.5;
      normal=normalize(tbn*vec3(pore*1.67+slope*exposed,1.));
    `)
}

export const vault=new T.MeshStandardMaterial({...base,map:texture(lime,true),normalMap:texture(plasterN),roughness:.918})
vault.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{salts,pits})
  shader.fragmentShader='uniform sampler2D salts,pits;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 u=vMapUv*.41;
      float old=texture2D(salts,u*.66).r;
      float grain=texture2D(map,u).r;
      float pit=texture2D(pits,u*2.439).r;
      float salt=smoothstep(.3,.622,old*.53+pit*.44);
      diffuseColor.rgb*=clamp(.52+.446*grain+.169*pit+.169*old-.084*salt,.54,1.12);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 d=texture2D(normalMap,u*1.64).xy-.5;
      normal=normalize(tbn*vec3(d*1.56,1.));
    `)
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+shaftLight)
}

export const brickRoad=new T.MeshStandardMaterial({...base,map:texture(fired,true),normalMap:texture(firedN),roughness:.817})
brickRoad.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{pits,salts})
  shader.fragmentShader='uniform sampler2D pits,salts;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      // Each concentric course has a whole number of bricks. Running
      // joints thus close on themselves irrespective of the radius.
      float radius=vMapUv.y;
      float row=floor(radius*15.);
      float count=floor((row+.5)*(${tau}/15.)/.217+.5);
      vec2 joint=vec2(vMapUv.x*count+fract(row*.443),radius*15.);
      vec2 uv=fract(joint)-.5;
      vec2 rim=vec2(.5)-abs(uv);
      vec2 mask=1.-smoothstep(vec2(.003,.012),vec2(.029,.086),rim);
      mask*=1.-smoothstep(.088,.336,fwidth(joint));
      vec2 p=vec2(vMapUv.x*10.,vMapUv.y*.53);
      float pore=texture2D(pits,p).r;
      float tide=texture2D(salts,p*.391).r;
      vec3 colour=texture2D(map,p*.847).rgb;
      float dust=smoothstep(.16,.33,tide+.23*pore);
      float seed=fract(sin(dot(floor(joint),vec2(2.974,1.047)))*42.891);
      float trough=1.-smoothstep(.024,1.13,min(radius-1.93,6.11-radius)+tide*.31);
      float variation=.672+.126*seed+.217*pore+.253*dust-.358*trough;
      diffuseColor.rgb*=mix(vec3(1.),colour*vec3(4.32,5.56,7.15),.53)*variation*(1.-.46*max(mask.x,mask.y));
    `)
    .replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=.493+.28*trough+.12*pore;
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 scuff=texture2D(normalMap,p*.692).xy-.5;
      vec2 edge=sign(uv)*mask;
      normal=normalize(tbn*vec3(scuff*.83+edge*.58,1.));
    `)
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+shaftLight)
}

// Average only coincident vertices on continuous plaster surfaces.
// Reveals, ribs and the hard arrises round the plinth stay separate.
export function continuous(mesh:T.Mesh|undefined){
  if(!mesh)return
  const {normal,position}=mesh.geometry.attributes
  const {index}=mesh.geometry
  const joins=new Map<number,T.Vector3>()
  const key=(i:number)=>{
    const x=Math.round((position.getX(i)-centre[0])*1000)+8192
    const z=Math.round((position.getZ(i)-centre[1])*1000)+8192
    return (x*16384+z)*65536+Math.round(position.getY(i)*1000)
  }
  // Both triangles on a shared diagonal contribute to the average.
  for(let corner=0;corner<(index??position).count;corner++){
    const i=index?index.getX(corner):corner
    const k=key(i)
    const n=joins.get(k)??new T.Vector3()
    n.x+=normal.getX(i)
    n.y+=normal.getY(i)
    n.z+=normal.getZ(i)
    joins.set(k,n)
  }
  for(const n of joins.values())n.normalize()
  for(let i=0;i<position.count;i++){
    const n=joins.get(key(i))!
    normal.setXYZ(i,n.x,n.y,n.z)
  }
}

// Let joinery and the internal plaster share the same light field as the
// vault without changing the daylight on other buildings' copies.
export function illuminate(interior:Work){
  for(const mesh of interior.group.children){
    if(!(mesh instanceof T.Mesh)||!(mesh.material instanceof T.MeshStandardMaterial))continue
    const source=mesh.material
    if(source===vault||source===brickRoad)continue
    const local=source.clone()
    const base=source.onBeforeCompile
    const key=source.customProgramCacheKey()+'-trinity'
    local.customProgramCacheKey=()=>key
    local.onBeforeCompile=(shader,context)=>{
      base.call(local,shader,context)
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+shaftLight)
    }
    mesh.material=local
  }
}
