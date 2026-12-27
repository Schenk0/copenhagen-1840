import {DoubleSide,Group,MeshStandardMaterial,Vector2,Vector3} from 'three'
import bark from '../../assets/trees/lime.webp'
import ridges from '../../assets/trees/lime-n.webp'
import {Activity} from '../exercits/activity'
import {floor,ground,type Yard} from '../faelled/yard'
import {box,iron,oval,performer,piece,smooth,tau} from '../gadeliv/stage'
import {Batch,dist,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {texture} from '../surfaces'
import {under} from '../wain'
import {angle,length,turns} from './rhythm'
import {partner,reach,swing} from './site'

const {atan2,cos,PI,sin}=Math
const flax=0xae8b59,hemp=0x8c704a
const pivot=length+.7,grip=.384,centre=swing.point(0,0)

// The avenue trees have different rotations. Carry a heavy limb out
// from the centre of one trunk and keep the two lashings level.
export function branch({body,trim}:Yard){
  const wood=new Batch()
  const y=floor(swing),p=(u:number,h:number,n:number)=>swing.pos(u,y+h,n)
  function limb(nodes:[number,number,number,number][],count:number){
    const points=nodes.map(([x,h,n])=>new Vector3(...p(x,h,n)))
    let axis=new Vector3(swing.dz,0,-swing.dx),v=0
    const rings=points.map((a,j)=>{
      const before=points[j-1]??a,after=points[j+1]??a
      const tangent=after.clone().sub(before).normalize()
      const across=tangent.clone().cross(axis).normalize()
      axis=across.clone().cross(tangent).normalize()
      v+=a.distanceTo(before)*.457
      return {v,row:Array.from({length:count},(_,i):V=>{
        const angle=i*tau/count+.096*sin(2.64*j)
        const r=nodes[j][3]*(1+.057*cos(2.1*i)+.068*sin(3.887*i+.347*j))
        return a.clone().addScaledVector(axis,r*cos(angle)).addScaledVector(across,r*sin(angle)).toArray()
      })}
    })
    for(let j=1;j<rings.length;j++){
      const lo=rings[j-1],hi=rings[j]
      for(let i=0;i<count;i++){
        const k=(i+1)%count,c=i%4===0?0x7f7a7b:i%3===0?0x8e8887:0x868284
        const u=.47*i/count,t=.47*(i+1)/count
        wood.tri(c,lo.row[i],lo.row[k],hi.row[i],[u,lo.v],[t,lo.v],[u,hi.v])
        wood.tri(c,hi.row[i],lo.row[k],hi.row[k],[u,hi.v],[t,lo.v],[t,hi.v])
      }
    }
  }
  limb([[-2.162,-.127,2.754,.446],[-2.148,.368,2.739,.347],[-2.157,1.764,2.691,.281],
    [-2.197,2.962,2.599,.271],[-2.228,3.57,2.53,.298],[-2.224,4.089,2.461,.283],[-2.164,4.477,2.132,.264],
    [-2.006,5.057,1.724,.243],[-1.765,5.213,1.461,.213],[-1.481,5.618,1.041,.194],
    [-1.365,5.749,.569,.183],[-.978,5.971,.186,.166],[-.638,6.167,0,.148],
    [.575,6.167,0,.125],[1.028,6.273,-.13,.114],[1.507,6.298,-.18,.098],
    [1.874,6.659,-.33,.087],[2.074,7.281,-.36,.063],[2.428,8.118,-.27,.022]],14)
  limb([[-1.481,5.592,1.063,.139],[-1.396,6.07,1.247,.126],[-1.479,6.58,1.323,.099],
    [-1.277,7.36,1.621,.074],[-1.219,8.482,1.718,.036]],8)
  limb([[1.011,6.246,-.117,.076],[1.211,6.639,.17,.061],[1.286,6.78,.5,.035],
    [1.237,6.952,.689,.022]],7)
  wood.mesh(body.group,new MeshStandardMaterial({
    map:texture(bark,true),normalMap:texture(ridges),color:0xd9d4c9,normalScale:new Vector2(1.11,1.14),
    vertexColors:true,side:DoubleSide
  }))
  for(const s of sides){
    const x=s*grip
    for(let j=-1;j<=1;j++){
      const a=(i:number)=>p(x+j*.036+.014*cos(i*PI/6),6.167-.17*cos(i*PI/6),.168*sin(i*PI/6))
      for(let i=0;i<12;i++)rod(trim.wood,j?hemp:flax,a(i),a(i+1),.023)
    }
    body.wood.post(hemp,swing.point(x,0),y+pivot-.026,y+pivot+.114,.037,.054,8)
    for(let k=0;k<4;k++){
      const h=pivot+.025*k
      trim.wood.post(k%2?hemp:flax,swing.point(x,0),y+h,y+h+.021,.048,.048,9)
    }
    rod(trim.wood,hemp,p(x,pivot+.053,.027),p(x+s*.042,pivot-.172,.051),.015)
  }
}

function seat(b:Batch){
  box(b,0x96673b,0,-.029,0,.941,.058,.332)
  box(b,0x6a462f,0,-.047,.17,.935,.029,.012)
  for(const s of sides){
    const x=s*grip
    box(b,0x64442b,x,-.077,0,.073,.039,.322)
    for(const z of [-.117,.117])oval(b,iron,x,-.003,z,.009,.006,6)
    rod(b,flax,[x,-.147,0],[x,length,0],.0188,9)
    oval(b,hemp,x,-.123,0,.045,.043,9)
    rod(b,hemp,[x,-.128,0],[x-.036*s,-.22,.026],.0145)
    for(let j=0;j<5;j++)rod(b,j%2?hemp:flax,[x,j*.026,0],[x,j*.026+.023,0],.029,8)
  }
}

function rider(board:Group){
  const {pose,plant,actor,grip:hold,expression}=performer(board,14,5)
  actor.position.set(0,-.405,-.185)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,true),palm=new Vector3()
  return (time:number,d:number,a:number,velocity:number)=>{
    pelvis.bone.position.y=.521
    const shift=.033*sin(time*1.553)
    spine.bone.rotation.set(.298*a-.04-.095*velocity,shift,.024*velocity)
    chest.bone.rotation.set(.102*a-.037-.052*velocity,-.38*shift,0)
    head.bone.rotation.set(.487*a-.11+.058*velocity,-.097+.161*sin(.936*time),.045)
    for(const [i,{s}] of pose.sides.entries()){
      // Both palms stay on the same pair of points on the taut lines.
      hold(i,palm.set(s*grip,1.338+.037*s,.185))
      plant(i,s*.119,.106+.029*a,.409+.039*s+.064*a+.026*velocity,-.067-.08*a,s*.079,1)
    }
    fingers(time,0,0)
    expression(time+.51,d,.546+.274*smooth(a,-.087,.513),.437)
  }
}

