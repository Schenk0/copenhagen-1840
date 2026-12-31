import {type Group,Mesh} from 'three'
import {performer,smooth,staging} from '../gadeliv/stage'
import {frame,type Frame,type P} from '../geometry'
import {MarketCloth} from '../marketCloth'
import {shapeFingers} from '../posture'
import {under} from '../wain'

const {cos,sin,PI}=Math

// A small length of wet linen between the palms. The long edges
// sag together. Opposite turns of the wrists close up the folds.
function towel(root:Group){
  const cloth=new MarketCloth(),cols=22,rows=10
  cloth.patch(cols,rows,.562,{field:0xd9d3b6,trim:0x864939,braid:0},(u,v)=>({
    p:[u-.5,1,v],grain:[u*.561,v*.294],slack:0,hem:.294*Math.min(v,1-v)
  }))
  cloth.mesh(root)
  const mesh=root.children.at(-1)
  if(!(mesh instanceof Mesh))throw new Error('Empty towel')
  mesh.name='Vridestykket'
  const g=mesh.geometry,pos=g.getAttribute('position')
  g.computeBoundingSphere()
  g.boundingSphere.radius=1.218
  return (half:number,y:number,z:number,roll:number,tilt:number)=>{
    const twist=Math.abs(roll)
    const sag=Math.sqrt(.285**2-half**2)*.864
    for(let i=0;i<=cols;i++){
      const u=i/cols,s=u*2-1,span=sin(PI*u)
      const angle=roll*s*1.98+.243*sin(7.23*u)
      const width=.026+span*(.114-.068*twist)
      for(let j=0;j<=rows;j++){
        const v=2*j/rows-1
        const fold=sin(11*v+2*u*PI)*.016
        const b=v*width
        pos.setXYZ(i*(rows+1)+j,s*half,y+s*tilt-sag*span+b*sin(angle)+fold*cos(angle),
          z+b*cos(angle)-fold*sin(angle))
      }
    }
    pos.needsUpdate=true
    g.computeVertexNormals()
    return pos.getY((cols/2)*(rows+1)+rows/2)
  }
}

export function rinse(parent:Group,f:Frame){
  const p=f.point(4.136,1.731),a=f.point(2.917,2.226)
  const yaw=Math.atan2(a[0]-p[0],a[1]-p[1])
  const axis=frame(p,cos(yaw),-sin(yaw)),at=(x:number,z:number)=>axis.point(x,-z)
  const {root,work,occupy,put,set,cue,finish}=staging(parent,{p,yaw,f:axis,at},'Ved Vaskebaljen')
  const {pose,plant,grasp,expression}=performer(root,18,3)
  const {pelvis,spine,chest,head,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  const linen=towel(root)
  under(root,0,0,.936,.847)
  occupy(0,0,.611,.572)
  set('washTub',0,-.741,.121,1.294)
  const rim=Array.from({length:24},(_,i)=>at(.465*cos(i*PI/12),.741+.465*sin(i*PI/12)))
  const water=.493,tub=at(0,.741)
  work.get('water').surface(0xffffff,rim,()=>water,([u,v])=>[.5+u*.763,.5+v*.621])
  set('wicker',-.815,-.635,-.117,1.354)
  put('rugs',-.815,.391,-.635,.354,1.143,0,0,0xb7bbb4)
  set('waterPail',-.725,-.065,.436)
  let wet=false
  cue((time,d)=>{
    const t=time%8.167
    const lift=smooth(t,.643,1.684)-smooth(t,6.928,7.987)
    const turn=smooth(t,1.81,2.153)-smooth(t,5.561,6.046)
    const glance=smooth(t,5.346,5.954)-smooth(t,6.336,6.983)
    const roll=turn*sin(4.178*(t-1.773))
    const pull=lift*(.5+.5*cos(roll*PI)),down=1-lift
    pelvis.bone.position.set(.018*roll,.798+.11*lift,-.066+.038*lift)
    spine.bone.rotation.set(.194+.599*down,-.133*roll,.043*roll)
    chest.bone.rotation.set(.094+.146*down,.096*roll,.026*sin(2.193*time))
    head.bone.rotation.set(.204+.21*down-.396*glance,.089+glance*.63-.113*roll,.044*roll)
    const half=.163+.092*pull
    const y=.658+.552*lift+.043*pull,tilt=.037*roll+.016*cos(time*2.081)
    const z=.616-.134*lift+.016*sin(time*1.664)
    for(const [i,{s}] of sides.entries()){
      plant(i,s*.142,.093,.119*s,0,.233*s,1)
      grasp(i,s*half,y+s*tilt,z,-1.318+s*.921*roll,.164*s,.461*s)
    }
    wet=linen(half,y,z,roll,tilt)<water
    if(d<9)fingers(time,0,0)
    expression(time+.665,d,.071+.345*glance,.471-.23*glance)
  })
  const update=finish()
  return (time:number,eye:P,splash:(p:P,action:'wring')=>void)=>{
    const wasWet=wet
    update(time,eye)
    if(wasWet&&!wet)splash(tub,'wring')
  }
}
