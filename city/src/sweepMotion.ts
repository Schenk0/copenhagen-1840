import {MathUtils} from 'three'

const {lerp,smoothstep}=MathUtils
const {sin,cos}=Math
const period=11.56
// Start, pull duration and the patch of paving to reach on each pass.
const strokes=[
  [0,.586,.594,.882],
  [1.124,.551,.447,.946],
  [2.209,.64,.612,.858],
  [3.894,.617,.526,.921],
  [5.033,.481,.364,.786],
  [5.977,.524,.429,.868],
  [7.132,.659,.614,.907]
] as const

// The figure, swish and grit use the same local clock. The tuft comes
// back above the paving, then rests beside the pile between groups.
export function sweepMotion(time:number){
  const beat=time+.139*sin(time*.816)+.157*sin(time*.353)
  const cycle=Math.floor(beat/period),t=beat-cycle*period
  let i=0
  while(i+1<strokes.length&&t>=strokes[i+1][0])i++
  const [start,duration,far,depth]=strokes[i]
  const [next,,x1,z1]=strokes[(i+1)%strokes.length]
  const progress=Math.min(1,(t-start)/duration)
  const pull=smoothstep(progress,0,1)
  const end=next||period
  const back=smoothstep(t,Math.max(start+duration,end-.59),end)
  const lift=.085*4*back*(1-back)
  const load=4*pull*(1-pull)*(.51+.79*far)
  const dx=.026*sin(time*1.41),dz=.021*cos(time*1.746)
  const x=lerp(-.115,(back?x1:far)+dx,1-pull+back)
  const z=lerp(.647,(back?z1:depth)+dz,1-pull+back)+.078*load-.79*lift
  const rest=smoothstep(t,7.747,8.52)-smoothstep(t,10.578,11.377)
  const stroke=progress<1?cycle*strokes.length+i:undefined
  return {x,z,lift,load,stroke,progress,rest}
}
