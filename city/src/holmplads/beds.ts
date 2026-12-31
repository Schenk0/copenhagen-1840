import {Color,Group,InstancedMesh,Matrix4,Vector3} from 'three'
import {block,iron,tar} from '../fladen/kit'
import {Batch,frame,type Frame,type P,random} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {metal} from '../siding'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {point} from './site'

// Bauer measured 949, 894 and 340 Danish feet of beds along the west,
// north and east quays respectively in 1862. Use that *later* scale,
// allowing gaps for the crane crew, access from the guard and the bridge.
// A bed runs along +u. The pieces lie across it, off their carriages.
type Bed={f:Frame,length:number}
export const beds:Bed[]=[]
for(const [i,length] of [30,39,39,39,39,38,38,36].entries()){
  beds.push({f:point(21.86+4.622*i,35.6,Math.PI/2),length})
}
for(const v of [5.82,10.38,14.94,19.5,24.06]){
  beds.push({f:point(52.4,v),length:29},{f:point(92.1,v),length:27})
}
for(const x of [126.061,130.75]){
  beds.push({f:point(x,57,-Math.PI/2),length:28},{f:point(x,132,-Math.PI/2),length:25.5})
}

// One shared cast-iron silhouette. The open ends are dark recesses.
function casting(){
  const b=new Batch(),f=frame([0,0],1,0)
  const profile:P[]=[[-1.3,0],[-1.3,.193],[-1.22,.274],[-1.128,.274],[-1.122,.245],
    [-.332,.229],[-.312,.247],[-.241,.247],[-.234,.228],[.594,.178],[.606,.202],
    [.685,.202],[.694,.176],[1.231,.152],[1.324,.192],[1.426,.182],[1.431,.09]]
  turnings(b,0xf5eddf,f,0,0,profile,10)
  turnings(b,0x423e3d,f,0,0,[[1.431,.09],[1.25,.09],[1.25,0]],10)
  sphere(b,0xd7d1ca,f,0,-1.342,0,.104,7)
  const p=f.pos
  rod(b,0xd4cdc6,p(0,-.091,-.36),p(0,-.091,.36),.086,7)
  return b.mesh(new Group(),metal)!.geometry.rotateZ(-Math.PI/2)
}

export function ordnanceBeds(w:YardWork){
  const r=random(183904)
  const pieces:{matrix:Matrix4,colour:number}[]=[]
  for(const [j,{f,length}] of beds.entries()){
    const k=j%4===0?.822:j%4===3?.925:1
    const n=Math.floor(length/(.936*k)),step=length/n
    const course=Math.round(length/2.42)
    for(const s of sides){
      const offset=s*.704
      for(let i=0;i<course;i++){
        w.body.stone.box(i%2?0x948a79:0x9e9384,f,(i+.5)*length/course,.108,offset,length/course-.022,.184,.372)
      }
      w.body.iron.box(iron,f,length/2,.215,offset,length,.058,.144)
      for(const x of [.157,length-.157])w.body.wood.box(tar,f,x,.286,offset,.21,.17,.281)
    }
    block(f,length/2,0,length,2.77*k,.725)
    // Keep some empty places together where pieces have gone aboard.
    const gap=r()*.62+.12
    for(let i=0;i<n;i++){
      const missing=j%3===0?.235:j%3===1?.097:0
      if(Math.abs(i/n-gap)<missing*.5||r()<.063)continue
      const x=(i+.5)*step+(r()-.5)*.069
      const at=f.pos(x,.238+.221*k,(r()-.5)*.14)
      const matrix=new Matrix4().makeRotationY(Math.atan2(f.dx,f.dz)+(r()-.5)*.043)
      matrix.scale(new Vector3(k,k,k)).setPosition(...at)
      pieces.push({matrix,colour:r()<.109?0x685143:r()<.3?0x524c44:0x403f3c})
    }
  }
  const mesh=new InstancedMesh(casting(),metal,pieces.length),tint=new Color()
  for(const [i,p] of pieces.entries()){
    mesh.setMatrixAt(i,p.matrix)
    mesh.setColorAt(i,tint.setHex(p.colour))
  }
  mesh.name='Kanonladene'
  mesh.userData.streetInstances=true
  mesh.receiveShadow=mesh.castShadow=true
  w.body.group.add(mesh)
}
