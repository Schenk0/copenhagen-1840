import * as T from 'three'
import {dist,type P,random} from '../geometry'
import {resident} from '../crowd'
import {paint} from '../materials'
import {rod} from '../moulding'
import {Work} from '../mason'
import {jetty,jettyLength,jettyWidth,lake,landingHeight,point} from './lots'

const pitch=0x493426,oak=0x896847,iron=0x544035

// In Købke's view the cloth is nearly at rest. The free edge droops
// between gusts, then catches the breeze well before the lower corner.
function colours(parent:T.Group){
  const map=paint(296,224,g=>{
    g.fillStyle='#aa392d'
    g.fillRect(0,0,296,224)
    g.fillStyle='#ece4cd'
    g.fillRect(96,0,32,224)
    g.fillRect(0,96,296,32)
  },12)
  const linen=new T.MeshStandardMaterial({map,roughness:.896,side:T.DoubleSide})
  linen.userData.outdoors=true
  const mesh=new T.Mesh(new T.PlaneGeometry(1,1,29,19),linen)
  mesh.name='Dannebrog · ved søen'
  mesh.frustumCulled=false
  const p=lake.pos(216.193,5.497,-7.39)
  mesh.position.set(...p)
  parent.add(mesh)
  const {geometry}=mesh
  const pos=geometry.getAttribute('position'),uv=geometry.getAttribute('uv')
  return (time:number,eye:P)=>{
    mesh.visible=dist(jetty,eye)<205
    if(!mesh.visible)return
    const lift=.743+.188*Math.sin(time*.874)+.067*Math.cos(time*2.15)
    for(let i=0;i<pos.count;i++){
      const u=uv.getX(i),v=1-uv.getY(i)
      const beat=9.41*u-3.739*time-2.841*v
      const slack=1-.386*v
      const length=1.768*u
      const x=-length*lift*slack
      const z=length*(.181+.119*Math.sin(beat)+.146*Math.cos(time*1.684+u))
      const y=-1.342*v-length*((1.21-lift)*.882+.058*Math.sin(beat*1.721))
      pos.setXYZ(i,-.31*x-.951*z,y,.951*x-.31*z)
    }
    pos.needsUpdate=true
    geometry.computeVertexNormals()
  }
}

export function pier(parent:T.Group){
  const w=new Work(),wood=w.wood,at=lake.pos
  const r=random(1838),h=landingHeight
  const start=.823,end=-jettyLength
  const span=start-end
  const beam=(a:number,b:number,y:number,n:number,t:number)=>
    wood.box(pitch,lake,(a+b)*.5,y,n,b-a,t,t)
  for(const s of [-1,1]){
    const x=217+s*(jettyWidth-.141)
    wood.box(pitch,lake,x,h-.163,(start+end)*.5,.161,.194,span)
    for(const n of [-.262,-3.767,-7.563]){
      wood.post(pitch,point(x,n),-1.841,h+.056,.152,.113,8)
      if(s>0||n< -6){
        wood.post(oak,point(x,n),h,h+.986,.051,.041,7)
        w.iron.post(iron,point(x,n),h+.826,h+.911,.054,.054,7)
      }
    }
    if(s>0)wood.box(oak,lake,x,h+.943,-3.923,.087,.072,7.672)
  }
  for(const n of [-.262,-3.767,-7.563])beam(215.788,218.212,h-.307,n,.187)
  for(let i=0;i<42;i++){
    const n=start-(i+.5)*span/42
    wood.box(i%3?oak:0x806248,lake,217,h-.046,n,2*jettyWidth+.082*r(),.094,span/42-.009)
    for(const x of [215.97,218.03])w.iron.post(iron,point(x,n),h+.001,h+.007,.012,.014,5)
  }
  beam(215.927,218.097,h+.953,-7.563,.072)
  wood.post(0x7d603e,point(216.193,-7.39),h,5.678,.073,.038,9)
  w.iron.post(iron,point(216.193,-7.39),5.622,5.734,.079,.049,9)
  rod(wood,0xb7a381,at(216.305,1.048,-7.336),at(216.193,5.557,-7.39),.008,5)
  w.finish(parent,'Bro ved Dosseringen',jetty,378)
  const angle=Math.atan2(-lake.dx,lake.dz)
  resident(point(216.46,-6.795),angle-.037,2,'watch',h)
  resident(point(217.096,-6.567),angle+.106,9,'talk',h)
  return colours(parent)
}