// From just beyond reach the companion opens his arms to the forward
// arc, then follows the rider back with his eyes as his hands come down.
function welcome(root:Group){
  const man=new Group()
  const y=ground(partner)
  man.position.set(.109,y-floor(swing),reach)
  man.rotation.y=PI+.03
  root.add(man)
  under(man,0,.031,.78,.847)
  const {pose,plant,grasp,expression}=performer(man,2,2)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,false)
  const feet=pose.sides.map(({s})=>{
    const x=.164*s,z=-.147*s
    return {x,z,h:.093+floor(swing,.109-x,z-reach)-y}
  })
  return (time:number,d:number,a:number,velocity:number)=>{
    const high=smooth(a+.213*velocity,-.06,.512)
    const lean=smooth(a+.307*velocity,-.393,.526)
    const favour=.095*sin(.716*time)
    pelvis.bone.position.set(.013-.047*lean,.894+.016*high,.093*lean-.034)
    spine.bone.rotation.set(.154*lean-.054*high,.122*velocity,.086*high)
    chest.bone.rotation.set(.107*lean-.164*high,favour,-.053*high)
    head.bone.rotation.set(-.293*high-.073*lean+.03-.096*a,-favour-.109*velocity,-.089*high)
    for(const [i,{s,knuckle,tips}] of pose.sides.entries()){
      const {x,z,h}=feet[i]
      plant(i,x,h,z,0,.234*s,1)
      const reach=.203+.293*lean+.11*high
      const height=.936+.221*lean+.337*high+(.071+favour)*s*high
      grasp(i,s*(.259+.106*lean-.076*high),height,reach,-.72-.93*lean-.134*high,.236*s,s*(.183+.59*high))
      knuckle.bone.rotation.z=-s*(.452-.344*lean)
      tips.bone.rotation.z=-s*(.367-.278*lean)
    }
    fingers(time,lean,high)
    expression(time,d,.327+.534*lean,.241+.271*high)
  }
}

export function swingRide(parent:Group){
  const root=new Activity('Gyngen ved Reberbanerne')
  root.position.set(swing.x,floor(swing),swing.z)
  root.rotation.y=-atan2(swing.dz,swing.dx)
  parent.add(root)
  const axle=new Group(),board=new Group()
  root.add(axle)
  axle.position.y=pivot
  axle.add(board)
  board.position.y=-length
  piece(board,seat)
  const ride=rider(board),greet=welcome(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(centre,eye)
    root.visible=d<106
    if(!root.visible){last=-1;return}
    if(d>28&&last>=0&&time-last<(d>59?.091:.044))return
    last=time
    const a=angle(time),velocity=-sin(tau*turns(time))
    axle.rotation.x=-a
    ride(time,d,a,velocity)
    greet(time,d,a,velocity)
  }
}
