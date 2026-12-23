import {CatmullRomCurve3,MathUtils,Vector3} from 'three'
import {type P} from '../geometry'
import {quay} from './fronts'

// Row down the clear lane between the big hulls and cross the basin
// towards the stores opposite. Widen out the turn beyond the two piers.
const canal:P[]=[
  [109,-18.858],[42,-18.723],[19,-18.722],[10.61,-18.82],[8.574,-18.476],
  [6.982,-17.073],[6.523,-15.217],[7.014,-13.328],[8.367,-12.051],[10.53,-11.698],
  [19,-11.693],[42,-11.692],[109,-11.647],[246,-11.808],[359,-11.827],[411,-11.8],
  [442,-11.291],[493,-10.711],[559,-8.056],[579,-7.422],[586,-8.423],[590,-11.563],
  [592.12,-17.479],[590.342,-21.868],[585,-24.235],[573,-24.41],[542,-22.719],
  [477,-20.873],[425,-18.982],[398,-18.91],[369,-18.973],[269,-18.882]
]
const outer:P[]=[
  [426,-75.848],[417.412,-74.655],[413.69,-73.468],[411.891,-71.532],[411.747,-68.864],
  [413.278,-66.633],[416.226,-65.94],[421.091,-66.213],[455,-72.411],
  [502,-99.13],[526.431,-115.376],[533.477,-119.011],[531.778,-123.621],
  [527.482,-124.523],[521.223,-121.697],[471.126,-92.862]
]

// Sample the curve in metres and the timetable in seconds. A boatman
// checks one oar on a tight turn. Both the turn and the run-in slow down.
function course(chart:P[]){
  const points=chart.map(([u,n])=>{
    const [x,z]=quay(u,n)
    return new Vector3(x,0,z)
  })
  const curve=new CatmullRomCurve3(points,true)
  curve.arcLengthDivisions=2048
  const length=curve.getLength(),steps=Math.ceil(length/.647),interval=length/steps
  const samples=curve.getSpacedPoints(steps)
  const here=(i:number)=>samples[(i+steps)%steps]
  const headings=samples.map((_,i)=>here(i+1).clone().sub(here(i-1)).normalize())
  const times=[0],speeds:number[]=[],turns:number[]=[]
  for(let i=0;i<steps;i++){
    const a=headings[(i+steps-5)%steps],b=headings[(i+5)%steps]
    const bend=Math.atan2(a.x*b.z-a.z*b.x,a.dot(b))
    const speed=1.431-1.026*MathUtils.smoothstep(Math.abs(bend),.042,1.049)
    turns.push(MathUtils.clamp(bend*1.42,-1,1))
    speeds.push(speed)
    times.push(times[i]+interval/speed)
  }
  const period=times[steps]
  function at(clock:number){
    const t=clock%period
    let l=0,r=steps
    while(r-l>1){
      const m=(l+r)>>1
      if(times[m]>t)r=m
      else l=m
    }
    const a=(t-times[l])/(times[r]-times[l])
    const value=(data:number[])=>MathUtils.lerp(data[l],data[r%steps],a)
    const p=samples[l].clone().lerp(samples[r],a)
    const head=headings[l].clone().lerp(headings[r],a).normalize()
    return {p,head,speed:value(speeds),turn:value(turns)}
  }
  return {at,period}
}

export const passages=[course(canal),course(outer)]
