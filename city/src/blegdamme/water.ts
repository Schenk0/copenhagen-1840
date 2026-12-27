import {BufferAttribute,BufferGeometry,DoubleSide,type Group,MeshStandardMaterial,
  Points,PointsMaterial,Vector2,Vector3} from 'three'
import type {Yard} from '../faelled/yard'
import {Batch,random} from '../geometry'
import {grade} from '../glacis/site'
import {waterTime} from '../materials'
import {blows,cycle} from './rhythm'
import {at,depth,pool,strikeN,strikeX,width} from './site'
import {wet} from './wash'

export const waterline=.069

function surface(yard:Yard,ages:Vector3){
  const skin=new MeshStandardMaterial({
    color:0x39463d,roughness:.183,side:DoubleSide,userData:{outdoors:true}
  })
  skin.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.uniforms.dropAges={value:ages}
    shader.uniforms.centre={value:new Vector2(...at(strikeX+.712,strikeN))}
    shader.vertexShader='varying vec2 poolAt,basinUV; uniform vec2 centre;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        poolAt=position.xz-centre;
        basinUV=uv;
      `)
    shader.fragmentShader=`
      varying vec2 poolAt,basinUV;
      uniform float seconds;
      uniform vec3 dropAges;
      float ring(float age,float radius){
        float delta=radius-1.17*age;
        return .057*sin(32.*delta)*exp(-17.*delta*delta)
          *smoothstep(.0,.13,age)*(1.-smoothstep(.19,1.371,age));
      }
    `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 rim=min(basinUV,1.-basinUV);
        float shade=smoothstep(.0,.148,min(rim.x,rim.y));
        diffuseColor.rgb*=mix(vec3(.414,.448,.227),vec3(1.),shade);
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 q=poolAt+.076*cos(poolAt.yx*6.92+poolAt.xy*2.841+seconds*1.847);
        float u=dot(q,vec2(.714,-.699));
        float a=.014*sin(14.64*u-2.67*seconds+cos(q.x*4.156));
        float b=.009*cos(26.52*q.y-10.14*q.x-2.13*seconds);
        float len=length(poolAt);
        float ripple=ring(dropAges.x,len)+ring(dropAges.y,len)+ring(dropAges.z,len);
        vec2 tilt=poolAt*ripple/max(.01,len)+vec2(a-b,.571*a+b);
        normal=normalize(mat3(viewMatrix)*vec3(tilt.x,1.,tilt.y));
      `)
      .replace('#include <emissivemap_fragment>',`
        vec3 eyeRay=normalize(vViewPosition);
        vec3 look=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
        float sky=smoothstep(.183,.378,look.y+.064*sin(look.x*23.)+.047*cos(look.z*71.));
        float sheen=pow(1.-clamp(dot(eyeRay,normal),0.,1.),2.731);
        totalEmissiveRadiance+=sheen*(.301+.699*shade)*mix(vec3(.029,.044,.023),vec3(.461,.576,.713),sky);
      `)
  }
  const b=new Batch()
  const p=(s:number,t:number)=>pool.pos(s*width*.5,waterline+grade,t*depth*.5)
  b.quad(0xffffff,p(-1,-1),p(1,-1),p(1,1),p(-1,1))
  b.mesh(yard.body.group,skin,false)
}

// A small fan of drops leaves the linen and starts a second wave in
// the pool. Keep the two previous rings until they subside.
export function water(yard:Yard,root:Group){
  const ages=new Vector3(3,3,3)
  surface(yard,ages)
  const r=random(183936)
  const drops=Array.from({length:98},()=>({
    z:-strikeN+.157*(r()-.5),dx:.971+.724*r(),dy:1.168+.682*r(),dz:1.372*(r()-.5),delay:.038*r()
  }))
  const pos=new BufferAttribute(new Float32Array(3*drops.length),3)
  const geo=new BufferGeometry()
  geo.setAttribute('position',pos)
  const spray=new Points(geo,new PointsMaterial({
    size:.032,color:0xe5f2fb,transparent:true,opacity:.867,depthWrite:false
  }))
  spray.frustumCulled=false
  spray.name='Stænk'
  root.add(spray)
  return (t:number,d:number)=>{
    let hit=cycle,index=0
    for(const beat of blows){
      const dt=(t-beat+cycle)%cycle
      if(dt<hit)hit=dt
      const age=(dt+cycle-.552)%cycle
      if(age<1.38)ages.setComponent(index++,age)
    }
    while(index<3)ages.setComponent(index++,3)
    spray.visible=d<27&&hit<.67
    if(!spray.visible)return
    let count=0
    for(const {z,dx,dy,dz,delay} of drops){
      const u=hit-delay
      if(u<0)continue
      const y=wet+u*(dy-4.905*u)
      if(y>waterline)pos.setXYZ(count++,strikeX+u*dx,y,z+u*dz)
    }
    geo.setDrawRange(0,count)
    pos.needsUpdate=true
  }
}
