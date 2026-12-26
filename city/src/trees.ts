import {ground as shoreLevel} from './langelinie/site'
import {voldLevel} from './vestervold/site'
import {countryLevel} from './glacis/site'
import {bankLevel as southLevel} from './christiansvold/site'
import {bankLevel} from './defence/bank'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import branches from '../assets/trees/grove.json'
import {type P,random,dist} from './geometry'
import { texture } from './surfaces'
import {waterTime} from './materials'
import { loadModel } from './models'
import { bourseTrees,rampLevel } from './boursePlan'
import trees from '../assets/trees/grove.glb'
import bark from '../assets/trees/lime.webp'
import ridges from '../assets/trees/lime-n.webp'
import leaf from '../assets/trees/leaf.webp'
import sprig from '../assets/trees/spray.webp'

const meshes=new Map<string,T.BufferGeometry>()

export async function buildGarden(){
  const gltf=await loadModel(trees)
  gltf.updateMatrixWorld()
  gltf.traverse(obj=>{
    if(obj instanceof T.Mesh){
      meshes.set(obj.name,obj.geometry.applyMatrix4(obj.matrixWorld))
    }
  })
  // Each tree carries 165 shoots. Reassemble the close model once so
  // the file contains only four shoots and a short list of transforms.
  branches.forEach((placements,tree)=>{
    for(const [part,name] of [['blade','leaf'],['twig','twigs']]){
      const shoots=placements.map(([id,x,y,z,ax,ay,az,bx,by,bz,cx,cy,cz,r,g,b])=>{
        const m=new T.Matrix4().set(ax,bx,cx,x,ay,by,cy,y,az,bz,cz,z,0,0,0,1)
        const geo=meshes.get(part+id)!.clone().applyMatrix4(m)
        const c=geo.getAttribute('color')
        for(let i=0;i<c.count;i++)c.setXYZ(i,r*c.getX(i),g*c.getY(i),b*c.getZ(i))
        return geo
      })
      meshes.set(name+tree,mergeGeometries(shoots))
    }
  })
}

// Displacement is a continuous field in world space. Stems, twigs, leaves
// and their shadows stay connected as the same gust passes through a row.
function stir(shader:T.WebGLProgramParametersWithUniforms){
  shader.uniforms.seconds=waterTime
  shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 grove=(instanceMatrix*vec4(position,1.)).xyz;
    float free=smoothstep(2.15,5.6,position.y);
    float edge=smoothstep(.15,2.1,length(position.xz));
    float beat=dot(grove.xz,vec2(.73,.41))-seconds*1.67;
    float gust=sin(beat)+.43*sin(beat*.516+grove.y*1.23);
    float quiver=sin(seconds*3.97+dot(grove,vec3(3.21,6.42,5.16)));
    float amplitude=free*(.012+.019*edge);
    vec3 shift=vec3(gust,.26*gust+.15*quiver,.49*gust+.19*quiver);
    transformed+=shift*amplitude*mat3(instanceMatrix);
    transformed.y+=free*.009*edge*sin(seconds*6.6+dot(grove,vec3(15.,7.,-4.1)));
  `)
}

function canopy(individual:boolean){
  const map=texture(individual?leaf:sprig,true)
  map.flipY=false
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=2
  const foliage=new T.MeshLambertMaterial({
    map,side:T.DoubleSide,vertexColors:true,alphaTest:individual?.434:.342
  })
  // Translucent leaves gather sunlight on the reverse as well. Add a
  // narrower forward scattering lobe when looking towards the sun.
  const transmitted=T.ShaderChunk.lights_lambert_pars_fragment.replace(
    'vec3 irradiance = dotNL * directLight.color;',`
      float back=max(0.,-dot(geometryNormal,directLight.direction));
      float rim=pow(max(0.,dot(-geometryViewDir,directLight.direction)),6.);
      vec3 scatter=vec3(1.,.943,.587)*(.082+back*(.394+rim*.893));
      vec3 irradiance=(dotNL+scatter)*directLight.color;
    `)
  foliage.onBeforeCompile=shader=>{
    stir(shader)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>',transmitted)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        diffuseColor.rgb*=vec3(.687,.862,.962)/max(.391,diffuseColor.a);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.125,.151,.167);
      `)
  }
  const silhouette=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:foliage.alphaTest})
  silhouette.allowOverride=false
  foliage.userData.silhouette=silhouette
  return foliage
}

