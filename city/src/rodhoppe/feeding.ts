import {Group,Vector3} from 'three'
import {draught} from '../draught'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import {random} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {cycle,nibbles} from './rhythm'

const {sin,cos,PI}=Math

function measure(parent:Group){
  const r=random(724)
  const pan=piece(parent,b=>{
    for(let i=0;i<20;i++){
      const point=(j:number,h:number,w:number)=>unit.pos(w*cos(PI*j/10),h,w*sin(PI*j/10))
      b.quad([0x905837,0x96623e,0x7d492c][i%3],point(i,-.147,.148),point(i+1,-.147,.148),
        point(i+1,.014,.194),point(i,.014,.194))
    }
    turnings(b,0x865330,unit,0,0,[[-.147,0],[-.147,.148],[-.138,.15]],20)
    turnings(b,0xb77f4b,unit,0,0,[[.014,.194],[.015,.18],[-.111,.143]],20)
    turnings(b,0x493c30,unit,0,0,[[-.13,.157],[-.117,.161]],20)
    turnings(b,0x5d5342,unit,0,0,[[-.021,.187],[-.004,.192]],20)
    turnings(b,0xc1944e,unit,0,0,[[-.038,.174],[-.021,.147],[-.009,0]],20)
    for(let j=0;j<93;j++){
      const t=2*PI*r(),q=.164*Math.sqrt(r()),a=q*cos(t),n=q*sin(t)
      const h=-.009-.021*q/.164+.007*r()
      rod(b,j%3?0xe0b464:0xa27837,unit.pos(a,h,n),unit.pos(a+.01*r(),h+.003,n+.014*r()),.0033,3)
    }
    for(const s of [-1,1]){
      for(const n of [-.062,.062])rod(b,0x725338,[s*.157,-.059,n],[s*.21,-.073,n],.017,6)
      rod(b,0xa47640,[s*.21,-.073,-.073],[s*.21,-.073,.073],.016)
    }
  })
  pan.name='Havren'
  return pan
}

// Hold the oats at waist height while she looks about. As she dips,
// bring the measure forward and follow the lower lip with both hands.
export function feeding(root:Group){
  const horse=draught(2,false)
  const {neck,head,body}=horse
  root.add(horse.root)
  under(root,0,0,2.77,1.076)
  horse.update(0,0,0,60)
  for(const foot of horse.feet)under(root,foot.position.x,foot.position.z,.391,.283)

  const {actor,grasp,plant,pose,expression}=performer(root,1,1)
  const x=1.242,z=.571
  actor.rotation.y=PI
  actor.position.set(x,0,z)
  under(root,x,z,.913,.726)
  const fingers=shapeFingers(pose,false,false)
  const pan=measure(root),lip=new Vector3()
  return (time:number,d:number)=>{
    const t=time%cycle
    const eat=smooth(t,.31,1.72)-smooth(t,4.52,5.61)+smooth(t,6.69,7.77)-smooth(t,8.85,9.73)
    const offer=smooth(t,0,1.29)-smooth(t,4.81,5.84)+smooth(t,6.38,7.52)-smooth(t,9.07,10.36)
    const turn=smooth(t,4.92,5.91)-smooth(t,6.17,7.314)
    let bite=0
    for(const k of nibbles)bite+=1-smooth(Math.abs(t-k),.021,.245)
    horse.update(time,0,0,d)
    neck.rotation.z=.074-.237*eat-.014*bite+.018*sin(time*1.98)
    head.rotation.z=-.143+.063*eat-.021*bite+.019*cos(3*time)
    neck.rotation.y=-.121*eat+.16*turn
    head.rotation.y=-.101*eat+.216*turn+.028*sin(time*2.7)
    lip.set(.277,-.483,0)
    for(const bone of [head,neck,body])lip.applyQuaternion(bone.quaternion).add(bone.position)
    pan.position.set(1.266,.961,.304).lerp(lip,smooth(offer,.15,1))
    pan.position.y=.961+.043*offer+(lip.y+.013-1.004-.029*(1-bite))*eat
    pan.rotation.x=.114*(1-offer)+.031*sin(time*3.4)
    const {pelvis,spine,chest}=pose
    pelvis.bone.position.set(.008*sin(3*time),.902-.035*offer+.004*cos(3*time),.033*offer)
    pelvis.bone.rotation.set(.022,.042*offer,.027*turn)
    spine.bone.rotation.set(.041+.177*offer,.023+.141*eat,.019*sin(time*1.08))
    chest.bone.rotation.set(.031+.049*eat,.141,.029)
    pose.head.bone.rotation.set(.194+.27*eat-.329*turn,.597-.202*eat-.853*turn,.093*cos(time))
    for(const [i,{s}]of pose.sides.entries()){
      plant(i,s*.153,.093,s*.106,0,s*.278,1)
      grasp(i,x-pan.position.x+s*.208,pan.position.y-.072,z-pan.position.z+.024,-1.23,s*.286,-s*.589)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.628,d,.233+.14*turn,.21+eat*.23)
  }
}
