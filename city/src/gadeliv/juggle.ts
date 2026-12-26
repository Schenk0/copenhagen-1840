import * as T from 'three'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {sides} from '../mason'
import {balls} from './plan'
import {applause,beat,hold} from './signals'
import {applause as clap,blue,bone,cream,gilt,green,oak,oval,performer,piece,red,smooth,staging,tau,umber} from './stage'

const {sin,cos,PI}=Math
const throws=[3,3,3,3,3,3,5,2,2,3,3,3]
const move=(i:number)=>throws[(i+36)%12]
const flight=(i:number)=>beat*move(i)-hold
const side=(i:number)=>i%2===0?1:-1
const colours=[0,1,2]
// The long throw permutes the colours. They return to the same hands
// after three phrases, even if the player leaves and comes back later.
for(let i=0;i<36;i++)colours[i+move(i)]=colours[i]
// Scoop the long throw past centre, inside the ball still in flight.
const launch=(i:number)=>move(i)===5?-.0335:.147
const catchX=.392,high=1.294,depth=.357

// Flights are true parabolas. Match their vertical velocities at both
// ends of the scoop, easing the bottom so the wrists stay in reach.
function palm(out:T.Vector3,i:number,time:number){
  const sign=side(i)
  const t=(time-i*beat)/beat
  if(move(i)===2){
    const u=t*.5
    return out.set(sign*(launch(i)+.142*sin(PI*u)),high-.11*sin(PI*u),depth-.082*sin(PI*u))
  }
  const receive=beat*2-hold
  if(time-i*beat<receive){
    const u=Math.max(0,t*beat/receive)
    const s=u*u*(3-2*u)
    return out.set(sign*(launch(i)+(catchX-launch(i))*s),high-.148*sin(PI*u)**2,depth-.115*sin(PI*u))
  }
  const q=(time-i*beat-receive)/hold,a=q*(1-q)
  const previous=move(i-3)===5?i-3:i-1
  const to=move(i+2)
  const velocity=4.905*((1-q)*flight(previous)+q*(to===2?.18:flight(i+2)))
  const x=catchX-(catchX-launch(i+2))*q*q*(3-2*q)
  return out.set(sign*x,high-hold*velocity*a*Math.exp(-4.37*a),depth+.022*sin(PI*q))
}

function cascade(){
  const here=Array.from({length:3},()=>new T.Vector3())
  const palms=[new T.Vector3(),new T.Vector3()]
  return (time:number)=>{
    const t=time%(36*beat),last=Math.floor(t/beat)
    for(const i of [last-1,last])palm(palms[side(i)>0?1:0],i,t)
    for(let i=last-4;i<=last;i++){
      const n=move(i),age=t-i*beat
      if(last>=i+n)continue
      const ball=here[colours[(i+36)%36]]
      if(n===2||age>=flight(i)){
        const sign=n===2?side(i):-side(i)
        ball.copy(palms[sign>0?1:0])
      }else{
        const span=flight(i)
        ball.set(side(i)*(launch(i)-(catchX+launch(i))*age/span),high+4.905*age*(span-age),depth)
      }
    }
    return {palms,here}
  }
}

export function juggler(parent:T.Group){
  const stage=staging(parent,balls,'Boldspilleren')
  const {root,work,f,occupy,put,set,crowd}=stage
  const {pose,plant,grasp,expression}=performer(root,4,3)
  const {chest,head,spine,pelvis}=pose
  const position=cascade()
  const objects=[red,gilt,blue].map((c,j)=>piece(root,b=>{
    oval(b,c,0,0,0,.098,.098,18)
    b.post(j===1?red:bone,[0,0],-.018,.018,.099,.099,18)
    for(const s of sides)b.post(gilt,[0,0],s*.024-.004,s*.024+.004,.097,.097,18)
  }))
  stage.cue((time,d)=>{
    const {palms,here}=position(time)
    for(const [j,obj] of objects.entries()){
      obj.position.copy(here[j])
      obj.rotation.set(time*5.113+j,time*3.2,j*.741+time*1.74)
    }
    const weight=cos(time*PI/beat-.2)
    const dip=sin(PI*(time+hold*.531)/beat)**6
    const lift=smooth(Math.max(...here.map(v=>v.y)),1.78,4.27)
    pelvis.bone.position.set(weight*.029,.901-.027*dip+.022*lift,-.006)
    spine.bone.rotation.set(.061-.128*lift,.05*weight,.021*weight)
    chest.bone.rotation.y=.048*weight
    head.bone.rotation.set(-.192-.496*lift-.048*dip,-.151*weight,.068*weight)
    for(const [i,{s}] of pose.sides.entries()){
      plant(i,s*.157,.093,-s*.128,0,.19*s,1)
      const p=palms[i]
      grasp(i,p.x,p.y-.093,p.z-.026,-1.685,-s*.067,s*.315)
    }
    expression(time,d,.334+.459*lift,.092+.274*lift)
  })
  // A low circular cloth marks the pitch without a fence. Bodies at
  // either edge leave the straight walk from the fountain open.
  for(let i=0;i<48;i++){
    const p=(j:number,r:number)=>f.pos(r*cos(j*tau/48),.022,r*sin(j*tau/48))
    work.get('chips').tri(i%3?0x813731:0x903d32,p(i,1.008),p(i+1,1.008),p(i,0))
    for(const [r,u,c] of [[1.008,1.052,cream],[1.052,1.361,blue],[1.361,1.429,gilt],[1.429,1.51,green]])
      work.wood.quad(c,p(i,r),p(i+1,r),p(i+1,u),p(i,u))
    work.wood.tri(i%2?red:cream,p(i+.012,1.083),p(i+.497,1.336),p(i+.982,1.083))
  }
  occupy(0,0,.717,.651)
  set('chest',1.646,.388,-.211)
  set('basket',.898,-1.289)
  set('case',-1.602,.536,.428)
  set('cask',-2.235,.791)
  // Three painted wooden pins on the lid, ready for the next turn.
  for(const [i,tone] of [blue,red,green].entries()){
    const n=.389+.271*(i-1),x=1.648-(i-1)*.059
    const base=f.point(x,n)
    work.wood.post(umber,base,.466,.517,.077,.072,12)
    work.wood.post(tone,base,.514,.764,.068,.103,12)
    sphere(work.wood,tone,f,x,.772,n,.102,12,.112)
    work.wood.post(gilt,base,.734,.769,.105,.106,12)
    rod(work.wood,oak,f.pos(x,.841,n),f.pos(x,1.064,n),.039,8)
    sphere(work.wood,gilt,f,x,1.077,n,.049)
  }
  put('flagon',-2.227,.861,.848,.433,.761)
  crowd([-2.512,.437,1],[-1.956,1.351,19],[-2.814,1.682,10],[-2.613,2.52,6],
    [1.617,2.101,7],[2.877,.113,2],[3.451,.793,9],[3.584,1.842,11],[1.947,-1.438,3])
  clap(stage,2.209,1.131,19,12*beat,applause,true)
  clap(stage,-2.116,2.223,3,12*beat,applause.map(t=>t+.063))
  return stage.finish()
}
