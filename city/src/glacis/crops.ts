import * as T from 'three'
import {Batch,frame,type V,type Frame,random} from '../geometry'
import {resident} from '../crowd'
import {Work} from '../mason'
import {dress} from '../models'
import {stand} from '../placement'
import {estate} from './lots'

const {sin,cos}=Math
function plot(id:number,u:number,n:number){
  const f=estate(id)
  return frame(f.point(u,n),f.dx,f.dz)
}
export const plots=[plot(16,-11,-21),plot(18,1,-17),plot(21,-11,0),plot(21,11,0)]
export function furrows(g:CanvasRenderingContext2D){
  for(const f of plots){
    g.beginPath()
    for(const [x,n] of [[-9,-11],[9,-11],[9,11],[-9,11]])g.lineTo(...f.point(x,n))
    g.fillStyle='#750074'
    g.fill()
    for(let i=0;i<6;i++){
      const n=-9+3.6*i
      g.strokeStyle='#ff00ef'
      g.lineWidth=2.61
      g.beginPath()
      g.moveTo(...f.point(-7.74,n))
      g.lineTo(...f.point(7.74,n))
      g.stroke()
    }
  }
}

export function leafCluster(){
  const batch=new Batch(),r=random(9132)
  for(let i=0;i<11;i++){
    const a=2.39996*i+r()*.151,open=i/11
    const base=0x5c6927,upper=[0x69783c,0x697136,0x758647,0x839956][i%4]
    function vertex(j:number,k:number):V{
      const t=j/4,f=k/2
      const spread=.139*(.657+.359*open)*sin(t*2.941)*f
      const x=.111*sin(t*2.981)+open*open*(.058*t+.219*t*t)
      const h=.025+.277*t-.19*t*open**3-.049*f*f*t+.012*sin(13.319*k+t*22.75+i)
      return [cos(a)*x-sin(a)*spread,h,sin(a)*x+cos(a)*spread]
    }
    for(let j=0;j<4;j++)for(let k=-2;k<2;k++)
      batch.quad(j?upper:base,vertex(j,k),vertex(j+1,k),vertex(j+1,k+1),vertex(j,k+1))
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(batch.xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(batch.rgb,3))
  geo.computeVertexNormals()
  return geo
}

// Tightly wound straw skeps with an entrance below the lowest coil.
export function beeStand(work:Work,f:Frame){
  const {wood}=work
  const n=6.52
  for(const x of [8.44,11.347]){
    for(const k of [-.421,.421])wood.post(0x584634,f.point(x,n+k),0,.512,.077,.071,7)
  }
  for(const k of [-.356,0,.356])wood.box(0x7d6948,f,9.89,.52,n+k,3.54,.08,.349)
  for(const x of [8.677,9.479,10.288,11.116]){
    for(let j=0;j<16;j++){
      const rad=.316*Math.sqrt(1-(j/16)**3)
      const h=.56+j*.046
      wood.post(j%3?0xa57441:0x9e733a,f.point(x,n),h,h+.029,rad*.941,rad,13)
      wood.post(0xb28848,f.point(x,n),h+.029,h+.049,rad,rad*.889,13)
    }
    wood.box(0x342217,f,x,.605,n-.319,.132,.066,.032)
  }
}
export function growCrops(parent:T.Group){
  const geo=leafCluster(),material=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
  const m=new T.Matrix4(),ink=new T.Color(),r=random(184121)
  for(const [i,f] of plots.entries()){
    const work=new Work(),put=stand(f),fruit=dress(f)
    const head=new T.InstancedMesh(geo,material,6*3*22)
    head.name='Amagerkål'
    head.receiveShadow=head.castShadow=true
    head.count=0
    for(let j=0;j<6;j++){
      const n=-9+j*3.6
      const stage=(j*3+i*2)%7
      for(const row of [-.742,0,.742]){
        for(let l=0;l<22;l++){
          if(r()<(stage===0?.71:.053))continue
          const x=(l-10.5)*.732+(r()-.5)*.129
          const k=n+row+(r()-.5)*.111
          const scale=(.737+stage*.051)*(.806+r()*.388)
          m.makeRotationY(r()*6.283).scale(new T.Vector3(scale,scale,scale))
          m.setPosition(...f.pos(x,.053,k))
          head.setMatrixAt(head.count,m)
          head.setColorAt(head.count++,ink.setHex(j%2?0xbecde3:0xf7eeae).multiplyScalar(.82+.412*r()))
        }
        for(const x of [-7.982,7.982])work.wood.post(0x836444,f.point(x,n+row),.001,.317,.028,.021,5)
      }
    }
    head.computeBoundingSphere()
    work.group.add(head)
    if(i===3)beeStand(work,f)
    for(const k of [-4,0,4])fruit('cabbage',-7.686+k*.16,.077,-.25+k*.033,.572+k,.93)
    put('basket',-7.833,-.768,1.617,1.25)
    put(i%2?'case':'tub',-8.815,-.436,.91)
    const angle=Math.atan2(f.dx,-f.dz)
    resident(f.point(-6.928,-.144),angle-1.752,i%2?2:11,'stoop')
    resident(f.point(-8.55,1.594),angle+1.153,i%2?7:4,'tend')
    work.finish(parent,'Amagerhaverne',[f.x,f.z],87)
  }
}
