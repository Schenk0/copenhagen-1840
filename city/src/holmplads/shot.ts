import {Color,Group,InstancedMesh,Matrix4} from 'three'
import {block,oak,tar} from '../fladen/kit'
import {Batch,frame,type Frame,type V} from '../geometry'
import {sides} from '../mason'
import {metal} from '../siding'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'

// One cast-iron mesh for all the shot. Leave out the hidden centres of
// the piles and keep their timber beds in the ordinary workshop batches.
export function stacks({body,trim}:YardWork,plinths:[Frame,number,number][]){
  const xyz:V[]=[]
  for(const [f,width,depth] of plinths){
    const step=.232
    for(const s of sides){
      body.wood.box(tar,f,0,.071,s*step*depth/2,width*step+.079,.143,.089)
      body.wood.box(oak,f,s*step*width/2,.071,0,.093,.149,depth*step+.091)
    }
    for(let j=0;j<depth;j++){
      const l=width-j,h=depth-j
      for(let x=0;x<l;x++)for(let n=0;n<h;n++){
        if(x>0&&n>0&&x<l-1&&n<h-1)continue
        xyz.push(f.pos((x+.5-l*.5)*step,.124+.164*j,(n+.5-h*.5)*step))
      }
    }
    block(f,0,0,step*width+.094,step*depth+.091,.829)
  }
  const b=new Batch()
  sphere(b,0xffffff,frame([0,0],1,0),0,0,0,.115,7)
  const geometry=b.mesh(new Group(),metal)!.geometry
  const mesh=new InstancedMesh(geometry,metal,xyz.length),matrix=new Matrix4(),tint=new Color()
  for(const [i,p] of xyz.entries()){
    mesh.setMatrixAt(i,matrix.makeTranslation(...p))
    mesh.setColorAt(i,tint.setHex(i%7===0?0x614d39:i%3===0?0x383531:0x43403e))
  }
  mesh.name='Kugler'
  mesh.userData.streetInstances=true
  mesh.receiveShadow=mesh.castShadow=true
  trim.group.add(mesh)
}
