import {position} from '../gates/site'
import {random,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import type {Bed} from '../rosenborg/thicket'
import {face,shed,shore,through} from './site'

export function peblingeGround(g:CanvasRenderingContext2D,plants:Bed[]){
  for(let i=plants.length-1;i>=0;i--){
    const {u,n}=plants[i]
    const p=pt(u,n)
    if(Math.abs(p[0]-face.x)>22||Math.abs(p[1]-face.z)>22)continue
    const [x,y]=position(face,p)
    if(x> -6&&x<16&&y> -7.3&&y<4.2)plants.splice(i,1)
  }
  g.save()
  function track(points:P[],width:number,tone:string){
    g.beginPath()
    for(const p of points)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  const r=random(183106)
  const yard=[face.point(-4,1.116),face.point(2.744,1.34),face.point(6.6,1),face.point(12,.921)]
  for(const [x,y] of [[-1.071,.951],[1.712,1.437]]){
    track([face.point(x,7.355),face.point(2.413,y)],2.286,'#640031')
    track([face.point(x,7.355),face.point(2.413,y)],1.313,'#98001e')
  }
  track(yard,4.729,'#55004b')
  track(yard,3.319,'#b10028')
  track(through.slice(1,11),2.659,'#63003b')
  track(through.slice(1,11),1.411,'#9b001c')
  track([through[7],shore.point(8,-3.96),shore.point(13,-3.874),shore.point(22,-5.43)],1.505,'#69001d')
  for(let j=0;j<68;j++){
    const x=r()*15-4,n=.47+r()*2.2
    track([face.point(x,n),face.point(x+r()*2,n+r()*.431)],.08+.431*r(),j%3?'#d0000f':'#60003c')
  }
  function base(a:P,b:P,w:number){
    track([a,b],w+1.388,'#650066')
    track([a,b],w+.571,'#7600ac')
  }
  g.lineCap='butt'
  base(face.point(-5.323,-2.836),face.point(5.296,-2.836),5.638)
  base(shed.point(-3.334,-1.9),shed.point(3.334,-1.9),3.88)
  g.restore()
}
