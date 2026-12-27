import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {floor,pile,type Yard} from '../faelled/yard'
import {performer,piece,smooth,tau} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {churnTurns} from './rhythm'
import {churn} from './site'

const {sin,cos,atan2}=Math
const depth=.478
const ground=floor(churn),base=floor(churn,0,-depth),point=churn.point(0,-depth)

function vessel({body,trim}:Yard){
  const at=(i:number,h:number,r:number)=>{
    const a=tau*i/18
    return churn.pos(r*cos(a),base+h,r*sin(a)-depth)
  }
  // Oak staves taper towards a dished cover. The staff passes through
  // a collar in the middle so the splash stays in the churn.
  const oak=[0x9d703d,0xaf834b,0x966742,0xa47648]
  for(let i=0;i<18;i++){
    body.wood.quad(oak[i%4],at(i,0,.207),at(i,.792,.149),at(i+1,.792,.149),at(i+1,0,.207),.216,.684)
    rod(trim.wood,0x715031,at(i,.024,.205),at(i,.765,.152),.003,4)
  }
  for(const z of [.054,.138,.566,.708]){
    const r=.214-.073*z
    turnings(trim.iron,0x524a39,churn,0,-depth,[[base+z,r],[base+z+.029,r-.002]],18)
  }
  turnings(body.wood,0x896036,churn,0,-depth,[
    [base+.777,.15],[base+.79,.166],[base+.824,.171],[base+.839,.149],[base+.808,.081],
    [base+.804,.047],[base+.843,.042],[base+.846,.025],[base+.788,.025]
  ],18)
  pile(churn,'pail',.736,-.117,.318)
}

export function butter(parent:Group,yard:Yard){
  vessel(yard)
  const root=new Activity('En Stangkærne')
  root.position.set(churn.x,ground,churn.z)
  root.rotation.y=-atan2(churn.dz,churn.dx)
  parent.add(root)
  under(root,0,0,.867,.821)
  under(root,0,depth,.595,.569)
  const shaft=piece(root,b=>{
    b.post(0xaa804f,[0,0],-.531,.329,.017,.018,10)
    b.post(0xc69b61,[0,0],.326,.352,.024,.017,10)
  })
  const {pose,plant,grasp,expression}=performer(root,9,5)
  const {pelvis,head,spine,chest}=pose,fingers=shapeFingers(pose,false,true)
  const shoes=pose.sides.map(({s})=>floor(churn,s*.129,s*.107)-ground)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(point,eye)
    root.visible=d<91
    if(!root.visible){last=-1;return}
    if(d>22&&last>=0&&time-last<(d>51?.124:.055))return
    last=time
    const turns=churnTurns(time),phase=turns*tau
    const rise=.5-.5*cos(phase)
    const rest=smooth(turns%8,7.233,7.952)+1-smooth(turns%8,0,.473)
    const sway=.018*sin(turns*.789)
    const y=base-ground+.961+.362*rise
    shaft.position.set(0,y,depth)
    pelvis.bone.position.set(sway,.898+.033*rise,-.04+.013*rise)
    spine.bone.rotation.set(.296-.193*rise-.101*rest,.061-.106*rise,.048*sin(phase))
    chest.bone.rotation.set(.099-.072*rise,.104-.079*rise,-.043*sin(phase))
    head.bone.rotation.set(.132+.163*rise-.217*rest,.066+.124*sin(.843*time)+.641*rest,-.037*cos(phase))
    for(const [i,{s}] of pose.sides.entries()){
      const h=shoes[i]
      plant(i,s*.129,h+.093,-s*.107,h,s*.138,1)
      grasp(i,0,y+.083+s*.091,depth,-Math.PI/2,-s*.43,s*.047)
    }
    if(d<9)fingers(time,0,0)
    expression(time,d,.131+.422*rest,.298+.166*(1-rise))
  }
}
