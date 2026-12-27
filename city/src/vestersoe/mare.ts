import * as T from 'three'
import {draught} from '../draught'
import {Activity} from '../exercits/activity'
import {box} from '../faelled/site'
import {floor} from '../faelled/yard'
import {dist,type P} from '../geometry'
import {under} from '../wain'
import {prop} from '../world'
import {mare} from './site'

const {sin,atan2,cos}=Math
const smooth=T.MathUtils.smoothstep

// The pulling horse normally holds its head up. Ease the junction
// between the shoulder and cheek across a wider patch for grazing.
// Share the coat and vertices. Only this animal has different weights.
function grazingSkin(m:T.SkinnedMesh,horse:ReturnType<typeof draught>){
  const base=m.geometry
  const g=new T.BufferGeometry()
  g.setIndex(base.index)
  Object.assign(g.attributes,base.attributes)
  const {position:p,uv1}=base.attributes
  const joints=base.attributes.skinIndex.clone(),weights=base.attributes.skinWeight.clone()
  const [chest,neck,head]=[horse.body,horse.neck,horse.head].map(b=>m.skeleton.bones.indexOf(b))
  g.setAttribute('skinIndex',joints)
  g.setAttribute('skinWeight',weights)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i)
    if(x<.293||x>1.071||y<.911||uv1.getX(i)>=1/32)continue
    const stretch=smooth(x+.44*(y-1.42),.34,.836)*smooth(y,.929,1.41)
    const cheek=smooth(x-.075*(y-1.58),.799,1.011)
    joints.setXYZW(i,chest,neck,head,0)
    weights.setXYZW(i,(1-stretch)*(1-cheek),stretch*(1-cheek),cheek,0)
  }
  return g
}

export function grazing(parent:T.Group){
  const gate=new Activity('En hvid Hest ved Søen')
  const horse=draught(6,false)
  const {root,head,neck,body}=horse
  const poll=head.position.clone(),shoulder=neck.position.clone()
  const p=mare.point(0,0)
  gate.position.set(mare.x,floor(mare)+.012,mare.z)
  gate.rotation.y=-atan2(mare.dz,mare.dx)
  gate.add(root)
  parent.add(gate)
  under(gate,0,0,2.733,1.085)
  prop(box(mare,.132,0,2.758,1.048))
  const skins=root.children.filter((v):v is T.SkinnedMesh=>v instanceof T.SkinnedMesh)
  const shapes=new Map<T.BufferGeometry,T.BufferGeometry>()
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(eye,p)
    gate.visible=d<109
    if(!gate.visible){last=-1;return}
    if(d>24&&last>=0&&time-last<(d>59?.144:.067))return
    last=time
    horse.update(time,0,0,d)
    for(const m of skins){
      let shape=shapes.get(m.geometry)
      if(!shape){
        shape=grazingSkin(m,horse)
        shapes.set(m.geometry,shape)
        shapes.set(shape,shape)
      }
      m.geometry=shape
    }

    // Nibble, lift the poll to listen, then go on feeding. A player
    // approaching closely also draws the horse's attention.
    const u=time%18.724
    const lift=smooth(u,9.613,10.856)-smooth(u,13.119,15.137)
    const graze=(1-lift)*smooth(d,2.189,5.121)
    const angle=1.164+.033*sin(2.26*time)+.013*sin(6.513*time)
    body.rotation.z-=.067*graze
    neck.position.copy(shoulder)
    neck.position.x+=.112*graze
    neck.position.y-=.036*graze
    head.position.copy(poll)
    head.position.x+=.13*graze
    head.position.y+=.021*graze
    neck.rotation.z+=(-angle-neck.rotation.z)*graze
    neck.rotation.y+=.117*sin(1.134*time)*graze+.171*lift
    head.rotation.z+=(angle-.435+.023*cos(4.151*time)-head.rotation.z)*graze
    head.rotation.y+=.071*sin(2.377*time)*graze+.164*lift
  }
}
