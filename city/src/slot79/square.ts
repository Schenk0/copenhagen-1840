import type {Group} from 'three'
import {promenade} from '../company'
import {under} from '../contact'
import {Activity} from '../exercits/activity'
import {oval,performer,piece,smooth,staging} from '../gadeliv/stage'
import {along,dist,type P,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rod} from '../moulding'
import {point} from '../palace/plan'
import {rectangle} from '../placement'
import {shapeFingers} from '../posture'
import {mount} from '../rider'
import {prop} from '../world'
import {baroucheTeam} from './arrival'
import {exchangeQuay} from './quay'
import {exchangeStop} from './tracks'

const {sin,cos,PI}=Math

function silk(parent:Group){
  return piece(parent,b=>{
    const brass=0xc89e58
    rod(b,0x70412a,[0,-.191,0],[0,1.173,0],.011,8)
    oval(b,brass,0,1.197,0,.022,.036)
    oval(b,brass,0,-.193,0,.021,.027)
    const v=(i:number,u:number,t:number):V=>{
      const angle=(i+u)*PI*.25
      const r=t*.586*(1-.056*sin(PI*u))
      return [cos(angle)*r,1.127-.286*t*t-t*.037*sin(PI*u),sin(angle)*r]
    }
    for(let i=0;i<8;i++){
      for(let j=0;j<4;j++){
        const a=j/4,c=(j+1)/4
        const hue=j===0||j===3?0xab5e40:0xc87851
        b.tri(hue,v(i,a,0),v(i,a,.39),v(i,c,.39))
        let prev=.39
        for(const z of [.674,.931,1]){
          b.quad(z===1?0xf2daae:hue,v(i,a,prev),v(i,a,z),v(i,c,z),v(i,c,prev))
          prev=z
        }
      }
      for(let j=0;j<4;j++)rod(b,0x59362a,v(i,0,j/4),v(i,0,(j+1)/4),.006,4)
      rod(b,brass,[0,.78,0],v(i,0,.619),.005,4)
    }
  })
}

function parasol(parent:Group){
  const p=point(-67.869,14.243),f=along(p,point(-67.426,15.243))
  const yaw=-Math.atan2(f.dz,f.dx),at=(x:number,z:number)=>f.point(x,-z)
  const {root,cue,finish,occupy}=staging(parent,{p,yaw,f,at},'Paa Slotspladsen')
  const {grasp,plant,pose,expression}=performer(root,10,3)
  const fingers=shapeFingers(pose,true,false)
  const shade=silk(root)
  occupy(0,0,.417,.396)
  under(root,0,0,.919,.782)
  onDuty(at(-.293,1.147),p,5,'talk')
  onDuty(at(-.999,.948),p,11,'watch')
  cue((t,d)=>{
    const turn=Math.cos(t*.974)+.164*Math.sin(t*2.83)
    const bob=.714+.243*Math.sin(t*1.17)
    pose.head.bone.rotation.set(.028+.069*cos(2.46*t),-.434+.216*turn,-.048*bob)
    pose.spine.bone.rotation.set(.027,-.13+.074*turn,.042*sin(t*1.389))
    pose.pelvis.bone.position.y=.916
    const h=1.14+.034*bob
    shade.position.set(.248,h,.236)
    shade.rotation.set(-.247+.066*turn,t*.025,.213+.097*turn)
    grasp(1,.248,h,.236,-1.69,.116,.422)
    grasp(0,-.106,1.011+.028*turn,.248,-1.72,-.34,.174)
    for(const [i,{s}] of pose.sides.entries())plant(i,s*.093,.093,s*.073,0,s*.113,1)
    if(d<9)fingers(t,.139,.41*turn)
    expression(t,d,.477+.187*turn,.676)
  })
  return finish()
}

