import * as T from 'three'
import {reaching} from '../handwork'
import type {armature} from '../costume'

export const bench={u:5.993,n:-6.93,depth:.504,table:.884,board:.077}
export const stroke=1.872

// Draw a rolled lip into the far side and two hollows just under the
// heels of the palms. The flour stays on the same folds as they stretch.
function lump(){
  const shape=new T.SphereGeometry(1,32,22),p=shape.attributes.position
  const colors=[],honey=new T.Color(0xe4c18c),flour=new T.Color(0xffedcd),dye=new T.Color()
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const seam=z-.582+.092*Math.cos(x*7)+.043*x
    const lip=Math.exp(-seam*seam*128)*Math.max(0,y)
    const press=Math.exp(-23*((Math.abs(x)-.378)**2+(z+.216)**2))*Math.max(0,y)
    const fold=.513*Math.sin(9*x+6*z)+.251*Math.sin(14*z-3*y)
    p.setXYZ(i,x*(1+.033*fold),y-.179*lip-.117*press+.046*fold,z*(1+.067*fold)-.07*lip)
    dye.copy(honey).lerp(flour,.48+fold*.48).multiplyScalar((1-.319*lip)*(.85+.15*y))
    colors.push(dye.r,dye.g,dye.b)
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  shape.computeVertexNormals()
  return shape
}

const dough=lump()
// Match the two-sided finish already in use on handheld wares. A new
// shader here otherwise links in the middle of the approach to Løvstræde.
const surface=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.964})
surface.userData.actor=true
const turn=Math.PI*2

// The board is fixed. Each palm follows the top of the same lump as it is
// pushed forwards, pressed flat and folded over for the next stroke.
export function kneading(root:T.Group,pose:ReturnType<typeof armature>){
  const piece=new T.Mesh(dough,surface)
  root.add(piece)
  piece.name='Hvededeig'
  piece.layers.enable(1)
  piece.castShadow=piece.receiveShadow=true
  const palm=new T.Vector3(),hand=new T.Quaternion(),tilt=new T.Euler()
  const touch=reaching(pose)
  const {spine,chest,pelvis,head}=pose
  return (time:number)=>{
    const phase=time/stroke*turn
    const press=.5-.5*Math.cos(phase)
    const fold=Math.max(0,-Math.sin(phase))
    const turnOver=.032*Math.sin(phase*.5)
    const h=.077-.033*press+.008*fold
    const forward=bench.depth-.067+.115*press
    const board=bench.table+bench.board
    piece.scale.set(.159+press*.016,h,.103+.049*press)
    piece.position.set(turnOver*.6,board+h*.674,forward)
    piece.rotation.set(.194*fold,.337*Math.sin(phase*.5),0,'YXZ')
    pelvis.bone.position.z=.044*press
    spine.bone.rotation.set(.298+.168*press,.113*turnOver,.054*Math.cos(phase*.5))
    chest.bone.rotation.set(.093+.074*press,.173*turnOver,.022*fold)
    head.bone.rotation.x=.417-.192*press+.074*Math.cos(phase*.5)
    for(const [i,{s}] of pose.sides.entries()){
      palm.set(s*(.055+.039*fold)+turnOver,board+h*1.41+.015+.035*fold,forward-.031+.032*fold+s*.016)
      hand.setFromEuler(tilt.set(-1.323+.224*fold,-s*(.169+.24*fold),s*.137,'YXZ'))
      touch(i,palm,hand)
    }
  }
}
