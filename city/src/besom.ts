import * as T from 'three'
import {Batch,random,type V} from './geometry'
import {rod} from './moulding'
import {timber} from './siding'
import type {sweepMotion} from './sweepMotion'

const wood=timber.clone()
wood.onBeforeCompile=timber.onBeforeCompile
wood.userData.actor=true
const knot=.301
const up=new T.Vector3(0,1,0)

function bind(){
  const pole=new Batch(),brush=new Batch(),rng=random(18401)
  pole.post(0xbb8b55,[0,0],.323,1.45,.016,.013,12)
  pole.post(0xd2aa78,[0,0],1.45,1.457,.013,.009,12)
  pole.post(0x56391e,[0,0],.258,.384,.039,.034,11)
  const bark=[0x724629,0x95623c,0x5a3d25,0x855634,0xb18453,0x69442d]
  // The cut ends stand proud of two turns of binding. Leave the finer
  // branches below the ties long enough to fork and fan out on the stones.
  for(let i=0;i<88;i++){
    const angle=i*2.399,r=Math.sqrt(rng()),a=r*Math.cos(angle),b=r*Math.sin(angle)
    const dye=bark[i%bark.length]
    if(i<32){
      const x=.036*Math.cos(angle),z=.036*Math.sin(angle)
      rod(pole,dye,[x,.265,z],[.862*x,.397+.03*rng(),.862*z],.0048,4)
    }
    const mid:V=[a*.053,.117+.086*rng(),b*.064]
    const tip:V=[a*.074,.001+.023*rng()**4,b*.111]
    rod(brush,dye,[a*.035,knot,b*.035],mid,.0041,3)
    rod(brush,dye,mid,tip,.0031,3)
    rod(brush,dye,mid,[tip[0]+.043*(rng()-.5),.002+.052*rng()**3,tip[2]+.046*(rng()-.5)],.002,3)
  }
  for(const y of [.271,.353]){
    const r=y<.3?.044:.041
    for(let i=0;i<4;i++)pole.post(i%2?0xc39a5e:0xa27b4f,[0,0],y+.006*i,y+.006*i+.006,r,r-.0016,14)
  }
  const body=new T.Group()
  pole.mesh(body,wood)!.layers.enable(1)
  brush.mesh(body,wood)!.layers.enable(1)
  return body
}

let template:T.Group|undefined
export function besom(root:T.Group){
  const broom=(template??=bind()).clone()
  root.add(broom)
  const [pole,brush]=broom.children
  brush.matrixAutoUpdate=false
  // Shear the flexible bundle between the knot and the paving. Its tips
  // stay flat while the stick leans and the twigs trail the pull.
  return (axis:T.Vector3,{x,z,lift,load}:ReturnType<typeof sweepMotion>)=>{
    const dx=.042*load,dy=.016*load,dz=.017*load
    pole.position.set(x-dx,lift-dy,z-dz)
    pole.quaternion.setFromUnitVectors(up,axis)
    brush.matrix.set(
      1+.08*load,axis.x-dx/knot,0,x,
      0,axis.y-dy/knot,0,lift,
      0,axis.z-dz/knot,1+.11*load,z,
      0,0,0,1)
    brush.matrixWorldNeedsUpdate=true
    return pole
  }
}
