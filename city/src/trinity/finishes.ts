import * as T from 'three'
import {texture} from '../surfaces'
import {type Work} from '../mason'
import lime from '../../assets/details/plastered_wall_03.webp'
import plasterN from '../../assets/fronts/renderNormal.webp'
import stain from '../../assets/details/concrete_wall_003.webp'
import rough from '../../assets/details/rough_plaster_brick_04-h.jpg'
import clay from '../../assets/details/yellow_brick.webp'
import clayN from '../../assets/details/yellow_brick-n.webp'
import fired from '../../assets/details/worn_brick_wall.webp'
import firedN from '../../assets/details/worn_brick_wall-n.webp'
import {centre,tau} from './site'
import {shaftLight} from './radiance'

const base={vertexColors:true,side:T.DoubleSide}
const salts={value:texture(stain,true)}
const pits={value:texture(rough)}

// Cylindrical masonry is unrolled in metres. The fields were plastered
// until the 1950 restoration. Traces of the brick bands survive on the ribs.
export const drumSurface=new T.MeshStandardMaterial({...base,map:texture(lime,true),normalMap:texture(plasterN),roughness:.846})
drumSurface.userData.outdoors=true
drumSurface.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{salts,pits,brick:{value:texture(clay,true)},pores:{value:texture(clayN)}})
  shader.fragmentShader='uniform sampler2D salts,pits,brick,pores;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 p=vMapUv;
      float rib=step(64.,p.x);
      p.x-=rib*128.;
      vec2 st=p*vec2(.45,.46);
      float y=p.y;
      float weather=texture2D(salts,p*vec2(.19,.132)).r;
      float leach=texture2D(pits,p*vec2(.673,.143)).r;
      float grit=texture2D(pits,p*.973).r;
      float grime=texture2D(pits,p*.192+vec2(.053,.791)).r;
      float paint=texture2D(map,p*.322).r;
      float seam=abs(fract(p.x/5.918+.5)-.5);
      float border=smoothstep(.35,.47,seam);
      float water=smoothstep(.273,.558,weather+.21*leach-.098*grime);
      float salt=smoothstep(.54,.728,leach+.19*grit-.151*weather);
      float run=1.-smoothstep(.0,.418,.943*leach+.121*grime-.16*water);
      float leak=texture2D(pits,p*vec2(.392,.072)+vec2(.39,.2)).r;
      float stain=smoothstep(.329,.563,.44*leak+.64*grime-.213*grit);
      float crack=smoothstep(.452,.543,grit*.52+run*.372+weather*.155);
      float patina=clamp(.596+.442*paint+.51*weather+.176*grit-.146*water, .45,1.27);
      float exposed=max(rib,clamp(.026+(.13*crack+.423*run)*stain,.0,.76));
      vec3 brickColour=texture2D(brick,st).rgb;
      float lum=dot(brickColour,vec3(.31,.52,.17));
      float course=fract(y*2.35+.102);
      float warm=smoothstep(.39,.46,course)-smoothstep(.91,1.,course);
      vec3 ochre=mix(vec3(1.,.945,.84),vec3(.84,.596,.456),warm*.831);
      vec3 kilned=mix(vec3(lum)*3.42,brickColour*vec3(3.21,3.98,5.08),.53)*ochre;
      vec3 finish=mix(vec3(patina),kilned,exposed);
      float shoe=1.-smoothstep(2.08,3.11,y+leach*.46);
      diffuseColor.rgb*=finish*(1.-.139*border*(1.-rib)-.194*shoe-.089*salt-.121*run-.131*stain);
    `)
    .replace('#include <normal_fragment_maps>',`
      vec2 pore=texture2D(normalMap,p*.41).xy-.5;
      vec2 joint=texture2D(pores,st).xy-.5;
      normal=normalize(tbn*vec3(pore*1.52+joint*mix(.098,1.76,exposed),1.));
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
