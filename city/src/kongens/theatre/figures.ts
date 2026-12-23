import * as T from 'three'
import relief from '../../../assets/kongens/tympanum.glb'
import {loadModel} from '../../models'
import {stone} from '../../siding'
import {theatre} from './plan'

let tympanum:T.Group

export async function collectRelief(){
  tympanum=await loadModel(relief)
  tympanum.position.set(...theatre.pos(0,12.148,.977))
  tympanum.rotation.y=Math.PI-Math.atan2(theatre.dz,theatre.dx)
  tympanum.scale.set(.987,.958,1)
  const plaster=new T.MeshStandardMaterial({
    vertexColors:true,color:0xebd2a4,side:T.DoubleSide,map:stone.map,roughness:.846
  })
  plaster.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nsurface=(modelMatrix*vec4(transformed,1.)).xyz;')
    shader.fragmentShader='varying vec3 surface;\n'+shader.fragmentShader.replace(
      '#include <map_fragment>',`
      vec2 uv0=vec2(dot(surface.xz,vec2(.638,.849)),surface.y*.827);
      vec3 grain=texture2D(map,uv0).rgb;
      diffuseColor.rgb*=.615+grain.r*2.08;
    `)
  }
  tympanum.traverse(o=>{
    if(o instanceof T.Mesh){
      o.material=plaster
      o.castShadow=o.receiveShadow=true
      o.layers.enable(1)
    }
  })
}

export function tympanumFigures(parent:T.Group){parent.add(tympanum)}