type Tree={at:P;model:T.Matrix4;colour:T.Color}

export function createTrees(points:P[],planted:{at:P;scale:number;height:number}[] = []) {
  const group=new T.Group()
  group.name='Garden avenues'
  const rnd=random(1840)
  const trunk=new T.MeshStandardMaterial({map:texture(bark,true),normalMap:texture(ridges),color:0xd9d4c9,
    normalScale:new T.Vector2(1.11,1.14),vertexColors:true,side:T.DoubleSide})
  const tips=new T.MeshLambertMaterial({color:0x8c7049,vertexColors:true,side:T.DoubleSide})
  tips.onBeforeCompile=trunk.onBeforeCompile=stir
  const leaf=canopy(true),spray=canopy(false)
  const parts=[
    {stem:trunk,leaf,twigs:tips},
    {wood:trunk,spray},
    {post:trunk,crown:spray}
  ]
  function grow(at:P,avenue=false,specimen?:{scale:number;height:number}):Tree{
    const h=rampLevel(at)??bankLevel(at)??voldLevel(at)??southLevel(at)??shoreLevel(at)??countryLevel(at)??0
    const scale=specimen?.scale??(avenue?.894+.187*rnd():1.21+.811*rnd())
    const stretch=specimen?.height??(avenue?.869+.149*rnd():scale*(.78+rnd()*.29))
    const model=new T.Matrix4().makeRotationY(rnd()*Math.PI*2)
    model.scale(new T.Vector3(scale,stretch,scale*(.96+.13*rnd())))
    model.setPosition(at[0],h,at[1])
    const colour=new T.Color(0xd6e8ed).lerp(new T.Color(0xffefa9),rnd()).multiplyScalar(.96+rnd()*.32)
    return {at,model,colour}
  }
  const all=points.map(p=>grow(p)).concat(bourseTrees.map(({point})=>grow(point,true)))
  for(const t of planted)all.push(grow(t.at,false,t))
  const batches=[0,1].map(id=>{
    const plants=all.filter((_,i)=>i%2===id)
    const levels=parts.map((list,level)=>{
      const meshesAtLevel=Object.entries(list).map(([name,material])=>{
        const mesh=new T.InstancedMesh(meshes.get(name+id)!,material,plants.length)
        mesh.name='Lindetræ '+name+id
        // The close canopies also cast off-screen shadows through layer 1.
        mesh.userData.streetInstances=level===2
        if(material.userData.silhouette){
          const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,
            map:material.map,alphaTest:material.alphaTest,side:T.DoubleSide})
          depth.onBeforeCompile=stir
          mesh.customDepthMaterial=depth
          if(level<2)mesh.layers.enable(1)
        }
        mesh.castShadow=mesh.receiveShadow=true
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        group.add(mesh)
        return mesh
      })
      return {members:[] as Tree[],meshesAtLevel}
    })
    return {plants,levels}
  })
  let last:P=[Infinity,Infinity]
  function update(at:P){
    if(dist(last,at)<1.17)return
    last=[...at]
    for(const {plants,levels} of batches){
      for(const {members} of levels)members.length=0
      for(const tree of plants){
        const d=dist(at,tree.at)
        if(d>643)continue
        levels[d<9.43?0:d<87?1:2].members.push(tree)
      }
      for(const {members,meshesAtLevel} of levels){
        for(const mesh of meshesAtLevel){
          mesh.visible=members.length>0
          mesh.count=members.length
          if(!mesh.visible)continue
          members.forEach((v,i)=>{
            mesh.setMatrixAt(i,v.model)
            if(mesh.material.userData.silhouette)mesh.setColorAt(i,v.colour)
          })
          mesh.instanceMatrix.needsUpdate=true
          if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
          mesh.computeBoundingSphere()
        }
      }
    }
  }
  return {group,update}
}
