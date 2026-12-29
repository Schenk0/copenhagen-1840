import * as T from 'three'
import type {Batch,V} from '../geometry'
import {rod} from '../moulding'
import {texture} from '../surfaces'
import linen from '../../assets/details/rough_linen.webp'
import twill from '../../assets/details/rough_linen-n.webp'
import wear from '../../assets/details/rough_plaster_brick_04-h.jpg'

export const sailTime={value:0}
export const flax=new T.MeshStandardMaterial({map:texture(linen,true),normalMap:texture(twill),
  vertexColors:true,side:T.DoubleSide,roughness:.962,normalScale:new T.Vector2(.29,.29)})
flax.userData.preload=true
// The lattice carries the load. Only the cloth between ties breathes.
// Keep UVs continuous from the head to the foot, including on the reef.
flax.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{sailTime,marks:{value:texture(wear)}})
  shader.vertexShader='uniform float sailTime;\n'+shader.vertexShader
    .replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float loose=max(0.,uv.x*(1.-uv.x))*uv.y*(1.-uv.y);
      float beat=dot(position,vec3(2.35,1.71,.96))-4.1*sailTime;
      transformed.z+=loose*(.214*sin(beat)+.104*sin(beat*1.93-sailTime));
    `)
  shader.fragmentShader='uniform sampler2D marks;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 cut=vec2(mod(vMapUv.x,2.),vMapUv.y);
      vec2 weave=vMapUv*vec2(1.47,7.88);
      float stain=texture2D(marks,weave*vec2(.531,.175)).r;
      float grain=texture2D(map,weave).g;
      float edge=min(min(cut.x,1.-cut.x),min(cut.y,1.-cut.y)*5.);
      float lap=abs(fract(cut.x*3.+.5)-.5);
      float doubled=max(1.-smoothstep(.017,.039,edge),1.-smoothstep(.012,.065,lap));
      float fold=smoothstep(.03,.13,edge);
      diffuseColor.rgb*=mix(vec3(.623,.427,.261),vec3(1.14,1.09,1.),smoothstep(.14,.83,stain+.18*fold));
      diffuseColor.rgb*=(.46+1.24*grain)*(1.-.226*doubled);
    `)
    .replace('#include <emissivemap_fragment>',`
      #if NUM_DIR_LIGHTS > 0
        float through=max(0.,-dot(normal,directionalLights[0].direction));
        float thin=(1.-.71*doubled)*(1.-step(1.5,vMapUv.x));
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.76,.52,.29)*thin*(.086+through);
      #endif
    `)
}

type Lattice=(radius:number,width:number,offset?:number)=>V
const {sin,cos,PI}=Math
const rope=0x785333

// Each pair is set alike for balance. The loose lower corner rolls
// towards the stock when reefing, exposing the lattice at the tip.
export function dressSail(cloth:Batch,cord:Batch,point:Lattice,reef:number,arm:number,scale:number){
  const rolled=reef===1
  const rows=rolled?22:18,cols=6
  const top=(s:number)=>.024+s*(.021+.052*reef)
  const bottom=(s:number)=>.991-.027*s-reef*(.43+.56*s)
  const sheet=(t:number,s:number)=>{
    if(rolled){
      const a=s*2*PI+t*3.4
      const r=.094+.026*sin(PI*t*5)**2
      return point(t,.131+.52*r*cos(a)+.015*sin(29*t),-.118+r*sin(a))
    }
    const r=top(s)*(1-t)+bottom(s)*t
    const pull=sin(PI*t*4)**2
    const w=.103+s*(.779-.039*pull+.026*t)
    const fold=.021*sin(PI*(s*6.66+t*1.62+arm))*(.62+pull*.38)
    const sag=.054*sin(PI*s)*(.89-.43*cos(7*PI*t))+.031*s*pull
    return point(r,w,-.143+sag+fold-.096*reef*t**8)
  }
  const shades=rolled?[0xb39772,0xaf8d63,0x927756]:
    reef>.27?[0xd1ae7b,0xdfc79c,0xc6a06b]:[0xe9d5a9,0xdac29a,0xe6ca96]
  let prev=Array.from({length:cols+1},(_,i)=>sheet(0,i/cols))
  for(let j=1;j<=rows;j++){
    const y=(j-1)/rows,h=j/rows
    const row=prev.map((_,k)=>sheet(h,k/cols))
    for(let k=0;k<cols;k++){
      const u=(rolled?2:0)+k/cols,v=u+1/cols
      const tint=shades[(arm+(k>>1))%3]
      cloth.tri(tint,prev[k],row[k],row[k+1],[u,y],[u,h],[v,h])
      cloth.tri(tint,prev[k],row[k+1],prev[k+1],[u,y],[v,h],[v,y])
    }
    prev=row
  }
  if(rolled){
    for(let i=0;i<5;i++){
      const t=.045+.226*i
      const a=point(t,-.024,-.208),b=point(t+.013,.169,-.232)
      rod(cord,rope,a,b,.023*scale,4)
      rod(cord,rope,b,point(t+.024,.251,.015),.023*scale,4)
    }
    return
  }
  for(const s of [0,1]){
    rod(cord,rope,sheet(0,s),point(0,s,.015),.022*scale,4)
    rod(cord,rope,sheet(1,s),point(1,s,.019),.023*scale,4)
  }
  for(const t of [.25,.5,.75]){
    const r=top(1)*(1-t)+bottom(1)*t
    rod(cord,rope,sheet(t,1),point(r,1,.038),.019*scale,4)
  }
  if(reef>0){
    for(let i=0;i<cols;i++)rod(cord,0xb19870,prev[i],prev[i+1],.057*scale,5)
  }
}