// A brief stop on the square, with space to ride past on the canal side.
// Keep both horses and their reins out of the distant matrix traversal.
function callers(parent:Group){
  const root=new Activity('Ryttere paa Slotspladsen')
  parent.add(root)
  const pair=([
    [21,5,32.327,41.872,.128],
    [22,3,31.346,40.320,.594],
  ] as const).map(([outfit,coat,x,n,a])=>{
    const p=point(x,n),f=along(p,point(x+cos(a),n+sin(a)))
    const rider=mount(outfit,coat)
    rider.root.position.set(p[0],.008,p[1])
    rider.root.rotation.y=-Math.atan2(f.dz,f.dx)
    root.add(rider.root)
    prop(rectangle(f,.132,0,2.592,1.034))
    return rider
  })
  const focus=point(32.167,41.473)
  onDuty(point(33.377,40.569),focus,2,'greet')
  let last=-1
  return (time:number,pos:P)=>{
    const d=dist(focus,pos)
    root.visible=d<102
    if(!root.visible||d>36&&time-last<.126)return
    last=time
    for(const [i,rider] of pair.entries()){
      const look=(i?1:-1)*(.542+.375*cos(.711*time+i))
      rider.update(time,0,0,d,look*.374,look)
    }
  }
}

// The coach stops clear of the main cart lane. The passenger turns to
// acknowledge the man by the step while the groom steadies the leader.
function exchangeCoach(parent:Group){
  const {root,at,cue,seat,drive,finish}=baroucheTeam(parent,exchangeStop,'Ved Børsrampen',0x783326)
  const {pose,expression,grasp}=seat(-.763,.137,.732,15,2)
  const fingers=shapeFingers(pose,true,false)
  const shade=silk(root)
  onDuty(at(.167,1.492),at(-.63,.32),2,'talk')
  onDuty(at(5.613,1.395),at(5.449,.514),4,'tend')
  onDuty(at(6.339,2.547),at(5.613,1.395),9,'talk')
  cue((t,d)=>{
    const s=t%15.6
    const turn=smooth(s,.77,2.11)-smooth(s,7.13,8.48)
    drive(t,d,smooth(s,4.2,5.9)-smooth(s,8.3,9.3))
    pose.spine.bone.rotation.set(.103+.089*turn,-.194-.419*turn,.063*turn)
    pose.head.bone.rotation.set(.126+turn*(.189+.062*sin(t*4.86)),-.188-.592*turn,.061*cos(t))
    grasp(1,.119,.736,.371,-1.23,.316,.291)
    const h=.911+.083*turn+.021*sin(t*1.3),u=.292+.057*turn
    grasp(0,-u,h,.421,-1.63,-.169,-.388)
    shade.position.set(-.342,.732+h,.137+u)
    shade.rotation.set(.164+.119*turn,.192*sin(t*.61),-.374+.033*cos(t))
    if(d<9)fingers(t,.082,.55*turn,true)
    expression(t,d,.203+.489*turn,.74*turn)
  })
  return finish()
}

export function square(parent:Group){
  const shade=parasol(parent),riders=callers(parent)
  // Two-way foot traffic from the gallery arch to the king's gate.
  // This circuit is independent of the gallery's construction traffic.
  const path:P[]=[[-22.104,-20.873],[-22.088,-14.116],[-22.092,-5.894],[-20.496,1.968],
    [-12.234,8.589],[4.613,12.673],[28.985,15.374],[46.865,10.497],
    [49.373,6.617],[45.478,5.133],[28.768,8.933],[7.339,8.47],[-6.141,6.594],
    [-14.951,2.133],[-19.901,-5.795],[-20.085,-14.892],[-19.767,-22.134],[-20.811,-23.271]]
  promenade(path.map(v=>point(...v)),166,[
    {at:11.2,clothes:[3]},{at:19.1,clothes:[2,7]},{at:34.629,clothes:[10]},
    {at:60.78,clothes:[11,5]},{at:103.1,clothes:[2]},{at:124.32,clothes:[4]},
    {at:151.464,clothes:[5,9]},{at:166.436,clothes:[3]}
  ])
  const coach=exchangeCoach(parent)
  exchangeQuay()
  return (time:number,pos:P)=>{shade(time,pos);riders(time,pos);coach(time,pos)}
}
