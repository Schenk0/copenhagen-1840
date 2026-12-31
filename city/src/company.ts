import * as T from 'three'
import {court} from './courts'
import {type P} from './geometry'
import type {Activity} from './people'

type Party={
  at:number
  clothes:[number]|[number,number]
  pause?:[metres:number,seconds:number]
  greets?:boolean
}
type Visit=(i:number,p:P,heading:number,costume:number,action:Activity,speed:number,exchange:number,greets?:boolean)=>void

export function walkingLine(points:P[]){
  const path=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true)
  path.arcLengthDivisions=points.length*32
  return path
}

/** A pair keeps a common pace but takes different steps on a bend. Their
 * turns, glances and replies are timed relative to each other. */
function outing(points:P[],seconds:number,parties:Party[]){
  const path=walkingLine(points)
  const length=path.getLength()
  const area=new T.Box3().setFromPoints(path.points).expandByScalar(2)
  const here=new T.Vector3(),ahead=new T.Vector3()
  const count=parties.reduce((n,party)=>n+party.clothes.length,0)
  return function pass(clock:number,[x,z]:P,id:number,visit:Visit,reach:number){
    if(area.distanceToPoint(here.set(x,0,z))>reach)return id+count
    for(const {at,clothes,pause,greets} of parties){
      const ramp=.93
      const pace=length/(seconds-(pause?pause[1]+ramp:0))
      let distance=clock*pace+at,speed=pace
      if(pause){
        // Ease to rest at the counter, then accelerate over the same
        // distance. Each ramp replaces half its duration at full speed.
        const [stop,wait]=pause
        const duration=seconds-wait
        const t=(clock+((at-stop+length)%length)/pace+ramp*.5)%seconds
        const edge=Math.min(t,duration-t)
        if(edge<ramp){
          const f=Math.max(0,edge)/ramp
          distance=stop+(t<ramp?1:-1)*.5*pace*ramp*f*f
          speed=pace*f
        }else distance=stop+pace*(t-.5*ramp)
      }
      const u=distance/length%1
      path.getPointAt(u,here)
      if((x-here.x)**2+(z-here.z)**2>(reach+1)**2){
        id+=clothes.length
        continue
      }
      path.getPointAt((u+.32/length)%1,ahead)
      const yaw=Math.atan2(ahead.x-here.x,ahead.z-here.z)
      const sn=Math.sin(yaw),cs=Math.cos(yaw)
      const pair=clothes.length===2,rest=1-speed/pace
      for(const [i,outfit] of clothes.entries()){
        const side=pair?(i?1:-1):0
        const t=clock+at
        const lead=side*(.138+.106*Math.sin(.873*t)*(1-rest))
        const space=side*(.474+.035*Math.sin(t*.92)*(1-rest)+.079*rest)
        const place:P=[here.x+cs*space+sn*lead,here.z-sn*space+cs*lead]
        const reply=Math.sin(t*1.107+side*1.617+.85*Math.sin(t*.45))
        const interest=T.MathUtils.smoothstep(reply,-.526,.624)*T.MathUtils.smoothstep(Math.sin(t*.39),-.985,-.32)
        const exchange=-side*(.13+.84*interest+.026*rest)
        visit(id++,place,yaw-side*(.05+rest*.889),outfit,'walk',speed,exchange,greets)
      }
    }
    return id
  }
}

// The shoppers emerge from the shadow of the huts into the sunlit aisle.
// On the far side pass between the handcart and the booths.
const square=outing([
  [-204.31,-225.123],[-207.22,-222.126],[-207.24,-219.154],[-204.893,-216.473],
  [-201.473,-215.495],[-197.772,-216.386],[-193.56,-221.921],[-193.437,-225.53],
  [-193.384,-228.854],[-190.823,-230.119],[-187.924,-230.109],[-182.5,-233.952],
  [-175.681,-239.816],[-170.937,-245.952],[-168.732,-249.941],[-172.045,-249.993],
  [-178.063,-242.771],[-185.341,-235.306],[-190.96,-231.312],[-196.52,-230.474],
  [-201.984,-228.941]
],114,[
  {at:109.8,clothes:[5,10],pause:[28.83,6.6]},
  {at:19.2,clothes:[8,7],pause:[69.52,4.7]},
  {at:42.9,clothes:[3]},
  {at:70.3,clothes:[9]},
  {at:87.4,clothes:[2],greets:true}
])

// A single-file path round the plinth and behind the narrower booths.
const booths=outing([
  [-195.46,-236.281],[-193.701,-238.734],[-191.195,-241.123],[-188.813,-243.878],
  [-186.851,-244.041],[-185.12,-241.981],[-183.432,-241.38],[-181.451,-242.532],
  [-177.817,-246.682],[-173.982,-251.716],[-171.079,-258.214],[-171.131,-265.428],
  [-174.422,-269.241],[-178.089,-269.186],[-184.462,-268.445],[-188.291,-264.728],
  [-191.037,-261.169],[-193.926,-256.198],[-194.502,-253.841],[-195.77,-251.834],
  [-197.46,-250.78],[-198.4,-249.701],[-198.906,-248.483],[-199.807,-247.156],
  [-201.362,-245.323],[-202.241,-244.223],[-202.293,-243.48],[-201.447,-242.76],
  [-200.354,-241.689],[-201.278,-239.73],[-201.631,-237.194],[-201.12,-235.626],
  [-199.546,-234.193],[-197.481,-234.585]
],94,[
  {at:3.3,clothes:[11]},
  {at:17.2,clothes:[5]},
  {at:25.8,clothes:[2]},
  {at:41.16,clothes:[3]},
  {at:53.4,clothes:[6]},
  {at:68.28,clothes:[9]},
  {at:86.3,clothes:[4]},
  {at:103.1,clothes:[8]}
])

// Walk north on Løvstræde and return by the post yard's alley.
const post=outing([
  [-114.572,-314.953],[-115.435,-316.652],[-111.77,-322.294],[-105.862,-330.98],
  [-100.717,-338.732],[-93.549,-345.478],[-89.796,-345.41],[-82.936,-342.589],
  [-75.683,-338.911],[-67.631,-334.31],[-58.061,-329.112],court(13.71,-4.18),
  court(13.628,-.53),court(13.36,5.74),court(13.05,9.23),court(13.06,22.128),
  court(13.02,34.339),court(13.03,39.12),court(11.76,41.119),court(5.2,41.127),
  court(-7,40.933),court(-23.954,40.756)
],153,[
  {at:166.2,clothes:[3,7],pause:[98.62,9.52]},
  {at:40.8,clothes:[5]},
  {at:87.1,clothes:[8]},
  {at:121.9,clothes:[2,6],pause:[43,4.22]}
])

const outings=[square,booths,post]
export function promenade(points:P[],seconds:number,parties:Party[]){
  outings.push(outing(points,seconds,parties))
}

export function company(clock:number,eye:P,id:number,visit:Visit,reach:number){
  for(const pass of outings)id=pass(clock,eye,id,visit,reach)
}
