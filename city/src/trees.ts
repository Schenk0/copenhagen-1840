import {ground as shoreLevel} from './langelinie/site'
import {voldLevel} from './vestervold/site'
import {countryLevel} from './glacis/site'
import {bankLevel as southLevel} from './christiansvold/site'
import {bankLevel} from './defence/bank'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import branches from '../assets/trees/grove.json'
import {type P,random,dist} from './geometry'
import type {Grove} from './rosenborg/walks'
import { texture } from './surfaces'
import {waterTime} from './materials'
import { loadModel } from './models'
import { bourseTrees,rampLevel } from './boursePlan'
import trees from '../assets/trees/grove.glb'
import poplar from '../assets/poplars/poplars.glb'
import spires from '../assets/poplars/poplars.json'
import pollard from '../assets/pil/pil.glb'
import wands from '../assets/pil/pil.json'
import willowSpray from '../assets/pil/spray.webp'
import {willowAngle} from './pil/site'
import bark from '../assets/trees/lime.webp'
import ridges from '../assets/trees/lime-n.webp'
import leaf from '../assets/trees/leaf.webp'
import sprig from '../assets/trees/spray.webp'
import elevations from '../assets/treeline/crowns.webp'

const meshes=new Map<string,T.BufferGeometry>()
// Sheet order matches the numeric suffixes of the Blender meshes.
const crowns=[...branches,wands,spires]
const willowId=crowns.indexOf(wands),poplarId=crowns.indexOf(spires)

