import * as T from 'three'
import {propModel} from './models'
import {carried} from './ware'

// Separate the rigid parts of the existing trade.py balance. Share the
// workshop vertex buffers, including their brass and forged iron codes.
function parts(){
  const model=propModel('balance')
  if(!(model instanceof T.Mesh))throw new Error('Missing balance mesh')
  const g:T.BufferGeometry=model.geometry
  const {position:p,uv1}=g.attributes,ix=g.index!
  const post:number[]=[],beam:number[]=[],fish:number[]=[],pan:number[]=[],small:number[]=[],large:number[]=[]
  for(let i=0;i<ix.count;i+=3){
    const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2)
    const x=p.getX(a),y=p.getY(a),z=p.getZ(a),brass=uv1.getY(a)>7/128
    let part=post
    if(Math.abs(x)>.15&&(!brass||y<.22))part=x<0?fish:pan
    else if(brass&&y<.081&&z<-.098&&x>-.032)part=x>.032?small:large
    else if(brass&&y>.434&&y<.556&&(y>.468?Math.max(z,p.getZ(b),p.getZ(c))<.006:z<-.002))part=beam
    part.push(a,b,c)
  }
  function piece(index:number[],x=0,y=0,z=0){
    const geometry=new T.BufferGeometry().setIndex(index)
    for(const name in g.attributes)geometry.setAttribute(name,g.attributes[name])
    const mesh=new T.Mesh(geometry,carried)
    mesh.position.set(-x,-y,-z)
    mesh.castShadow=mesh.receiveShadow=true
    mesh.layers.enable(1)
    return mesh
  }
  return {post:piece(post),beam:piece(beam,0,.53,-.0165),
    fish:piece(fish,-.298,.512,-.0165),pan:piece(pan,.298,.486,-.0165),
    small:piece(small,.067,0,-.1315),large:piece(large,0,0,-.1315)}
}

function plaice(){
  const fish=propModel('plaice')
  if(!(fish instanceof T.Mesh))throw new Error('Missing plaice mesh')
  // Follow the shallow dish under the belly and lift the tail at the rim.
  const g:T.BufferGeometry=fish.geometry.clone(),p=g.getAttribute('position'),scale=.563
  for(let i=0;i<p.count;i++){
    const r=Math.hypot(p.getX(i),p.getZ(i))*scale
    p.setY(i,p.getY(i)+.396*Math.max(0,r-.03)+.252*Math.max(0,r-.085)+1.005*Math.max(0,r-.106))
  }
  // Accumulate face normals in floats. The workshop normals are packed into signed bytes.
  g.deleteAttribute('normal')
  g.computeVertexNormals()
  fish.geometry=g
  fish.material=carried
  fish.layers.enable(1)
  fish.position.y=-.403
  fish.scale.setScalar(scale)
  fish.rotation.y=.35
  return fish
}

function stand(){
  const rack=new T.Group(),bar=new T.Group(),catchPan=new T.Group(),pan=new T.Group(),loose=new T.Group()
  // The lid is below the hasp of the upper case. The vendor stands
  // .268 m forward of the stall's origin, just behind the near edge.
  rack.position.set(-.117,.676,.99-.268)
  rack.rotation.y=.179
  rack.scale.setScalar(.927)
  const pieces=parts()
  rack.add(pieces.post,bar,catchPan,pan,loose)
  bar.add(pieces.beam)
  bar.position.set(0,.53,-.0165)
  catchPan.add(pieces.fish,plaice())
  // Turn the scale pan on its swivel so her wrist clears the cords.
  pieces.pan.rotation.y=-.67
  pieces.pan.position.applyQuaternion(pieces.pan.quaternion)
  pan.add(pieces.pan,pieces.large)
  pieces.large.position.add(new T.Vector3(0,-.3973,.033))
  loose.add(pieces.small)
  loose.scale.setScalar(1.11)
  return rack
}

// The crowd retires distant figures. Keep the geometry for the next visit.
let template:T.Group|undefined
export function weighing(root:T.Group){
  const rack=(template??=stand()).clone()
  const [,bar,catchPan,pan,loose]=rack.children
  root.add(rack)
  rack.updateMatrix()
  const finial=new T.Vector3(0,.584,.0265).applyMatrix4(rack.matrix)
  const knob=new T.Vector3(),home=new T.Vector3(.123,0,-.151)
  // Undo the tip already sculpted into the beam. The two chains pivot
  // independently about their eyes, conserving their lengths as it rocks.
  const level=Math.atan(.013/.298)
  function move(angle:number,swing:number,transfer:number,arch:number){
    bar.rotation.z=angle+level
    catchPan.position.set(-.298,-.018,0).applyQuaternion(bar.quaternion).add(bar.position)
    pan.position.set(.298,-.044,0).applyQuaternion(bar.quaternion).add(bar.position)
    catchPan.rotation.set(-.35*swing,0,.63*swing)
    pan.rotation.set(swing,0,-.55*swing)
    loose.position.set(0,-.39845,-.025).applyQuaternion(pan.quaternion).add(pan.position).lerp(home,1-transfer)
    loose.quaternion.identity().slerp(pan.quaternion,transfer)
    loose.position.y+=.173*arch
    loose.position.z-=.172*arch
    return knob.set(0,.065,0).applyQuaternion(loose.quaternion).add(loose.position)
      .applyMatrix4(rack.matrix)
  }
  return {move,finial}
}
