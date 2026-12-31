import * as T from 'three'
import {type V,random} from './geometry'
import {marketAxis} from './ulfeldt'
import {strand} from './landing'
import {flock,type Species} from './plumage'

const {sin,cos,PI}=Math
const square=marketAxis.pos,quay=strand.pos
type Formation=[distance:number,side:number,height:number]
type Course={species:Species;speed:number;start:number;points:V[];mates:Formation[]}

// Three gulls crest the outer bridgehead, glide down to the moat and
// climb back across the road well above the horse and bridge grille.
// Their line continues over both arms of the ditch after the descent.
const amager:Course={
  species:'gull',speed:9.88,start:-37.1,
  points:[
    [1099.8,9.186,780.2],[1099.2,6.374,757],[1116,4.871,721],[1138,3.126,705],
    [1160,1.872,693],[1181,2.81,691],[1199,3.974,701],[1204,5.316,718],
    [1193,6.717,734],[1170,8.827,741],[1138,11.027,747],[1103,12.98,755],
    [1073,11.9,769],[1049,9.96,792],[1036,8.46,815],[1038,7.86,834],
    [1054,9.977,844],[1075,14.121,836],[1094,15.2,825],[1102.37,15.119,805.2],
    [1101.31,13.114,792.38],
  ],
  mates:[[0,.12,-.15],[8.95,3.98,1.3],[15.4,3.43,.312]],
}

// Replaying the approach resets just this crossing. The first launch
// and ordinary exploration both use the simulation clock from zero.
export const gullsAtGate={start:0}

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
  // From here on the control points are in the town survey (east, up,
  // south). The water is 1.24 m below street level. Spread out the
  // passes so there are long glides and an occasional straggler.
  {
    // Sortedam. Skim the bank below the men boring the wooden conduits.
    species:'gull',speed:9.33,start:-9,
    points:[
      [-740,.31,-1015],[-704,1.4,-1054],[-662,5.7,-1106],[-640,8.2,-1132],
      [-641,12.4,-1152],[-673,15,-1155],[-739,11,-1101],[-780,6.6,-1056],
      [-798,4.2,-1022],[-809,4.6,-990],[-806,5,-976],[-792,5,-971],
      [-777,3,-979],[-758,.74,-995],
    ],
    mates:[[0,0,0],[7.6,-2.14,.47],[22,-.8,1.97],[193,2.4,.15]],
  },{
    // A second pair wheels over the northern reach, beyond the rowing boat.
    species:'gull',speed:8.43,start:-22,
    points:[
      [-220,4.6,-1690],[-202,1.4,-1720],[-186,.55,-1757],[-196,2.7,-1778],
      [-229,8.6,-1776],[-274,13.3,-1735],[-294,10.6,-1689],[-282,8.4,-1654],
      [-260,6.5,-1645],[-240,7.6,-1662],
    ],
    mates:[[0,0,0],[15.27,2.36,.63]],
  },{
    // Peblingesøen. Sweep past the net stakes and back along the far bank.
    species:'gull',speed:9.16,start:-19,
    points:[
      [-1072,1.8,-525],[-1047,.52,-570],[-1033,2.7,-602],[-1045,5.4,-625],
      [-1081,6.4,-610],[-1134,2.8,-541],[-1167,1.1,-484],[-1182,.33,-448],
      [-1174,4.7,-424],[-1147,9.2,-421],[-1110,8.2,-463],
    ],
    mates:[[0,0,0],[5.74,-2.9,1.19],[164,.72,.93],[205,-2.51,.18]],
  },{
    // Swifts hunt in the open meadow north of the Liberty Column.
    species:'swift',speed:13.6,start:-16,
    points:[
      [-1224,4.7,148],[-1202,3.6,152],[-1183,6.1,170],[-1192,9.2,185],
      [-1222,10.5,179],[-1254,7.2,152],[-1259,6.3,136],[-1248,5.7,126],[-1234,5.7,132],
    ],
    mates:[[0,0,0],[3.62,.71,.62],[8.46,-1.51,.14],[47,1.9,1.24]],
  },{
    // Stadsgraven. Follow the elbows of the ditch, west of the north gate.
    species:'gull',speed:8.67,start:-6,
    points:[
      [-713,2.92,-679],[-677,1.2,-684],[-624,.36,-683],[-594,3.2,-675],
      [-584,6.7,-656],[-604,9.5,-647],[-683,8.6,-655],[-702,4,-634],
      [-700,2.1,-600],[-695,1.14,-569],[-693,.47,-537],[-700,2.1,-524],
      [-713,4.65,-525],[-718,7.5,-548],
      [-729,11.3,-620],[-726,7.6,-661],
    ],
    mates:[[0,0,0],[10.61,1.9,.68],[223,-1.18,1.28]],
  },{
    // Nyholm. Slip between the end of the ways and the first ship's yards.
    species:'gull',speed:8.19,start:-10,
    points:[
      [1599,4.2,-1081],[1598,5.9,-1115],[1582,9.8,-1134],[1557,14.4,-1138],
      [1532,12.8,-1121],[1523,9.7,-1088],[1537,6.2,-1041],[1571,4.9,-1017],
      [1592,3.6,-1024],[1605,2.5,-1050],
    ],
    mates:[[0,0,0],[8.92,-1.12,1.53],[26,2.31,.82],[142,.35,1.13],[149,-2.14,.21]],
  },{
    // Beyond the powder magazines, bank out towards the open Sound.
    species:'gull',speed:10.14,start:-16,
    points:[
      [2103,1.2,-555],[2091,.26,-606],[2058,4.4,-664],[2052,8.1,-704],
      [2080,11.3,-733],[2121,13.6,-718],[2158,8.3,-649],[2167,5.8,-562],
      [2146,2.3,-513],[2117,3.3,-509],
    ],
    mates:[[0,0,0],[12.33,1.71,.15],[45.4,-3.7,1.93],[265,-2.1,.64]],
  },{
    // Southern ditch, from the little triangular outwork to the last bend.
    species:'gull',speed:8.91,start:-14,
    points:[
      [-419,2.8,495],[-443,1.32,453],[-449,.56,410],[-435,4,386],
      [-397,8.5,407],[-385,6.2,448],[-372,2.8,499],[-357,.4,539],
      [-357,2.01,556],[-370,3.48,564],[-388,6.12,551],[-404,6.4,526],
    ],
    mates:[[0,0,0],[17.31,-2.2,1.15],[203,.79,.69]],
  },
  amager,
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
    if(course===amager)time-=gullsAtGate.start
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
