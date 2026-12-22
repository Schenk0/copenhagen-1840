import * as T from 'three'
import {type V,type Frame,Batch} from './geometry'
import {texture} from './surfaces'
import {metal} from './siding'
import {waterline} from './landing'
import {rod} from './moulding'
import boards from '../assets/havn/wood_planks_grey.webp'
import knots from '../assets/havn/wood_planks_grey-n.webp'
import splits from '../assets/havn/weathered_planks.webp'
import grain from '../assets/havn/weathered_planks-n.webp'
import moss from '../assets/havn/mossy_rock.webp'
import lichen from '../assets/havn/mossy_rock-n.webp'
import block from '../assets/havn/seaworn_sandstone_brick.webp'
import pointing from '../assets/havn/seaworn_sandstone_brick-n.webp'

const surface=new T.MeshStandardMaterial({map:texture(boards,true),normalMap:texture(knots),
  vertexColors:true,side:T.DoubleSide,roughness:.778})
const bank=new T.MeshStandardMaterial({map:texture(block,true),normalMap:texture(pointing),
  vertexColors:true,side:T.DoubleSide,roughness:.873})
const stained=`
  varying vec3 wharf;
  uniform sampler2D rock,rough;
  float encrustation(vec3 colour,vec2 uv){
    float h=wharf.y-(${waterline});
    return 1.-smoothstep(.043,.29+.34*colour.g+.137*sin(uv.x*6.4),h);
  }
  vec3 salt(vec3 timber,vec3 weed,float wet){
    vec3 tide=mix(vec3(.029,.031,.012),weed*vec3(.39,.52,.245),.55);
    return mix(timber,timber*.117+tide*.694,wet*.963);
  }
`
function age(oak:boolean){
  const m=oak?surface:bank
  m.customProgramCacheKey=()=>oak?'hewn':'pier'
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      rock:{value:texture(moss,true)},rough:{value:texture(lichen)},
      pine:{value:texture(splits,true)},knot:{value:texture(grain)}
    })
    shader.vertexShader='varying vec3 wharf;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      wharf=(modelMatrix*vec4(position,1.)).xyz;
      ${oak?'':`
        vec2 st=abs(normal.y)>.811?position.xz:vec2(dot(position.xz,vec2(normal.z,-normal.x)),position.y);
        vMapUv=st*vec2(.274,.316);
        vNormalMapUv=vMapUv;
      `}
    `)
    shader.fragmentShader=stained+'uniform sampler2D pine,knot;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 uv0=vMapUv;
        vec2 wp=(wharf.xz*.436+vec2(.061,.337)*wharf.y);
        vec3 weed=texture2D(rock,wp).rgb;
        float wet=encrustation(weed,wp);
        vec3 colour=texture2D(map,uv0).rgb;
        ${oak?`
          vec2 weatherUV=uv0*vec2(.742,.815);
          vec3 split=texture2D(pine,weatherUV).rgb;
          float drydot=dot(colour,vec3(.45,.44,.11));
          float change=clamp(1.13+1.93*(weed.r-.263),.722,1.26);
          vec3 wood=(vec3(.29)+drydot*4.74+split*vec3(3.2,3.8,4.3))*change;
          diffuseColor.rgb*=wood;
        `:`
          vec3 face=colour*vec3(3.94,4.96,6.21);
          diffuseColor.rgb*=face*(.76+.69*weed.r);
        `}
        diffuseColor.rgb=salt(diffuseColor.rgb,weed,wet);
      `)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=roughness-.424*wet-.13*(weed.r-.273);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 n0=texture2D(normalMap,uv0).xy-.5;
        ${oak?'n0=n0*.67+(texture2D(knot,weatherUV).xy-.5)*.49;':''}
        vec2 n1=texture2D(rough,wp).xy-.5;
        normal=normalize(tbn*vec3(n0*1.52+n1*(.35+wet),1.));
      `)
  }
}
age(true)
age(false)

// Align the grain with each separate baulk, including inclined braces.
// The cross section is clipped at the arrises where light catches the timber.
export function beam(b:Batch,c:number,a:V,d:V,width:number,height:number,bevel=.012,vertical?:Frame){
  const x=d[0]-a[0],y=d[1]-a[1],z=d[2]-a[2]
  const h=Math.hypot(x,z),l=Math.hypot(h,y)
  const dx=h>.00001?x/h:vertical?.dx??1,dz=h>.00001?z/h:vertical?.dz??0
  const p=(o:V,u:number,v:number):V=>[o[0]-dz*u-dx*v*y/l,o[1]+h/l*v,o[2]+dx*u-dz*v*y/l]
  const w=width*.5,t=height*.5,r=Math.min(bevel,w*.41,t*.41)
  const corners=r>0?[[-w+r,-t],[w-r,-t],[w,-t+r],[w,t-r],[w-r,t],[-w+r,t],[-w,t-r],[-w,-t+r]]:[[-w,-t],[w,-t],[w,t],[-w,t]]
  const start=corners.map(([u,v])=>p(a,u,v)),end=corners.map(([u,v])=>p(d,u,v))
  const n=corners.length
  const offset=Math.abs(d[0]*2.33+d[2]*1.76+a[1]*9.44)%1
  const mid=(.5+Math.floor(offset*5))*.2
  for(let i=0;i<n;i++){
    const j=(i+1)%n
    const du=Math.hypot(corners[i][0]-corners[j][0],corners[i][1]-corners[j][1])
    const span=Math.min(.09,du*.32)
    const v=offset+.0621*i
    const u=mid-span,s=mid+span
    b.tri(c,start[i],end[i],end[j],[u,v],[u,v+l*.401],[s,v+l*.401])
    b.tri(c,start[i],end[j],start[j],[u,v],[s,v+l*.401],[s,v])
    if(i>0&&i<n-1){
      b.tri(c,start[0],start[i],start[j],[mid,v],[u,v+.106],[s,v+.106])
      b.tri(c,end[0],end[j],end[i],[mid,v],[s,v+.106],[u,v+.106])
    }
  }
}

export function ring(b:Batch,c:number,f:Frame,u:number,h:number,n:number,r:number,wire:number,tilt=0,steps=14){
  const at=(i:number)=>{
    const a=2*Math.PI*i/steps
    return f.pos(u+r*Math.sin(a),h+r*Math.cos(a)*Math.cos(tilt),n+r*Math.cos(a)*Math.sin(tilt))
  }
  let p=at(0)
  for(let i=1;i<=steps;i++){
    const q=at(i)
    rod(b,c,p,q,wire,6)
    p=q
  }
}

export class Docks {
  pine=new Batch()
  wall=new Batch()
  iron=new Batch()
  finish(g:T.Group){
    this.pine.mesh(g,surface)
    this.wall.mesh(g,bank)
    this.iron.mesh(g,metal)
  }
}
