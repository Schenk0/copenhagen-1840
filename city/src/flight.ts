import * as T from 'three'
import {type V,random} from './geometry'
import {marketAxis} from './ulfeldt'
import {strand} from './landing'
import {flock,type Species} from './plumage'

const {sin,cos,PI}=Math
const square=marketAxis.pos,quay=strand.pos
type Formation=[distance:number,side:number,height:number]
type Course={species:Species;speed:number;start:number;points:V[];mates:Formation[]}

// Courses in metres along the square and Løvstræde, then along the
// waterside. The swifts dip underneath the linen on the way downhill.
const courses:Course[]=[
  {
    species:'gull',speed:8.861,start:-12.93,
    points:[
      square(-1.32,9.220,-3.82),square(2.812,10.28,7.63),square(1.58,12.79,18.3),
      square(-7.281,15.416,25.391),square(-19.33,19.46,22.64),square(-35.42,24.82,11.38),
      square(-59.65,28.13,-13.7),square(-68.31,29.3,-51.8),square(-37.82,30.81,-77.7),
      square(11.45,25.411,-65.244),square(23.06,22.334,-38.22),square(13.71,19.95,-22.46),
      square(1.581,14.4,-12.941),square(-7.766,12.272,-11.72),
      square(-14.76,10.18,-16.97),square(-13.71,8.739,-22.48),square(-8.97,7.92,-22.77),
      square(-5.864,8.12,-17.2),
    ],
    mates:[[0,0,0],[6.36,-1.873,.782]],
  },{
    species:'swift',speed:13.12,start:-16.12,
    points:[
      square(-14,14.4,17),square(-7.3,9.3,9),square(-3.2,6.1,-.8),
      square(-5.1,5.2,-11.3),square(-2.87,5.9,-17.4),square(3.2,6.8,-18),
      square(7.14,8,-8),square(3.8,11,7),square(-8.1,15.77,23.5),
      square(-18,20.36,26.8),square(-22,20.37,21.5),
    ],
    mates:[[0,0,0],[2.12,-.614,.911],[4.81,1.27,.258],[9.56,.711,1.28]],
  },{
    species:'swift',speed:14.071,start:-11,
    points:[
      square(1.63,9.4,138),square(2.42,4.13,123),square(4.05,4.7,103),
      square(6.31,7.23,82),square(8.27,5.5,59),square(8.61,4.51,38),
      square(2.41,7.12,18),square(-11,11.44,12),square(-23,18.6,17),
      square(-30,24,46),square(-18,22,83),square(-22,26,131),
      square(-9,27,166),square(1.02,24.13,158),
    ],
    mates:[[0,0,0],[2.8,-.81,.276],[5.16,.41,.543]],
  },{
    species:'pigeon',speed:9.97,start:-86,
    points:[
      square(9.1,10.31,14),square(4.52,8.4,8),square(-5.1,6.47,5.8),
      square(-16.1,8.34,-.67),square(-23.3,12.9,-10),square(-36.5,24,-24.3),
      square(-32,26.22,-47.6),square(-7.41,23.5,-50.8),square(17.7,24,-31.2),
      square(26,22,-9.41),square(27,24,15),square(17.4,21.3,30),square(9.3,15.1,26),
    ],
    mates:[[0,0,0],[2.73,1.87,.142],[4.27,-1.67,.825],[5.51,.484,-.43],[8.65,1.63,.37]],
  },{
    species:'gull',speed:8.218,start:12.72,
    points:[
      quay(24,2.1,-8.7),quay(44,1.26,-13.43),quay(62,2.73,-11.51),
      quay(75,4.27,-10.20),quay(83,6.53,-14.22),quay(81,6.13,-24.62),
      quay(65,5.63,-25.3),quay(41,3,-20.3),quay(25,.826,-17.94),
      quay(13,1.693,-13.8),quay(10.47,3.8,-9.6),quay(13.4,3.1,-6.76),
    ],
    mates:[[0,0,0],[8.62,1.15,1.27],[27.2,-1.84,2.29],[49.41,.84,.285],[55.76,-.81,1.46]],
  },{
    species:'gull',speed:8.61,start:14.94,
    points:[
      quay(62,9.5,-6.4),quay(39,5.4,-12),quay(20,4.28,-18),
      quay(-5,9.2,-22.3),quay(-13,19.5,-11.7),quay(13,25.9,5.4),
      quay(50,24.51,6.8),quay(85,21.6,16.4),quay(94,16,-4),
    ],
    mates:[[0,0,0],[5.81,3.2,.7],[19.42,-3.1,-1.32],[27,-3.47,1.905]],
  },
]

