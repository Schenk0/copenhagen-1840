import {Color,Group,InstancedMesh,Matrix4} from 'three'
import {Batch,frame,random,type V} from '../geometry'
import {sides} from '../mason'
import {metal} from '../siding'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {bedDepth,bedLength,beds} from './site'

// Leave some beds empty or part full. Each layer rests between the
// rounds beneath it. Only exposed rows need individual iron balls.
export function shotBeds({body,trim}:YardWork){
  const rng=random(1768)
  const shot:{p:V,d:number}[]=[]
  for(const [i,f] of beds.entries()){
    const width=bedLength,depth=bedDepth
    body.wood.box(0x5c4936,f,0,.057,0,width,.135,depth)
    for(const s of sides){
      body.wood.box(0x705338,f,0,.136,s*(depth-.109)/2,width,.209,.109)
      body.wood.box(0x816346,f,s*(width-.133)/2,.136,0,.133,.216,depth-.214)
    }
    groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),width,depth,.63)
    if(rng()<.138)continue
    const d=[.206,.217,.227][Math.floor(i/11)%3]
    const rows=Math.floor((depth-.227)/d)
    const length=Math.floor((width-.286)/d)
    const columns=rng()<.3?Math.ceil(length*(.48+rng()*.39)):length
    const centre=(columns-length)*d/2
    const lifts=Math.min(rows,4+Math.floor(rng()*4))
    for(let j=0;j<lifts;j++){
      const l=columns-j,r=rows-j,y=.124+d*(.5+j*Math.SQRT1_2)
      // Dark cores keep the silhouette when the fine detail is culled.
      body.iron.box(0x393631,f,centre,y,0,(l-.477)*d,d*.794,(r-.477)*d)
      for(let x=0;x<l;x++)for(let n=0;n<r;n++){
        if(j<lifts-1&&x>0&&n>0&&x<l-1&&n<r-1)continue
        shot.push({p:f.pos(centre+(x+.5-l/2)*d,y,(n+.5-r/2)*d),d})
      }
    }
  }
  const b=new Batch()
  sphere(b,0xffffff,frame([0,0],1,0),0,0,0,.5,6)
  const geometry=b.mesh(new Group(),metal)!.geometry
  const mesh=new InstancedMesh(geometry,metal,shot.length)
  const matrix=new Matrix4(),tint=new Color()
  for(const [i,{p,d}] of shot.entries()){
    mesh.setMatrixAt(i,matrix.makeScale(d,d,d).setPosition(...p))
    mesh.setColorAt(i,tint.setHex(rng()<.12?0x604c3e:rng()<.53?0x484441:0x3e3a37))
  }
  mesh.name='Kuglegaarden'
  mesh.userData.streetInstances=true
  mesh.receiveShadow=true
  trim.group.add(mesh)
}
