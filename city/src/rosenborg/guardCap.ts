import * as T from 'three'
import {Batch,random,type V} from '../geometry'
import {rod} from '../moulding'
import type {Recruit} from '../exercits/kit'

const {PI,sin,cos}=Math

// Tall, rounded crown and a cord turned up towards the cockade, after
// Gardist ved Livgarden til Fods, 1835. Use one draw for the whole party.
export function caps(parent:T.Group,count:number){
  const b=new Batch(),rng=random(1835)
  const wool=[0x302a29,0x211e21,0x231e21,0x272224,0x312c29]
  const fur=()=>wool[Math.floor(rng()*wool.length)]
  const at=(a:number,y:number,r:number):V=>[
    sin(a)*r,y,.941*r*cos(a)+.002+.096*(y-.147)]
  const course=[[.129,.071],[.142,.129],[.217,.142],[.383,.143],[.471,.125],[.493,.083],[.501,0]]
  for(let i=0;i<24;i++){
    const a=PI*i/12,z=PI*(i+1)/12
    for(let k=1;k<course.length;k++){
      const [y,r]=course[k-1],[h,d]=course[k]
      b.quad(fur(),at(a,y,r),at(z,y,r),at(z,h,d),at(a,h,d))
      // Short clumps break up the cut edge and catch the low sun.
      for(let j=0;j<6;j++){
        const s=a+rng()*(z-a),t=rng(),u=r+(d-r)*t,v=y+(h-y)*t
        b.tri(fur(),at(s,v,u-.004),at(s+.086,v,u-.004),at(s+.046,v-.009-.018*rng(),u+.007))
      }
    }
    const cord=(t:number):V=>at(t,.358-.092*cos(t+.971),.153)
    rod(b,0xcfbf9f,cord(a),cord(z),.012,5)
    rod(b,0xe3d6b3,at(a,.344-.092*cos(a+.971),.154),
      at(z,.344-.092*cos(z+.971),.154),.005,4)
  }
  // Silver plate, gold device and the fringe on the side tassel.
  b.quad(0xc9c1a8,[-.043,.161,.148],[.043,.161,.148],[.036,.246,.161],[-.036,.246,.161])
  b.quad(0x9b3024,[-.021,.18,.154],[.021,.18,.154],[.014,.226,.161],[-.014,.226,.161])
  for(const s of [-1,1]){
    rod(b,0x897449,[.043*s,.161,.148],[.036*s,.246,.161],.004)
    rod(b,0xdba447,[0,.236,.163],[.021*s,.231,.162],.005)
    rod(b,0xc49b46,[0,.175,.153],[.021*s,.194,.16],.008)
    rod(b,0xc49b46,[.021*s,.194,.16],[0,.229,.168],.008)
  }
  const knot=at(PI-.971,.447,.144)
  for(let i=-3;i<=3;i++)rod(b,0xe3d3b3,knot,at(PI-.971+.097*i,.357,.159),.008,4)
  const surface=new T.MeshStandardMaterial({roughness:.864,vertexColors:true,
    side:T.DoubleSide,userData:{actor:true}})
  const g=b.mesh(new T.Group(),surface)!.geometry
  const mesh=new T.InstancedMesh(g,surface,count)
  mesh.name='Fodgardens Bjørneskindshuer'
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.receiveShadow=mesh.castShadow=true
  mesh.layers.enable(1)
  parent.add(mesh)
  const matrix=new T.Matrix4()
  return (i:number,{root,pose}:Recruit)=>{
    // Tuck just the shako and plume inside the crown. Other regiments
    // use the same uniform meshes with unmodified bone scales.
    pose.brim.bone.scale.set(1,.55,.57)
    pose.hat.bone.scale.set(.925,.94,.857)
    matrix.identity()
    for(const node of [root,pose.pelvis.bone,pose.spine.bone,pose.chest.bone,pose.head.bone]){
      node.updateMatrix()
      matrix.multiply(node.matrix)
    }
    mesh.setMatrixAt(i,matrix)
    if(i===count-1){
      mesh.instanceMatrix.needsUpdate=true
      mesh.boundingSphere=null
    }
  }
}
