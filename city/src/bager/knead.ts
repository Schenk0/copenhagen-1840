import * as T from 'three'
import {reaching} from '../handwork'
import type {armature} from '../costume'

export const bench={u:5.993,n:-6.93,depth:.504,table:.884,board:.077}
export const stroke=1.872
const dough=new T.SphereGeometry(1,28,16)
const surface=new T.MeshStandardMaterial({color:0xf6d094,roughness:.964})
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
    piece.rotation.y=.337*Math.sin(phase*.5)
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
