import * as T from 'three'
import {loadModel} from '../models'
import {waterTime} from '../materials'
import {texture} from '../surfaces'
import plantFile from '../../assets/rosenborg/plants.glb'
import marshFile from '../../assets/bred75/marsh.glb'
import swardFile from '../../assets/rosenborg/sward.glb'
import {pt} from './site'

const cuttings=new Map<string,T.BufferGeometry>()

export async function collectPlants(){
  for(const packet of await Promise.all([loadModel(plantFile),loadModel(swardFile),loadModel(marshFile)])){
    packet.updateMatrixWorld()
    packet.traverse(obj=>{
      if(!(obj instanceof T.Mesh))return
      cuttings.set(obj.name,obj.geometry.applyMatrix4(obj.matrixWorld))
    })
  }
}
export function plant(name:string){
  const cutting=cuttings.get(name)
  if(!cutting)throw Error('Missing plant '+name)
  return cutting
}

// Wind is sampled at the rooted instance, not in camera space. The
// height of the leaf determines how much it bends away from the stem.
export function sway(shader:T.WebGLProgramParametersWithUniforms){
  shader.uniforms.seconds=waterTime
  shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 at=(instanceMatrix*vec4(position,1.)).xyz;
    float wind=sin(dot(at.xz,vec2(.34,.81))-seconds*1.5);
    float gust=sin(dot(at.xz,vec2(1.7,-1.23))-seconds*1.93);
    float stir=sin(dot(at,vec3(3.21,4.582,5.331))+seconds*4.74);
    vec3 lean=vec3(.039,.012,.023)*(wind+.72*gust+.33*stir)*max(0.,position.y);
    transformed+=lean*mat3(instanceMatrix);
  `)
}
export function foliage(src:string,threshold:number,card=false){
  const map=texture(src,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=3
  map.flipY=card
  const leaf=new T.MeshLambertMaterial({map,alphaTest:threshold,side:T.DoubleSide})
  const silhouette=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:threshold})
  silhouette.allowOverride=false
  leaf.userData.silhouette=silhouette
  leaf.userData.outdoors=true
  leaf.customProgramCacheKey=()=>card?'rose.cards':'rose.foliage'
  leaf.onBeforeCompile=shader=>{
    sway(shader)
    shader.vertexShader='varying float leafHeight;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      leafHeight=position.y;
      #include <project_vertex>
    `)
    const lights=T.ShaderChunk.lights_lambert_pars_fragment.replace(
      'vec3 irradiance = dotNL * directLight.color;',`
        float bright=pow(max(0.,dot(-geometryViewDir,directLight.direction)),4.);
        float sun=max(dotNL,(${card?'.417':'.268'}+.572*bright)*max(-dot(geometryNormal,directLight.direction),0.));
        vec3 irradiance=(.124+sun)*directLight.color;
      `)
    shader.fragmentShader='varying float leafHeight;\n'+shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>',lights)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float close=smoothstep(.417,1.123,length(vViewPosition));
        if(close<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837)))))discard;
        diffuseColor.rgb*=(.33+.67*smoothstep(-.092,.94,leafHeight))/max(.523,diffuseColor.a);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.115,.145,.117);
      `)
  }
  return leaf
}

const matrix=new T.Matrix4(),scale=new T.Vector3(),paint=new T.Color()
export class Row{
  mesh:T.InstancedMesh
  constructor(parent:T.Group,name:string,geo:T.BufferGeometry,material:T.MeshLambertMaterial,private capacity:number,shadow=true){
    const m=this.mesh=new T.InstancedMesh(geo,material,capacity)
    m.name=name
    m.castShadow=shadow
    m.userData.streetInstances=true
    m.receiveShadow=true
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.count=0
    m.visible=false
    if(shadow){
      m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,
        map:material.map,side:T.DoubleSide,alphaTest:material.alphaTest})
      m.customDepthMaterial.onBeforeCompile=sway
    }
    parent.add(m)
  }
  add(u:number,n:number,angle:number,w:number,h:number,tone:number,gain:number,y=.014){
    const m=this.mesh
    if(m.count>=this.capacity)return
    const [x,z]=pt(u,n)
    matrix.makeRotationY(angle)
    matrix.scale(scale.set(w,h,w))
    matrix.setPosition(x,y,z)
    m.setMatrixAt(m.count,matrix)
    m.setColorAt(m.count,paint.setHex(tone).multiplyScalar(gain))
    m.count++
  }
  clear(){this.mesh.count=0}
  upload(){
    const m=this.mesh
    m.visible=m.count>0
    if(!m.visible)return
    m.instanceMatrix.needsUpdate=true
    if(m.instanceColor)m.instanceColor.needsUpdate=true
    m.computeBoundingSphere()
  }
}
