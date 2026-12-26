import * as T from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {Batch,dist,type P,type V} from '../geometry'
import {reaching} from '../handwork'
import {dress} from '../models'
import {rod} from '../moulding'
import {footingPose} from '../posture'
import {line,under} from '../wain'
import {prop} from '../world'
import {box,rise as f} from './site'
import {blue,flax,floor,madder,oak,pile,stand,Yard} from './yard'

const {sin,cos}=Math
function outing(w:Yard){
  w.cloth.patch(12,9,3.126,{field:0x9b4332,trim:0xe5ca9e,braid:2},(u,v)=>{
    const x=(u-.5)*3.126-4.631,n=(v-.5)*2.117+.214
    return {p:f.pos(x,floor(f,x,n)+.027+.018*cos(26*u)*sin(21*v),n),
      grain:[u*3.126,v*2.117],hem:2.117*v,slack:0}
  })
  const put=dress(f)
  for(const [name,x,n,a] of [
    ['rye',-4.611,.17,.416],['pitcher',-4.31,-.34,.073],['cheese',-4.296,.29,.327],
    ['flagon',-5.571,-.148,.168],['board',-4.871,-.33,.115],['basket',-5.385,.587,.713]
  ] as const)put(name,x,floor(f,x,n)+.042,n,a)
  pile(f,'hamper',-6.546,.813,-1.036)
  pile(f,'stool',-4.191,1.739,.541)
  stand(f,-4.191,1.739,-1.106,-.85,15,'sell')
  stand(f,-3.15,-1.921,-4.43,-.512,8,'stoop')
  stand(f,-1.614,-.411,.551,-3.77,6)
  stand(f,2.526,.621,1.41,-5.012,19,'greet')
  stand(f,3.722,1.312,2,-1,10,'talk')
  pile(f,'basket',4.01,2.067)
  stand(f,7.491,-6.357,2.533,-14.761,7)
  stand(f,8.483,-6.735,6.516,-5.248,1,'talk')
}

function paper(parent:T.Group){
  const body=new T.Group()
  parent.add(body)
  const b=new Batch()
  const corners:V[]=[[0,1.242,0],[1.177,.04,.113],[0,-1.956,0],[-1.177,.04,.113]]
  for(let i=0;i<4;i++){
    const a=corners[i],c=corners[(i+1)%4]
    const colour=i%2?madder:flax
    const here:V=[(a[0]+c[0])*.381,(a[1]+c[1])*.381,.199]
    b.tri(colour,a,here,[0,0,0])
    b.tri(colour,a,c,here)
    b.tri(colour,[0,0,0],here,c)
    rod(b,oak,a,c,.015,4)
    rod(b,oak,[0,0,0],a,.023,5)
  }
  rod(b,0x806444,[0,.761,0],[0,-.214,-.624],.008,4)
  rod(b,0x806444,[0,-.214,-.624],[0,-1.041,0],.008,4)
  const material=new T.MeshStandardMaterial({roughness:.833,vertexColors:true,side:T.DoubleSide})
  material.userData.outdoors=true
  b.mesh(body,material)
  const bows=new Batch()
  for(let i=0;i<6;i++)for(const s of [-1,1]){
    const x=s*.213,y=-.39-.602*i
    bows.tri(i%2?madder:blue,[0,y,0],[x,y-.122,.052],[x,y+.05,0])
  }
  const knot=bows.mesh(parent,material)!
  const tail=line(parent,9,.012)
  const end=new T.Vector3(),world=new T.Vector3()
  return (time:number)=>{
    const turn=.32*cos(.493*time)+.081*sin(1.31*time)
    const up=.097*cos(.647*time)+.045*sin(.923*time)
    const a=turn*.514
    const reach=24.317-8.74*up
    body.position.set(sin(a)*reach,14.373+14.771*up,cos(a)*reach)
    body.rotation.set(-.481+up,a,turn,'YXZ')
    body.updateMatrix()
    end.set(0,-1.956,0).applyMatrix4(body.matrix)
    knot.position.copy(end)
    knot.rotation.set(-.451+.054*sin(3*time),turn,-turn*.461,'YXZ')
    knot.updateMatrix()
    for(const [i,p] of tail.points.entries())p.set(0,-.483*i,0).applyMatrix4(knot.matrix)
    tail.update(.017)
    return world.set(0,-.214,-.624).applyMatrix4(body.matrix)
  }
}

export function outingKite(parent:T.Group){
  const w=new Yard()
  outing(w)
  w.finish(parent,'Morgenmad paa Græsset',f,112,68)
  const p=f.point(.418,-.863)
  const group=new Activity('En Drage')
  group.position.set(p[0],floor(f,.418,-.863),p[1])
  group.rotation.y=Math.atan2(-f.dz,f.dx)
  parent.add(group)
  const fly=paper(group)
  const {actor,detail,pose}=dressed(19)
  const plant=footingPose(pose),hand=reaching(pose)
  const grip=new T.Vector3()
  const axis=new T.Vector3(0,.347,.937)
  const thread=line(group,6,.009)
  actor.scale.setScalar(.767)
  group.add(actor)
  under(group,0,0,.722,.88)
  prop(box(f,.418,-.863,.422,.422))
  for(const [i,{s}] of pose.sides.entries())plant(i,s*.161,.093,s*.131,0,.151*s,1)
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(p,eye)
    group.visible=range<262
    if(!group.visible||range>68&&time-last<.058)return
    last=time
    const end=fly(time)
    const lean=sin(2.414*time)+.316*cos(time*3.411)
    const pull=.061*lean
    const turn=Math.atan2(end.x,end.z)
    pose.head.bone.rotation.set(-.381+.17*pull,turn,.043*lean)
    pose.chest.bone.rotation.set(-.09+pull,turn*.49,-.07*lean)
    hand(0,grip.set(-.242,1.143+pull,.39),axis)
    hand(1,grip.set(.247+turn,1.412+pull,.444+.041*lean),axis)
    detail(range)
    grip.multiplyScalar(.767)
    for(const [i,q] of thread.points.entries()){
      const a=i/5
      q.lerpVectors(grip,end,a)
      q.y-=(.447+.17*lean)*sin(a*Math.PI)
      q.x+=.171*sin(1.581*time+3*a)*sin(a*Math.PI)
    }
    thread.update(.006)
  }
}