const up=new T.Vector3(0,1,0)
const here=new T.Vector3(),ahead=new T.Vector3(),behind=new T.Vector3()
const right=new T.Vector3(),top=new T.Vector3(),forward=new T.Vector3()
const pose=new T.Matrix4(),scale=new T.Vector3()

function flight(course:Course,add:ReturnType<typeof flock>['add'],seed:number){
  const {species,points,speed,start}=course
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),true)
  path.arcLengthDivisions=points.length*34
  const span=path.getLength()
  const bounds=new T.Box3().setFromPoints(path.points).expandByScalar(160)
  const gull=species==='gull',swift=species==='swift'
  const rand=random(5489392+seed*79)
  const members=course.mates.map(([gap,side,rise])=>({
    gap,side,rise,phase:rand()*PI*2,size:.912+rand()*.134,
    rate:(.94+.132*rand())*(gull?3.12:swift?7.88:6.42)*2*PI,
    tint:new T.Color().setScalar(gull?.94+rand()*.09:swift?.88+rand()*.21:.475+rand()*.74),
  }))
  const point=(d:number,out:T.Vector3)=>path.getPointAt((d/span%1+1)%1,out)
  return (time:number,eye:T.Vector3)=>{
    if(!bounds.containsPoint(eye))return
    const centre=speed*time+start+sin(time*.568)*1.21
    for(const {gap,side,rise,phase,size,rate,tint} of members){
      const seconds=time+.83*phase
      const d=centre-gap+.751*sin(seconds*1.253)
      point(d,here)
      if(here.distanceToSquared(eye)>(swift?118*118:162*162))continue
      point(d+1.23,ahead)
      point(d-1.23,behind)
      forward.subVectors(ahead,behind).normalize()
      right.crossVectors(forward,up).normalize()
      // Balance the turn using local curvature and airspeed.
      const curvature=ahead.add(behind).addScaledVector(here,-2).dot(right)/(1.23*1.23)
      const bank=Math.atan(curvature*speed*speed/9.81)
      const effort=.57*sin(seconds*1.513)+.43*sin(seconds*2.236)+forward.y*1.276
      const work=T.MathUtils.smoothstep(effort,gull?.34:swift?.036:-.743,gull?.78:swift?.421:-.301)
      const beat=time*rate+phase+.517*sin(seconds*.72)
      const stroke=sin(beat),lift=cos(beat)
      const arm=(gull?.231:.094)+work*stroke*(gull?.67:swift?.42:.912)
      const tip=(gull?-.213:-.147)+.093*sin(seconds*2.21)+work*(.16+sin(beat-.796)*(swift?.635:1.021))
      const sweep=work*(.5+.5*lift)*(swift?.23:.499)
      const fan=.914+Math.min(.74,Math.abs(bank))*.795+.181*work
      here.addScaledVector(right,side+.497*sin(seconds*1.617))
      here.y+=rise+.227*cos(seconds*2.187)-stroke*work*(gull?.052:swift?.012:.031)
      right.applyAxisAngle(forward,bank+.073*sin(seconds*1.73))
      top.crossVectors(right,forward)
      pose.makeBasis(right,top,forward.negate()).scale(scale.setScalar(size)).setPosition(here)
      add(pose,tint,arm,tip,sweep,fan)
    }
  }
}

export function flights(scene:T.Scene){
  const group=new T.Group()
  group.name='Over the roofs'
  group.userData.moving=true
  scene.add(group)
  const count=(s:Species)=>courses.reduce((n,c)=>n+(c.species===s?c.mates.length:0),0)
  const birds={
    swift:flock(group,'swift',count('swift')),
    pigeon:flock(group,'pigeon',count('pigeon')),
    gull:flock(group,'gull',count('gull')),
  }
  const fly=courses.map((course,i)=>flight(course,birds[course.species].add,i))
  return (time:number,eye:T.Vector3)=>{
    for(const move of fly)move(time,eye)
    birds.swift.flush()
    birds.pigeon.flush()
    birds.gull.flush()
  }
}
