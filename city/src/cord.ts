import * as T from 'three'

const leather=new T.MeshStandardMaterial({color:0x37241a,roughness:.574,side:T.DoubleSide,userData:{actor:true}})
const local=new T.Vector3()
const normal=new T.Vector3()
const left=new T.Vector3()
const right=new T.Vector3()

// Sweep a rein or a round cord along moving control points. Allow
// some slack between each pair of supports without moving the knots.
export function line(parent:T.Group,n:number,radius:number,flat=false,material:T.Material=leather){
  const section=5, steps=6
  const samples=(n-1)*steps+1
  const points=Array.from({length:n},()=>new T.Vector3())
  const cord=new T.CatmullRomCurve3(points,false,'catmullrom',.211)
  const g=new T.BufferGeometry()
  const attribute=new T.BufferAttribute(new Float32Array(samples*section*3),3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',attribute)
  const faces:number[]=[]
  for(let i=0;i<samples-1;i++)for(let j=0;j<section;j++){
    const a=section*i+j,b=section*i+(j+1)%section
    faces.push(a,b,b+section,a,b+section,a+section)
  }
  g.setIndex(faces)
  const mesh=new T.Mesh(g,material)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  parent.add(mesh)
  function update(sag:number){
    for(let i=0;i<samples;i++){
      const t=i/(samples-1)
      cord.getPoint(t,local)
      cord.getPoint(Math.max(0,t-.004),left)
      cord.getPoint(Math.min(1,t+.004),right)
      const axis=right.sub(left).normalize()
      left.set(0,1,0).cross(axis).normalize()
      normal.crossVectors(axis,left)
      local.y-=sag*Math.sin(Math.PI*(i%steps)/steps)
      for(let j=0;j<section;j++){
        const a=j*2*Math.PI/section
        const w=Math.sin(a)*radius
        const v=Math.cos(a)*radius*(flat?.448:1)
        attribute.setXYZ(i*section+j,local.x+left.x*v+normal.x*w,local.y+left.y*v+normal.y*w,local.z+left.z*v+normal.z*w)
      }
    }
    attribute.needsUpdate=true
    g.computeVertexNormals()
  }
  return {points,update}
}