export async function buildGarden(){
  for(const gltf of await Promise.all([loadModel(trees),loadModel(pollard),loadModel(poplar)])){
    gltf.updateMatrixWorld()
    gltf.traverse(obj=>{
      if(obj instanceof T.Mesh){
        meshes.set(obj.name,obj.geometry.applyMatrix4(obj.matrixWorld))
      }
    })
  }
  // Reassemble the close crowns from four shoots and a short list
  // of transforms. The poplar shares its shoots with the limes.
  crowns.forEach((placements,tree)=>{
    const prefix=placements===wands?'pil':''
    for(const [part,name] of [['blade','leaf'],['twig','twigs']]){
      const shoots=placements.map(([id,x,y,z,ax,ay,az,bx,by,bz,cx,cy,cz,r,g,b])=>{
        const m=new T.Matrix4().set(ax,bx,cx,x,ay,by,cy,y,az,bz,cz,z,0,0,0,1)
        const geo=meshes.get(prefix+part+id)!.clone().applyMatrix4(m)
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
    float radius=length(position.xz);
    // Outer whips can hang well below the crown, almost to the lake.
    float free=max(smoothstep(2.06,5.92,position.y),smoothstep(2.91,4.37,radius));
    float edge=smoothstep(.22,2.4,radius);
    float beat=dot(grove.xz,vec2(.356,.224))-seconds*1.262;
    float gust=sin(beat)+.44*sin(beat*.536+grove.y*.743);
    float flutter=sin(seconds*4.185+dot(grove,vec3(3.21,6.42,5.16)));
    float tip=free*edge;
    vec3 drift=vec3(1.,.165,.415)*gust*(.024*free+.021*tip);
    drift+=vec3(.003,.011,.008)*tip*flutter;
    // Rotate into tree space without applying the scale twice.
    vec2 axis=normalize(instanceMatrix[0].xz);
    transformed+=vec3(dot(drift.xz,axis),drift.y,dot(drift.xz,vec2(-axis.y,axis.x)));
    transformed.y+=tip*.012*sin(seconds*6.6+dot(grove,vec3(15.,7.,-4.1)));
  `)
}

function canopy(individual:boolean,spray=sprig){
  const map=texture(individual?leaf:spray,true)
  map.flipY=false
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=2
  const foliage=new T.MeshLambertMaterial({
    map,side:T.DoubleSide,vertexColors:true,alphaTest:individual?.434:.342
  })
  foliage.userData.outdoors=true
  // Sunlight comes through the reverse of a blade. Restrict the waxy
  // highlights to individual leaves so a distant spray never flashes.
  const transmitted=T.ShaderChunk.lights_lambert_pars_fragment.replace(
    'vec3 irradiance = dotNL * directLight.color;',`
      float back=max(0.,-dot(geometryNormal,directLight.direction));
      float rim=pow(max(0.,dot(-geometryViewDir,directLight.direction)),6.);
      vec3 scatter=vec3(1.,.933,.589)*(.093+back*(.517+rim*.849));
      vec3 reflected=reflect(-directLight.direction,geometryNormal);
      float glint=pow(max(0.,dot(reflected,geometryViewDir)),9.);
      float close=1.-smoothstep(4.,11.,length(geometryPosition));
      reflectedLight.directDiffuse+=directLight.color*(.009*glint*close*dotNL);
      vec3 irradiance=(dotNL+scatter)*directLight.color;
    `)
  foliage.onBeforeCompile=shader=>{
    stir(shader)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_lambert_pars_fragment>',transmitted)
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        diffuseColor.rgb*=vec3(.748,.847,1.04)/max(.419,diffuseColor.a);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.293,.349,.431);
      `)
  }
  const silhouette=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:foliage.alphaTest})
  silhouette.allowOverride=false
  foliage.userData.silhouette=silhouette
  return foliage
}

export type Planting=Grove & {poplar?:boolean}
type Tree={at:P;model:T.Matrix4;colour:T.Color;species:number}

const lastCrown=643,horizonLimit=2193

// One static buffer for the open harbour and roof views. Each row of the
// Blender sheet shows one of the existing crowns from four directions.
// Opposite views have the same silhouette mirrored about the trunk.
function treeline(all:Tree[]){
  const map=texture(elevations,true)
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  map.anisotropy=1
  const material=new T.MeshLambertMaterial({map,alphaTest:.274})
  material.userData.outdoors=true
  const geometry=new T.PlaneGeometry()
  const mesh=new T.InstancedMesh(geometry,material,all.length)
  const rows=new Float32Array(all.length)
  all.forEach((tree,i)=>{
    rows[i]=tree.species
    mesh.setMatrixAt(i,tree.model)
    mesh.setColorAt(i,tree.colour)
  })
  geometry.setAttribute('species',new T.InstancedBufferAttribute(rows,1))
  mesh.name='Lind og pil · skyline'
  mesh.visible=false
  mesh.frustumCulled=false
  // Match the distance test to the last update of the 3D crowns, including
  // when rendering the water from its separate reflection camera.
  const range=new T.Vector3()
  material.onBeforeCompile=shader=>{
    shader.uniforms.treeRange={value:range}
    shader.vertexShader='attribute float species; uniform vec3 treeRange;\n'+shader.vertexShader
      .replace('#include <project_vertex>',`
        vec3 root=instanceMatrix[3].xyz;
        float radius=distance(root.xz,treeRange.xy);
        vec4 mvPosition=vec4(0.,0.,1.,1.);
        if(radius>${lastCrown}. && radius<treeRange.z){
          vec2 eye=normalize(cameraPosition.xz-root.xz);
          vec2 right=vec2(eye.y,-eye.x);
          vec2 a=instanceMatrix[0].xz, b=instanceMatrix[2].xz;
          float angle=atan(dot(eye,normalize(a)),dot(eye,normalize(b)));
          float slot=mod(floor(angle*4./PI+.5),8.);
          vec2 tile=vec2(mod(slot,4.),2.-species);
          vec2 p=vec2(slot<4.?uv.x:1.-uv.x,uv.y);
          vMapUv=(tile+p)/vec2(4.,3.);
          float width=length(vec2(dot(right,a),dot(right,b)));
          root.xz+=right*width*position.x*11.6;
          root.y+=(position.y*11.6+4.)*instanceMatrix[1].y;
          mvPosition=modelViewMatrix*vec4(root,1.);
          vec2 sun=normalize(vec2(85.,34.));
          vColor.rgb*=.91+.49*position.y+.22*dot(eye,sun)+.62*position.x*dot(right,sun);
        }
        gl_Position=projectionMatrix*mvPosition;
      `)
    // The shoots already carry sky exposure. Retain the city's fog and
    // photographic pass, but don't light the plane as a flat wall.
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight=diffuseColor.rgb*vec3(1.56,1.63,1.46)/(.38+.62*diffuseColor.a);
      #include <opaque_fragment>
    `)
  }
  function horizon(reach:number){
    mesh.visible=reach>0
    range.z=lastCrown+(horizonLimit-lastCrown)*reach
  }
  return {mesh,range,horizon}
}

export function createTrees(points:P[],planted:Planting[] = []) {
  const group=new T.Group()
  group.name='Garden avenues'
  const rnd=random(1840)
  const trunk=new T.MeshStandardMaterial({map:texture(bark,true),normalMap:texture(ridges),color:0xd9d4c9,
    normalScale:new T.Vector2(1.11,1.14),vertexColors:true,side:T.DoubleSide})
  const tips=new T.MeshLambertMaterial({color:0x8c7049,vertexColors:true,side:T.DoubleSide})
  trunk.userData.outdoors=tips.userData.outdoors=true
  tips.onBeforeCompile=stir
  trunk.onBeforeCompile=shader=>{
    stir(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.032,.038,.043);
    `)
  }
  const leaf=canopy(true),lime=canopy(false),willow=canopy(false,willowSpray)
  const all:Tree[]=[]
  function grow(at:P,avenue=false,specimen?:Planting){
    const h=rampLevel(at)??bankLevel(at)??voldLevel(at)??southLevel(at)??shoreLevel(at)??countryLevel(at)??0
    const scale=specimen?.scale??(avenue?.894+.187*rnd():1.21+.811*rnd())
    const stretch=specimen?.height??(avenue?.869+.149*rnd():scale*(.78+rnd()*.29))
    const angle=rnd()*Math.PI*2
    const lean=specimen&&!specimen.poplar?willowAngle(at):undefined
    const model=new T.Matrix4().makeRotationY(lean===undefined?angle:lean+(angle-Math.PI)*.202)
    model.scale(new T.Vector3(scale,stretch,scale*(.96+.13*rnd())))
    model.setPosition(at[0],h,at[1])
    const colour=new T.Color(0xc8e3de).lerp(new T.Color(0xffed9b),rnd()).multiplyScalar(.96+rnd()*.32)
    if(lean!==undefined){
      colour.g*=1.082
      colour.b*=1.962
    }
    if(specimen?.poplar){
      colour.r*=.727
      colour.g*=.698
      colour.b*=1.24
    }
    const species=lean!==undefined?willowId:specimen?.poplar?poplarId:all.length%branches.length
    all.push({at,model,colour,species})
  }
  for(const p of points)grow(p)
  for(const {point} of bourseTrees)grow(point,true)
  for(const t of planted)grow(t.at,false,t)
  // Keep the few tall spires on their narrow 3D crowns all the way
  // to the horizon. The skyline sheet only contains spreading trees.
  const far=treeline(all.filter(tree=>tree.species!==poplarId))
  group.add(far.mesh)
  const batches=crowns.map((_,id)=>{
    const spray=id===willowId?willow:lime
    const plants=all.filter(t=>t.species===id)
    const parts=[
      {stem:trunk,leaf,twigs:tips,...(id===poplarId?{upper:spray}:{})},
      {wood:trunk,spray},
      {post:trunk,crown:spray}
    ]
    const levels=parts.map((list,level)=>{
      const meshesAtLevel=Object.entries(list).map(([name,material])=>{
        const mesh=new T.InstancedMesh(meshes.get(name+id)!,material,plants.length)
        mesh.name=(id===poplarId?'Poppel ':id===willowId?'Pil ':'Lindetræ ')+name+id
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
    return {plants,levels,limit:id===poplarId?horizonLimit:lastCrown}
  })
  let last:P=[Infinity,Infinity]
  function update(at:P){
    if(dist(last,at)<1.17)return
    last=[...at]
    far.range.set(at[0],at[1],far.range.z)
    for(const {plants,levels,limit} of batches){
      for(const {members} of levels)members.length=0
      for(const tree of plants){
        const d=dist(at,tree.at)
        if(d>limit)continue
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
  return {group,update,horizon:far.horizon}
}
