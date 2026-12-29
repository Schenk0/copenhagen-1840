import * as T from 'three'
import {playing,read} from '../delivery'
import type {P} from '../geometry'
import {waterline} from '../landing'
import {loadModel} from '../models'
import {shipwright} from '../vessel'
import {trekroner} from './trekroner'
import kit from '../../assets/reden/roadstead.glb'

// Keep the Quarantainebro boats and the naval basin clear. Those close
// vessels already belong to langelinie/roadstead.ts and orlog/fleet.ts.
type Anchorage=[x:number,z:number,scale:number,bearing:number]
type Passage=[phase:number,scale:number]
type Vessel=Anchorage|Passage
const fleet:Record<string,Vessel[]>={
  ligger:[
    [1640,-1830,.93,2.78],[2212,-1940,1.08,2.81],[1865,-2285,.83,2.66],[2385,-1035,1.02,2.98]
  ],
  brig:[
    [1504,-1954,.86,2.63],[1842,-1631,.97,2.89],[1948,-2015,1.08,2.84],
    [2166,-1355,.92,2.68],[2343,-774,.79,3.04],[1084,-2387,.94,2.73]
  ],
  jagt:[
    [1328,-2251,.97,2.84],[1748,-1696,.92,2.61],[1686,-2208,.73,3.10],[2013,-1865,.85,2.90],
    [2060,-1419,.91,2.69],[2311,-1109,1.15,2.6],[2380,-615,.87,2.56]
  ],
  fuldrigger:[[.316,.89],[.544,1.05],[.75,.97]],
  skonnertbrig:[[.072,.79],[.205,.98],[.425,1.01],[.639,.91],[.89,.83]]
}

// One continuous curve around the anchorage with both ends beyond
// sight. All vessels advance together so the following ship stays clear.
function course(t:number):[number,number,number]{
  return [700+t*(300+3650*t),-4510+t*(6140-1850*t),Math.atan2(6140-3700*t,300+7300*t)]
}

export function outerRoadstead(scene:T.Scene){
  trekroner(scene)
  const batches=new Map<T.InstancedMesh,Vessel[]>()
  const tide={value:0}
  const colours=[0xd4b485,0xe6d7bd,0x899f8e,0xc17f57,0xccab6e].map(c=>new T.Color(c))
  // Sharing the harbour shader keeps the canvas, coloured band, fog
  // and reflected image in the same light. No additional shadow pass.
  playing.then(()=>read(kit,'low')).then(bytes=>loadModel(bytes)).then(group=>{
    const material=shipwright(tide),finish=material.onBeforeCompile
    // Looking east, the light passes through the thin canvas. Keep
    // hulls, standing rig and deck fittings in their own shadow.
    material.customProgramCacheKey=()=>'roadstead'
    material.onBeforeCompile=(shader,renderer)=>{
      finish.call(material,shader,renderer)
      shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if(abs(part-6.)<.5){
          vec3 sunlight=mat3(viewMatrix)*normalize(vec3(85.,81.,34.));
          float through=max(0.,-dot(normal,sunlight));
          totalEmissiveRadiance+=diffuseColor.rgb*vec3(.675,.51,.348)*(.134+through);
        }`)
    }
    group.traverse(part=>{
      if(!(part instanceof T.Mesh))return
      const ships=fleet[part.name]
      const mesh=new T.InstancedMesh(part.geometry,material,ships.length)
      mesh.name='Paa Yderreden · '+part.name
      mesh.userData.moored=true
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.visible=false
      batches.set(mesh,ships)
      scene.add(mesh)
    })
  }).catch(error=>console.warn('Could not load the outer roadstead',error))
  const motion=new T.Object3D()
  motion.rotation.order='YXZ'
  return (time:number,[u,v]:P,reach:number)=>{
    tide.value=time
    const limit=681+1512*reach
    for(const [mesh,ships] of batches){
      mesh.count=0
      for(const [i,s] of ships.entries()){
        const [x,z,bearing]=s.length===4?[s[0],s[1],s[3]]:course((s[0]+time*.000317)%1)
        if((x-u)**2+(z-v)**2>limit*limit)continue
        const scale=s.length===4?s[2]:s[1]
        const wave=.827*time+i*2.31+x*.071
        motion.position.set(x,waterline+.044*Math.sin(wave),z)
        motion.rotation.set(.013*Math.sin(wave*.84),-bearing,.005*Math.cos(wave*.77))
        motion.scale.setScalar(scale)
        motion.updateMatrix()
        mesh.setMatrixAt(mesh.count,motion.matrix)
        mesh.setColorAt(mesh.count++,colours[i%colours.length])
      }
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
      mesh.computeBoundingSphere()
    }
  }
}
