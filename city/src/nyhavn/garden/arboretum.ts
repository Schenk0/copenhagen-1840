import * as T from 'three'
import {breezeShader,windTime} from '../../breeze'
import {Batch,random,type P,type V} from '../../geometry'
import {rod} from '../../moulding'
import {texture} from '../../surfaces'
import type {YardWork} from '../../wing'
import spray from '../../../assets/trees/spray.webp'
import {lilac,laburnum} from './plan'

const {sin,cos,PI}=Math
const TAU=2*PI

function flutter(shader:T.WebGLProgramParametersWithUniforms){
  shader.uniforms.windTime=windTime
  shader.vertexShader=breezeShader+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=2.24*windTime+position.x*1.257+position.y*1.49-position.z*2.7;
    vec3 gust=vec3(.039+.013*cos(phase),.007*sin(phase),-.018);
    transformed+=gust*windAt(position)*smoothstep(.936,2.733,position.y);
  `)
}

function install(parent:T.Group,b:Batch,bloom:boolean){
  const map=bloom?null:texture(spray,true)
  const material=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.231,vertexColors:true})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    flutter(shader)
    const lights=T.ShaderChunk.lights_lambert_pars_fragment.replace(
      'vec3 irradiance = dotNL * directLight.color;',`
        float lit=dot(geometryNormal,directLight.direction);
        float bright=pow(max(0.,dot(-geometryViewDir,directLight.direction)),5.);
        float scatter=.076+max(dotNL,-lit*(.383+.73*bright));
        vec3 irradiance=scatter*directLight.color;
      `)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>',lights)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        diffuseColor.rgb/=max(.434,diffuseColor.a);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.106,.092,.057);
      `)
  }
  const silhouette=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:material.alphaTest})
  silhouette.allowOverride=false
  material.userData.silhouette=silhouette
  const mesh=b.mesh(parent,material,!bloom)
  if(!mesh||bloom)return
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,
    map,side:T.DoubleSide,alphaTest:material.alphaTest})
  mesh.customDepthMaterial.onBeforeCompile=flutter
  mesh.layers.enable(1)
}

// The garden history locates a many-stemmed old lilac in front of the
// director’s steps. An alpine laburnum grew just west of the museum.
function flowering(work:YardWork,[x,z]:P,pendant:boolean){
  const r=random(pendant?812:1334)
  const leaves=new Batch(),blossom=new Batch()
  const tints=pendant?[0xffdc4f,0xffcf31,0xeba613,0xffcf51,0xf7ba2a]:
    [0xd4afe1,0x96639f,0xbb89be,0xdec4e4,0xf8efe4]
  const wood=work.body.wood
  const radius=pendant?1.306:1.034
  const root:V=[x,0,z]
  const point=([a,b,c]:V,angle:number,reach:number,h:number):V=>[a+reach*cos(angle),b+h,c+reach*sin(angle)]
  function flowers(p:V,angle:number){
    const len=(pendant?.384:.34)*(.776+.731*r())
    const side=angle+r()-.5
    const base=([a,b,c]:V,t:number):V=>[a+t*.132*cos(side),b+t*len*(pendant?-1:1),c+t*.139*sin(side)]
    const n=pendant?31:47,wide=pendant?.044:.088
    for(let i=0;i<n;i++){
      const a=i*2.4,t=i/n
      const u=base(p,t),mid=point(u,a,wide*(1-.754*t),0)
      const colour=tints[Math.floor(r()*tints.length)]
      const b=point(mid,a-PI*.5,.017,.024)
      const c=point(mid,a,.015,-.016)
      const d=point(mid,a+PI*.5,.019,.019)
      blossom.tri(colour,u,b,c)
      blossom.tri(colour,u,c,d)
      if(i%4===0)blossom.tri(tints[0],b,point(mid,a,.024,.021),d)
    }
  }
  function leaf(p:V,theta:number,tilt:number,length:number){
    const roll=r()*PI-.5*PI
    const id=Math.floor(4*r())
    const u=id%2*.5,v=(1-Math.floor(id/2))*.5
    const light=pendant?r()<.326?0xc0c97f:0xd9e4ad:r()<.471?0xaac379:0xb8cdbc
    const coord=(s:number,t:number):V=>{
      const w=length*(s-.5)
      const span=length*(t-.101)
      const dir=cos(tilt)*span-sin(tilt)*w*sin(roll)
      const y=sin(tilt)*span+cos(tilt)*w*sin(roll)+.074*length*(s===.5?1:0)
      return [p[0]+dir*cos(theta)-w*cos(roll)*sin(theta),p[1]+y,p[2]+dir*sin(theta)+w*cos(roll)*cos(theta)]
    }
    for(const s of [0,.5]){
      const a=coord(s,0),b=coord(s,1),c=coord(s+.5,1),d=coord(s+.5,0)
      const l=u+.5*s
      leaves.tri(light,a,b,c,[l,v+.5],[l,v],[l+.25,v])
      leaves.tri(light,a,c,d,[l,v+.5],[l+.25,v],[l+.25,v+.5])
    }
  }
  const trunk:V=[x+.029,pendant?.653:.117,z-.048]
  rod(wood,0x65523a,root,trunk,.152,11)
  for(let i=0;i<8;i++){
    const a=2.411*i,extent=i===0?.266:.532+.699*r()
    const first=point(trunk,a+.159,.34*extent,1.237+r()*.434)
    const fork=point(first,a-.057,.991*extent*radius,1.838-.768*extent+.394*r())
    rod(wood,0x988264,trunk,first,.089,8)
    rod(wood,0x896e53,first,fork,.065,7)
    for(let j=0;j<5;j++){
      const angle=a+j*1.363
      const q=point(fork,angle,.271+.528*r(),r()*1.483-.532)
      rod(wood,0x806848,fork,q,.033,6)
      for(let k=0;k<6;k++){
        const theta=angle+k*2.381
        const base=point(q,theta,.197+r()*.51,r()*.681-.213)
        rod(wood,0x796a3e,q,base,.012,4)
        for(let l=0;l<4;l++){
          const spin=theta+l*1.578
          leaf(base,spin,r()*.945-.247,.443+.296*r())
        }
        if(r()<(pendant?.952:.85)){
          const tip=point(base,theta,.401,r()*.31)
          rod(wood,0x6d7234,base,tip,.007,4)
          flowers(tip,theta)
        }
      }
    }
  }
  install(work.body.group,leaves,false)
  install(work.trim.group,blossom,true)
}

export function collections(work:YardWork){
  flowering(work,laburnum,true)
  flowering(work,lilac,false)
}
