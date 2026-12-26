import * as T from 'three'
import {Batch,type V} from '../geometry'
import {metal,timber} from '../siding'
import {texture} from '../surfaces'
import {beam} from '../timbers'
import {rod} from '../moulding'
import type {Mill} from './avenue'
import {dimensions,windward} from './wind'
import linen from '../../assets/details/rough_linen.webp'
import twill from '../../assets/details/rough_linen-n.webp'

const flax=new T.MeshStandardMaterial({map:texture(linen,true),normalMap:texture(twill),
  vertexColors:true,side:T.DoubleSide,roughness:.962,normalScale:new T.Vector2(.383,.383)})
flax.userData.preload=true
const oak=0x5c402c,rail=0x846347,tar=0x3e3025,iron=0x362f27
const {cos,sin,PI}=Math

// A pair of continuous stocks pass through the narrow end of the shaft.
// The four lattice frames retain their twist even when the canvas is off.
function wheel(size:number,cloth:number){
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
      return f(x,start+r*span,d-.063+x*(.366-.243*r))
    }
    beam(stock,tar,f(0,.044,0),f(0,6.716,0),.386*scale,.312*scale,.022)
    beam(stock,oak,f(-.034,5.636,-.062),f(-.034,13.518,-.062),.232*scale,.191*scale,.013)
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
    // A solid leading board makes a narrow lip opposite the canvas.
    stock.quad(oak,point(0,-.2,-.037),point(0,-.024,-.037),point(1,-.024,-.037),point(1,-.2,-.037),.28,4)
    if(!cloth)continue
    const stop=cloth===1?.96:.63
    const sheet=(r:number,s:number)=>{
      const width=.062+s*(stop-.062)
      const fullness=.057*(.4+.6*r)*sin(PI*s)+.018*sin(counts*PI*r)**2
      return point(r,width,-.084+fullness)
    }
    const panels=7
    for(let j=0;j<counts;j++)for(let k=0;k<panels;k++){
      const u=j/counts,v=(j+1)/counts,l=k/panels,h=(k+1)/panels
      const tint=(i+k)%3===0?0xc0ad8e:k===2?0xdfd5c1:0xd9c8a9
      cloths.quad(tint,sheet(u,l),sheet(u,h),sheet(v,h),sheet(v,l),.422,.818)
      if(k===panels-1&&j%2===0)rod(ferrules,0x856647,sheet(u,1),point(u,1,.036),.014*scale,4)
    }
  }
  stock.mesh(assembly,timber)
  ferrules.mesh(assembly,metal)
  cloths.mesh(assembly,flax)
  assembly.userData.moving=true
  return assembly
}

export function blades(parent:T.Group,mill:Mill,id:number){
  const f=windward(mill.at)
  const {hub,nose,reach,tilt}=dimensions(mill)
  const shaft=new T.Group()
  shaft.position.set(...f.pos(0,hub,nose))
  shaft.rotation.order='YXZ'
  shaft.rotation.y=-Math.atan2(f.dz,f.dx)
  shaft.rotation.x=tilt
  const rotor=wheel(reach,mill.period?id===0?2:1:0)
  rotor.name=mill.name+' · vinger'
  shaft.add(rotor)
  parent.add(shaft)
  return (time:number)=>{
    const advance=time+.368*sin(.42*time+id)+.103*sin(.891*time-1.719*id)
    rotor.rotation.z=mill.start-(mill.period?advance*PI*2/mill.period:0)
  }
}
