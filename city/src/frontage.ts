import {shifted} from './mason'
import {laneDrain} from './pistol/plan'
import {MarketCloth} from './marketCloth'
import * as T from 'three'
import { Batch, type P, dist } from './geometry'
import { houses } from './world'
import { designs, streetSide, type Front } from './designs'
import { metal,stone,timber } from './siding'
import { finishFront,casement } from './detail'
import { lettering, shade, notice,paintFront } from './shop'
import { solid } from './materials'
import { gutter, channel } from './gutter'

type Cluster={centre:P; fronts:Front[];reach:number; group?:T.Group}
const clusters=new Map<string,Cluster>()
const metres=24
function register(front:Front){
  const [x,z]=front.face.point(front.w*.5,0).map(v=>(Math.floor(v/metres)+.5)*metres)
  const id=x+','+z
  if(!clusters.has(id))clusters.set(id,{centre:[x,z],fronts:[],reach:44})
  const block=clusters.get(id)!
  block.fronts.push(front)
  block.reach=Math.max(block.reach,35+front.w*.5)
}

for(const [i,front] of designs.entries()){
  if(front.madeByHand)continue
  register(front)
  const p=houses[i][1]
  for(const end of front.ends)register(streetSide(front,p,end))
}

function build(fronts:Front[]){
  const group=new T.Group()
  group.userData.fixedWorld=true
  group.name='Street joinery'
  const wood=new Batch(),ashlar=new Batch(),iron=new Batch(),stream=new Batch(),bits=new Batch()
  const letters=new Batch(),cloth=new MarketCloth(),glazed=new Batch()
  for(const front of fronts){
    const {face,w,door,seed}=front
    finishFront(wood,ashlar,iron,glazed,front)
    if(door>=0){
      paintFront(front,letters,wood)
      notice(group,front.key,wood,iron)
      if(!front.survey)shade(front,cloth,iron)
    }
    if(!laneDrain(front)){
      const start=front.entry?.cellar?front.bw:0
      gutter(wood,ashlar,stream,bits,start?shifted(face,start,0):face,w-start,door-start,seed)
    }
  }
  glazed.mesh(group,casement,false)
  letters.mesh(group,lettering,false)
  cloth.mesh(group)
  wood.mesh(group,timber)
  ashlar.mesh(group,stone)
  iron.mesh(group,metal)
  stream.mesh(group,channel,false)
  bits.mesh(group,solid,false)
  return group
}

let previous:P=[Infinity,Infinity]
export function nearbyWork(scene:T.Scene,pos:P){
  if(dist(pos,previous)<2)return
  previous=pos
  for(const c of clusters.values()){
    const reach=dist(c.centre,pos)-c.reach
    if(reach<=0&&!c.group){
      c.group=build(c.fronts)
      scene.add(c.group)
    }else if(c.group){
      c.group.visible=reach<5
      if(reach>25){
        for(const child of c.group.children)if(child instanceof T.Mesh)child.geometry.dispose()
        scene.remove(c.group)
        c.group=undefined
      }
    }
  }
}
