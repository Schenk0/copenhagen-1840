import * as T from 'three'
import {resident} from '../crowd'
import {Batch,frame} from '../geometry'
import {iron} from '../holmen/stonework'
import {sides} from '../mason'
import {propModel} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {beam,ring} from '../timbers'
import {carried} from '../ware'
import type {YardWork} from '../wing'
import {prop} from '../world'
import type {Hoist} from './storehouse'

const rope=0xa58354,oak=0x5e4836
const tackle=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide})
const cord=new T.MeshStandardMaterial({color:rope,roughness:.91})
tackle.userData.actor=cord.userData.actor=true
const line=new T.CylinderGeometry(.019,.019,1,7)
const local=frame([0,0],1,0),eye=1.521
const lifts:((t:number)=>void)[]=[]

// Barrel hitch. The sling runs underneath the cask, comes up the sides
// and is seized around its shoulders below the upper hoop.
function sling(){
  const crate=new T.Group()
  crate.add(propModel('cask'))
  const b=new Batch()
  for(const s of sides){
    rod(b,rope,[s*.351,.002,0],[s*.386,.458,0],.024)
    rod(b,rope,[s*.386,.458,0],[s*.361,.704,0],.024)
    rod(b,rope,[s*.361,.704,0],[0,eye-.101,0],.027)
    ring(b,rope,local,s*.362,.698,0,.044,.022,0,9)
  }
  rod(b,rope,[-.363,0,0],[.363,0,0],.024)
  for(const y of [.68,.709])ring(b,rope,local,0,y,0,.367,.021,Math.PI*.5,19)
  ring(b,iron,local,0,eye-.041,0,.083,.023)
  b.post(0x653f1f,[0,0],eye,eye+.111,.055,.041)
  b.mesh(crate,tackle)
  crate.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    if(o.geometry.hasAttribute('uv1'))o.material=carried
    o.castShadow=o.receiveShadow=true
    o.layers.enable(1)
  })
  return crate
}

export function hoisting({body,trim}:YardWork,h:Hoist,offset:number){
  const {f,x,y,n,land}=h
  // The winch is inside the loft, the descending line tangent to the sheave.
  const reach=n+.163,seat=.153,ledge=.789
  resident(f.point(x+.422,-.226),Math.atan2(f.dz,-f.dx)+.447,3,'stoop',land)
  rod(body.wood,rope,f.pos(x,y+.135,-.028),f.pos(x,y+.135,n),.023)
  for(const s of sides){
    body.wood.box(oak,f,x+s*.359,seat*.5,reach,.144,seat,.996)
    beam(trim.wood,oak,f.pos(x+s*.517,land-1.026,0),f.pos(x+s*.517,land-.14,ledge-.141),.111,.128)
  }
  for(let i=0;i<5;i++){
    body.wood.box(0x846645,f,x,seat-.016,reach+(i-2)*.188,1.116,.061,.182)
    body.wood.box(0x634733,f,x,land-.042,ledge*(i+.5)/5,1.263,.084,ledge/5-.004)
  }
  prop(rectangle(f,x,reach*.5+.293,1.29,reach+.543))
  const axes=new T.Group(),[a,b]=f.point(x,0)
  axes.position.set(a,0,b)
  axes.rotation.y=-Math.atan2(f.dz,f.dx)
  body.group.add(axes)
  const cask=sling(),fall=new T.Mesh(line,cord)
  fall.layers.enable(1)
  fall.castShadow=fall.receiveShadow=true
  axes.add(cask,fall)
  const up=new T.Vector3(0,1,0),pull=new T.Vector3()
  const rise=land-seat+.118,haul=rise*2.519,rest=6.1+offset*.13
  const duration=haul*2+rest+8.832
  function move(clock:number){
    const t=(clock+offset)%duration
    const u=T.MathUtils.smoothstep(t,0,haul)-T.MathUtils.smoothstep(t,haul+rest,haul*2+rest)
    const raised=T.MathUtils.smoothstep(u,0,.023),draw=T.MathUtils.smoothstep(u,.958,1)
    const height=seat+.03+u*rise
    const sway=.111*raised*(1-.79*draw)
    const side=sway*Math.sin(clock*1.336+offset)
    const towards=reach-1.158*draw+sway*.73*Math.cos(clock*1.233)
    cask.position.set(side,height,-towards)
    cask.rotation.y=.283*raised*Math.sin(clock*.532+offset)
    pull.set(-side,y-height-eye,towards-reach)
    fall.position.copy(cask.position).addScaledVector(pull,.5)
    fall.position.y+=eye
    fall.scale.y=pull.length()
    fall.quaternion.setFromUnitVectors(up,pull.normalize())
  }
  move(0)
  lifts.push(move)
}

export function animateNyhavn(t:number){
  for(const move of lifts)move(t)
}
