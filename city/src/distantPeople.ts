import * as T from 'three'
import {distantSuit} from './costume'
import {type P} from './geometry'
import {streetDye} from './wardrobe'
import {footing} from './world'

// At 1080p a walker on the opposite quay covers only a handful of pixels.
// Keep the shape and colours of the actual costume, moving the arms, coat
// tails and feet with the stride. No skeleton or portrait is needed here.
function streetCloth(){
  const cloth=new T.MeshStandardMaterial({roughness:.89,vertexColors:true,side:T.DoubleSide,userData:{actor:true}})
  cloth.defines={...cloth.defines,USE_UV1:''}
  cloth.onBeforeCompile=shader=>{
    // Store swing, lift and dye choice in the three instance channels.
    // The visibility pass already partitions these with the transforms.
    shader.vertexShader='attribute vec3 dye1,dye2,dye3,dye4,dye5;\n'+shader.vertexShader
      .replace('#include <color_vertex>',`
        float style=instanceColor.b;
        vec3 coat=style<.5?color.rgb:style<1.5?dye1:style<2.5?dye2:style<3.5?dye3:style<4.5?dye4:dye5;
        float fabric=floor(uv1.y*12.8);
        if(fabric==4.||fabric==5.)coat*=vec3(.86,.694,.573);
        vColor=vec4(coat,1.);
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float panel=floor(uv1.x*32.);
        float side=sign(position.x);
        float swing=instanceColor.r*side;
        if(panel==5.||panel==6.||panel==17.){
          transformed.z+=swing*.314*clamp((.9-position.y)/.83,0.,1.);
          transformed.y+=max(0.,side*instanceColor.g)*.084*(1.-smoothstep(.17,.65,position.y));
        }else if(panel==7.||panel==8.||panel==16.){
          transformed.z+=instanceColor.r*.122*smoothstep(-.15,.15,position.x)*(1.-smoothstep(.12,1.,position.y));
        }else if(panel==3.||panel==4.||panel>=19.){
          transformed.z-=.18*swing*(1.-smoothstep(.79,1.39,position.y));
        }
      `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',
      'diffuseColor.rgb*=sRGBTransferEOTF(vColor).rgb;')
  }
  return cloth
}

export function distantPeople(){
  const group=new T.Group()
  group.name='Street life across the square'
  group.userData.moving=true
  const cloth=streetCloth()
  const transform=new T.Matrix4(),scale=new T.Vector3(),step=new T.Color()
  const batches=new Map<number,T.InstancedMesh[]>()
  function begin(){
    for(const line of batches.values())for(const mesh of line)mesh.count=0
  }
  function show(seed:number,id:number,p:P,heading:number,speed:number,clock:number,level?:number){
    let line=batches.get(id)
    if(!line)batches.set(id,line=[])
    let mesh=line.find(m=>m.count<m.instanceMatrix.count)
    if(!mesh){
      // Start a new batch when a busy street fills one. Never discard an
      // arrival or reallocate an instance buffer during a crossing.
      mesh=new T.InstancedMesh(line[0]?.geometry??distantSuit(id),cloth,64)
      mesh.userData.streetInstances=true
      mesh.frustumCulled=false
      mesh.receiveShadow=true
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.count=0
      line.push(mesh)
      group.add(mesh)
    }
    const dress=(id>=6&&id<=11)||(id>=14&&id<=18)
    const height=id===19?.757:id>=12?1:(dress?.919:.963)+.05*Math.sin(seed*48.31)
    const walk=Math.min(1,speed/.836)
    const phase=clock*(5.17+.46*Math.sin(seed*.24))+seed*1.723
    const lift=walk*Math.sin(phase)
    transform.makeRotationY(heading).scale(scale.setScalar(height))
    transform.setPosition(p[0],(level??footing(p))+.027*lift*lift,p[1])
    mesh.setMatrixAt(mesh.count,transform)
    mesh.setColorAt(mesh.count++,step.setRGB(walk*Math.cos(phase),lift,streetDye(seed)))
  }
  function finish(){
    for(const line of batches.values())for(const mesh of line){
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=mesh.instanceColor!.needsUpdate=true
    }
  }
  return {group,begin,show,finish}
}
