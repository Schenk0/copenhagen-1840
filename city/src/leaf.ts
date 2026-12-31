import * as T from 'three'
import {daybook} from './daybook'

// One loose leaf in Wahl's book. Reuse it when the clerk comes back
// into view. The printed faces meet along the cut edge.
const across=16,along=8,width=2*across+1
function sheet(){
  const grid=new T.PlaneGeometry(1,1,width,along)
  const uv=grid.getAttribute('uv')
  for(let k=0;k<=along;k++)for(let j=0;j<=across;j++){
    const i=k*(width+1)
    uv.setXY(i+j,.5-.5*j/across,k/along)
    uv.setXY(i+width-j,.5+.5*j/across,k/along)
  }
  const paper=new T.MeshStandardMaterial({map:daybook(true),color:0xb9ac91,side:T.DoubleSide,roughness:.864})
  paper.userData.actor=true
  const mesh=new T.Mesh(grid,paper)
  mesh.layers.enable(1)
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=false
  return mesh
}

let page:ReturnType<typeof sheet>|undefined
export function ledgerPage(){
  return page??=sheet()
}

export function looseLeaf(root:T.Group,table:number,centre:number,scale:number){
  const mesh=ledgerPage()
  mesh.position.set(0,table,centre)
  mesh.scale.setScalar(scale)
  root.add(mesh)
  const xyz=mesh.geometry.getAttribute('position')
  const grip={point:new T.Vector3(),rotation:new T.Quaternion()}
  const tilt=new T.Euler(0,0,0,'ZXY')
  let last=-1
  return (lift:number)=>{
    if(last===lift)return grip
    last=lift
    // Follow salon.py's shorter paper block. Rotate successive strips
    // about the sewing, preserving their lengths as the far corner lags.
    for(let k=0;k<=along;k++){
      const depth=k/along,z=1-2*depth,i=k*(width+1)
      let x=0,y=0,h=0
      for(let j=0;j<=across;j++){
        const u=j/across
        const ribbon=.004*(1-T.MathUtils.smoothstep(u,.13,.256))
        const top=.015+ribbon+.024*(1-Math.exp(-11*u))+.015*Math.sin(Math.PI*u)+.0023*Math.cos(z*5.2+u*7)
        const angle=lift*(.797+1.074*u-depth*(.321+.31*(1-lift)))
        const s=Math.sin(angle),c=Math.cos(angle)
        if(j){
          x+=.223/across*c-(top-h)*s
          y+=.223/across*s+(top-h)*c
        }else y=top
        xyz.setXYZ(i+j,x,y,-.148*z-.00582)
        xyz.setXYZ(i+width-j,x+.0005*s,y-.0005*c,-.148*z-.00582)
        h=top
      }
    }
    xyz.needsUpdate=true
    mesh.geometry.computeVertexNormals()
    // Let the wrist follow both the roll and the twist under the thumb.
    const at=across-2,normal=mesh.geometry.getAttribute('normal')
    tilt.x=Math.asin(normal.getZ(at))
    tilt.z=Math.atan2(-normal.getX(at),normal.getY(at))
    grip.rotation.setFromEuler(tilt)
    grip.point.fromBufferAttribute(xyz,at).multiplyScalar(scale).add(mesh.position)
    return grip
  }
}
