import * as T from 'three'
import {random,type Frame} from '../geometry'
import {cards,cases,shelves} from './cabinets'
import {Labels} from './labels'
import {axis,counter} from './plan'

const ivory=0xfffaeb,gilt=0xc99747,cobalt=0x304761
const porcelain=[
  [.002,.249,ivory],[.018,.281,ivory],[.033,.281,gilt],[.044,.281,gilt],
  [.049,.281,ivory],[.738,.281,ivory],[.761,.279,ivory],[.78,.247,cobalt],
  [.794,.286,cobalt],[.82,.29,gilt],[.836,.292,gilt],[.851,.274,ivory],
  [.885,.126,ivory],[.893,.055,gilt],[.942,.056,gilt],[.966,.082,gilt],[1,0,gilt]
]
const glass=[
  [0,.175,0xafa099],[.024,.215,0xe7dacf],[.492,.215,0xffffff],
  [.552,.198,0xffffff],[.614,.108,0xffffff],[.655,.089,0xffffff],
  [.749,.087,0xffffff],[.758,.115,0xffffff],[.811,.115,0xffffff],
  [.819,.066,0x827464],[.882,.062,0xf5ebd9],[.922,.097,0xffffff],[.995,.096,0xffffff],[1,0,0xffffff]
]

type Placement={f:Frame;x:number;y:number;n:number;h:number;w:number;turn:number;tint:number}

function vessels(parent:T.Group,rows:Placement[],bottle:boolean){
  const profile=bottle?glass:porcelain
  const shape=new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),12)
  const colour=new T.Color(),vectors:number[]=[]
  for(let i=0;i<shape.attributes.position.count;i++){
    colour.setHex(profile[i%profile.length][2])
    vectors.push(colour.r,colour.g,colour.b)
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(vectors,3))
  const glaze=new T.MeshStandardMaterial({roughness:bottle?.146:.27,metalness:bottle?.11:.028,vertexColors:true})
  const mesh=new T.InstancedMesh(shape,glaze,rows.length)
  const matrix=new T.Matrix4(),size=new T.Vector3(),position=new T.Vector3()
  const yaw=new T.Quaternion(),up=new T.Vector3(0,1,0)
  for(const [i,{f,x,y,n,h,w,turn,tint}] of rows.entries()){
    position.set(...f.pos(x,y,n))
    yaw.setFromAxisAngle(up,Math.atan2(f.dz,-f.dx)+turn)
    mesh.setMatrixAt(i,matrix.compose(position,yaw,size.set(w,h,w)))
    mesh.setColorAt(i,colour.setHex(tint))
  }
  mesh.name=bottle?'Standglas':'Apotekerkrukker'
  mesh.receiveShadow=true
  parent.add(mesh)
}

export function stock(parent:T.Group){
  const labels=new Labels()
  const jars:Placement[]=[],bottles:Placement[]=[]
  const rng=random(184071)
  const tints=[0x3e5646,0x713b1e,0x374463,0x607a67,0x4d3021]
  function place(p:Placement,bottle:boolean,index:number){
    const {f,x,y,n,h,w,turn}=p
    const radius=(bottle?.215:.281)*w
    labels.jar(f,x,y,n,h,radius,turn,bottle,index)
    if(bottle)bottles.push(p)
    else jars.push(p)
  }

  let label=0
  for(const {f,l,w,count} of cases){
    const width=w/count,cols=Math.round(width/.326),gap=(width-.086)/cols
    for(let i=0;i<count;i++){
      const side=l+width*i
      for(const y of cards)for(let k=0;k<cols;k++){
        labels.drawer(f,side+.043+gap*(k+.5),y,gap*.568,label++)
      }
      for(const [j,y] of shelves.entries()){
        const bottle=j===1||(j===0||j===3?i%2===1:j===4)
        const height=[.238,.247,.257,.281,.306][j]
        const span=width-.149
        const units=Math.floor(span/(height*(bottle?.523:.681)))
        const step=span/units
        const empty=rng()<.378?Math.floor(rng()*units):-1
        const tint=tints[Math.floor(rng()*tints.length)]
        for(let k=0;k<units;k++){
          if(k===empty)continue
          const x=side+.0745+step*(k+.5)+.011*(rng()-.5)
          const n=(j?.203:.229)+.015*(rng()-.5)
          const h=height*(.936+.093*rng())
          const w=h*(.959+.063*rng())
          const turn=.164*(rng()-.5)
          const colour=bottle?(rng()<.164?tints[(j+k)%5]:tint):rng()<.5?0xfff9ec:0xfffefd
          place({f,x,y,n,h,w,turn,tint:colour},bottle,label++)
        }
      }
    }
  }
  // One jar has been carried to the workbench. Group the smaller
  // stoppered bottles at the end of the counter facing the customer.
  const {y,n}=counter
  for(const [x,z,h,turn,tint,id] of [
    [7.329,-.078,.272,.19,0xffffff,0],
    [7.609,-.148,.238,-.187,0x704428,9],
    [7.817,-.081,.203,.273,0x3c5a4a,10],
    [7.644,.089,.142,.318,0x754421,1],
    [4.131,-.151,.194,-.263,0x385358,2]
  ]){
    place({f:axis,x,y,n:n+z,h,w:h,turn,tint},tint!==0xffffff,id)
  }
  vessels(parent,jars,false)
  vessels(parent,bottles,true)
  labels.finish(parent)
}
