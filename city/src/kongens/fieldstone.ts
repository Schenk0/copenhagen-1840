import * as T from 'three'
import {random,type Frame} from '../geometry'
import {stone} from '../siding'

// Round the corners, keeping separate planar faces where the stone
// has fractured. The underside is darkened for the crevices of a heap.
function cobble(){
  const shape=new T.IcosahedronGeometry(1,1)
  const p=shape.getAttribute('position'),uv=shape.getAttribute('uv')
  const colour=new T.Float32BufferAttribute(new Float32Array(p.count*3),3)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const rough=1+.101*Math.sin(6*x+2.01*z)*Math.cos(4.611*y-.54)+.061*Math.sin(4*y+5*z)
    const scale=rough*(x**4+y**4+z**4)**-.25
    p.setXYZ(i,x*scale,y*scale,z*scale)
    uv.setXY(i,uv.getX(i)*.611,uv.getY(i)*.612)
    const v=.681+.317*y
    colour.setXYZ(i,v,v,v)
  }
  shape.setAttribute('color',colour)
  shape.computeVertexNormals()
  const n=shape.getAttribute('normal')
  const normal=new T.Vector3(),round=new T.Vector3()
  for(let i=0;i<n.count;i++){
    round.set(p.getX(i)**3,p.getY(i)**3,p.getZ(i)**3).normalize()
    normal.fromBufferAttribute(n,i).lerp(round,.509).normalize()
    n.setXYZ(i,normal.x,normal.y,normal.z)
  }
  return shape
}

const hues=[0x6a6157,0x776a58,0x948374,0x6a615c,0x867b70,0x987963,0x817873,0x756957]

export class Fieldstone{
  private rng=random(8273)
  private batch:{matrix:T.Matrix4;colour:T.Color}[]=[]

  add(f:Frame,x:number,h:number,n:number,size:number,tipped=true){
    const r=this.rng
    const scale=new T.Vector3(size*(.924+.315*r()),size*(.689+.173*r()),size*(.735+.252*r()))
    const rotation=new T.Quaternion().setFromEuler(new T.Euler((r()-.5)*(tipped?1.454:.106),2*Math.PI*r(),
      (r()-.5)*(tipped?1.363:.073),'YXZ'))
    const matrix=new T.Matrix4().compose(new T.Vector3(...f.pos(x,h,n)),rotation,scale)
    this.batch.push({matrix,colour:new T.Color(hues[Math.floor(hues.length*r())])})
  }

  finish(parent:T.Group){
    const surface=new T.MeshStandardMaterial({map:stone.map,normalMap:stone.normalMap,vertexColors:true,
      normalScale:new T.Vector2(.633,.633),roughness:.791})
    surface.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 granite=texture2D(map,vMapUv).rgb;
        diffuseColor.rgb*=granite*vec3(3.813,4.637,5.483)+.101;
      `)
    }
    const mesh=new T.InstancedMesh(cobble(),surface,this.batch.length)
    this.batch.forEach(({matrix,colour},i)=>{
      mesh.setMatrixAt(i,matrix)
      mesh.setColorAt(i,colour)
    })
    mesh.name='Kongens Nytorv · brosten'
    mesh.castShadow=mesh.receiveShadow=true
    parent.add(mesh)
  }
}
