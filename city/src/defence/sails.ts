import * as T from 'three'
import {Batch,type V} from '../geometry'
import {metal,timber} from '../siding'
import {beam} from '../timbers'
import {rod} from '../moulding'
import type {Mill} from './avenue'
import {dimensions,windward} from './wind'
import {dressSail,flax,sailTime} from './dug'

const oak=0x785437,rail=0x967555,tar=0x4c3a2b,iron=0x362f27
const {cos,sin,PI}=Math
const forms=new Map<string,T.Group>()

// A pair of continuous stocks pass through the narrow end of the shaft.
// The four lattice frames retain their twist even when the canvas is off.
function wheel(size:number,reef:number){
  const key=size+'/'+reef,cached=forms.get(key)
  if(cached)return cached.clone()
  const assembly=new T.Group()
  const stock=new Batch(),cloths=new Batch(),ferrules=new Batch()
  const scale=size/13.518

  const head=(x:number,y:number,n:number):V=>[x*scale,y*scale,n*scale]
  beam(stock,tar,head(0,0,-.572),head(0,0,1.356),.98*scale,1.041*scale,.091)
  for(const z of [-.512,.469,.824,1.19]){
    beam(ferrules,iron,head(0,0,z),head(0,0,z+.121),1.019*scale,1.067*scale,.104)
  }
  rod(ferrules,0x645039,head(0,0,-.73),head(0,0,-.55),.172*scale,10)
  const counts=size<10?18:22
  for(let i=0;i<4;i++){
    const a=PI*.5*i
    const f=(x:number,y:number,n:number)=>head(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),n+(i%2?.162:-.162))
    const start=2.411,span=13.414-start
    const point=(r:number,s:number,d=0)=>{
      const x=s*(2.047-.223*r)
      // A steeper setting nearer the shaft, reducing towards the tip.
      // The top arm travels towards +X. The narrow board leads,
      // the canvas trails to -X, pressing back onto the lattice.
      return f(-x,start+r*span,d-.063+x*(.366-.243*r))
    }
    beam(stock,tar,f(0,.044,0),f(0,6.716,0),.386*scale,.312*scale,.022)
    beam(stock,oak,f(.034,5.636,-.062),f(.034,13.518,-.062),.232*scale,.191*scale,.013)
    for(const y of [.688,.868,2.184,5.834,6.366,6.643,8.993]){
      const near=y<6.7
      beam(ferrules,iron,f(0,y,-.021),f(0,y+.082,-.021),
        (near?.425:.278)*scale,(near?.398:.247)*scale,.014)
    }
    for(let j=0;j<=counts;j++){
      const r=j/counts
      beam(stock,j%3?rail:oak,point(r,-.217),point(r,1.015),.052*scale,.048*scale,0)
    }
    for(const s of [-.209,.342,.679,1]){
      const w=s<0?.117:.056
      beam(stock,s<0?tar:rail,point(0,s,.031),point(1,s,.031),w*scale,.069*scale,0)
    }
    // The leading boards sit in sections between the end rail and the
    // stock. Their exposed edge is paler than the tarred back.
    for(let j=0;j<4;j++){
      const lo=j/4,hi=lo+.249
      const edge=(r:number,s:number)=>point(r,s,-.061+.028*s)
      const tone=[0x865535,0x96673f,0x9b704d,0xaf8055][j]
      stock.quad(tone,edge(lo,-.193),edge(lo,-.024),edge(hi,-.024),edge(hi,-.193),.28,1)
      stock.quad(0xd0ae79,edge(lo,-.219),edge(lo,-.193),edge(hi,-.193),edge(hi,-.219))
    }
    dressSail(cloths,stock,point,reef,i,scale)
  }
  stock.mesh(assembly,timber)
  ferrules.mesh(assembly,metal)
  cloths.mesh(assembly,flax)
  assembly.userData.moving=true
  forms.set(key,assembly)
  return assembly.clone()
}

export function blades(parent:T.Group,mill:Mill,id:number){
  const f=windward(mill.at)
  const {hub,nose,reach,tilt}=dimensions(mill)
  const shaft=new T.Group()
  shaft.position.set(...f.pos(0,hub,nose))
  shaft.rotation.order='YXZ'
  shaft.rotation.y=-Math.atan2(f.dz,f.dx)
  shaft.rotation.x=tilt
  const rotor=wheel(reach,!mill.period?1:id===0?.34:id%3===0?.19:0)
  rotor.name=mill.name+' · vinger'
  shaft.add(rotor)
  parent.add(shaft)
  return (time:number)=>{
    sailTime.value=time
    const advance=time+.368*sin(.42*time+id)+.103*sin(.891*time-1.719*id)
    rotor.rotation.z=mill.start-(mill.period?advance*PI*2/mill.period:0)
  }
}
