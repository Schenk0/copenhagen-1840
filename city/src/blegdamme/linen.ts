import {Group,Mesh} from 'three'
import {performer,smooth} from '../gadeliv/stage'
import {MarketCloth} from '../marketCloth'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {snaps} from './rhythm'
import {stand} from './site'

const {PI,sin,cos,sqrt}=Math
const span=4.39,cols=42,rows=14

function handler(root:Group,side:number){
  const lady=side<0
  const {actor,grasp,plant,pose,expression}=performer(root,lady?18:3,lady?1:3)
  const {pelvis,spine,chest,head,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.x=side*stand
  actor.rotation.y=-side*PI/2
  under(actor,0,0,.814,.777)
  const edge={x:0,y:0,hem:0,tilt:0}
  return (time:number,t:number,d:number)=>{
    let up=0,set=0,down=0
    // First one worker gives the lead. At the second lift the other answers.
    for(const beat of snaps){
      const late=side*(beat===snaps[1]?-.036:.043)
      const u=t-beat-late,power=beat===snaps[2]?.706:1
      up+=power*(smooth(u,-.871,-.193)-smooth(u,-.123,.239))
      set+=power*(smooth(u,-1.206,-.927)-smooth(u,-.891,-.383))
      down+=power*(smooth(u,-.159,.216)-smooth(u,.239,.667))
    }
    const sway=sin(1.862*time+.812*side)
    const lean=.174+.171*set+.221*down-.256*up
    const glance=smooth(t,5.571,6.1)-smooth(t,6.861,7.36)
    pelvis.bone.position.set(.021*sway,.911+.012*up-.042*set-.048*down,-.048+.073*up-.038*set)
    spine.bone.rotation.set(lean,.078*sway,.027*side)
    chest.bone.rotation.set(.041+.122*set+.074*down-.101*up,-.047*sway,0)
    head.bone.rotation.set(.114-.335*down-.133*up-.137*set-.239*glance,
      -.081*side+.078*cos(time*1.713),.026*sin(time*1.423))
    const reach=.427+.056*up+.093*down+.019*set+.013*sway
    edge.x=side*(stand-reach)
    edge.y=1.056+.603*up-.088*set-.104*down+.021*sin(time*1.912+side)
    edge.hem=.387+.026*up+.012*down+.009*sway
    edge.tilt=-.069+.033*cos(time*2.731+side)-.048*up
    for(const [i,{s}] of sides.entries()){
      plant(i,s*.139,.093,s*side*.104-.016,0,s*.269,1)
      grasp(i,s*edge.hem,edge.y+s*side*edge.tilt,reach,
        -1.213-.601*up+.114*down,s*.116,s*.418)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.563*side,d,.16+.243*up,.36+.113*down)
    return edge
  }
}

// The workers throw the two ends of the same piece of linen. Transfer
// the slack between the first two modes of a hanging strip and solve its
// arc length before laying out the weave, so the cloth cannot stretch.
export function linen(root:Group){
  const first=handler(root,-1),second=handler(root,1)
  const cloth=new MarketCloth()
  cloth.patch(cols,rows,span,{field:0xebe3d1,trim:0x688394,braid:0},(u,v)=>({
    p:[(u-.5)*span,1,v-.5],grain:[u*span,v*.858],slack:0,hem:.858*Math.min(v,1-v)
  }))
  const group=new Group()
  cloth.mesh(group)
  const [mesh]=group.children
  if(!(mesh instanceof Mesh))throw new Error('Empty linen')
  mesh.name='Lærredsbanen'
  root.add(mesh)
  const g=mesh.geometry
  const pos=g.getAttribute('position')
  g.computeBoundingSphere()
  g.boundingSphere.radius=3.472
  const mode=new Float64Array(cols+1)
  const arc=new Float64Array(cols+1)
  return (time:number,t:number,d:number)=>{
    const a=first(time,t,d),b=second(time,t,d)
    let phase=0
    for(const beat of snaps){
      const u=t-beat
      if(u>-.403&&u<.782)phase=(beat===snaps[1]?-1:1)*2*PI*smooth(u,-.403,.782)
    }
    const dx=(b.x-a.x)/cols,dy=(b.y-a.y)/cols
    const c=cos(phase),s=sin(phase)
    for(let i=0;i<=cols;i++){
      const u=PI*i/cols
      mode[i]=-sin(u)*c+.517*sin(2*u)*s+.061*sin(3*u)*sin(2.36*time)
        +.048*sin(5*u)*cos(4.417*time+.327*s)*sin(u)
    }

    let lift=2*sqrt(span*(span-(b.x-a.x)))/PI
    for(let pass=0;pass<3;pass++){
      let total=0,slope=0
      for(let i=1;i<=cols;i++){
        const w=mode[i]-mode[i-1]
        const y=dy+lift*w,l=sqrt(y*y+dx*dx)
        total+=l
        slope+=y*w/l
        arc[i]=total
      }
      if(pass<2)lift+=(span-total)/slope
    }

    // Sample the curve at equal lengths of material. The selvedges ride
    // a little higher than the middle and fold together at the grips.
    for(let i=0,k=1;i<=cols;i++){
      const u=i/cols,L=u*arc[cols]
      while(k<cols&&arc[k]<L)k++
      const f=(L-arc[k-1])/(arc[k]-arc[k-1])
      const x=a.x+(k-1+f)*dx,y=a.y+(k-1+f)*dy+lift*(mode[k-1]+f*(mode[k]-mode[k-1]))
      const free=sin(PI*u),w=a.hem+u*(b.hem-a.hem)+.022*free
      const roll=a.tilt+(b.tilt-a.tilt)*u+free*(.061*sin(time*3.243-u*7)-.093+.039*cos(time*1.81+u*5))
      const drift=free*(.078*sin(time*1.8-u*3.647)-.042)
      const crease=.021*cos(3.821*u+time*1.83),fine=.013*sin(9.737*u-time*2.911)
      for(let j=0;j<=rows;j++){
        const v=2*j/rows-1
        const pinch=1-v*v
        const folds=(crease*sin(11.98*v)+fine*sin(16.416*v))*(.72*free+.88*pinch)-.077*pinch
        pos.setXYZ(i*(rows+1)+j,x,y+v*roll+folds,drift+w*v)
      }
    }
    pos.needsUpdate=true
    g.computeVertexNormals()
  }
}
