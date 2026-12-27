// One course of plain stocking stitch. The outside treadles alternate.
// After six courses the knitter pauses with the thread carrier at rest.
export const courseTime=2.56,courses=6
export const period=courseTime*courses+2.06

function ease(t:number,lo:number,hi:number){
  const u=Math.max(0,Math.min(1,(t-lo)/(hi-lo)))
  return u*u*(3-2*u)
}
export function stroke(time:number){
  const at=time%period
  const row=Math.min(courses-1,Math.floor(at/courseTime))
  const t=at-row*courseTime,side=row%2===0?1:-1
  const across=ease(t,.047,.591)
  const travel=side*(2*across-1)
  const feed=ease(t,.034,.513)-ease(t,1.848,2.273)
  const seat=ease(t,.583,.782)-ease(t,1.091,1.387)
  const lift=ease(t,1.077,1.389)-ease(t,1.479,1.699)
  const press=ease(t,1.329,1.567)-ease(t,1.871,2.036)
  const pull=.051*seat-.048*ease(t,.822,1.221)-.047*ease(t,1.487,1.842)
    -.051*ease(t,1.946,2.089)+.146*ease(t,2.122,2.505)
  const pause=ease(at,courseTime*courses,period-1.189)-ease(at,period-.742,period-.107)
  return {t,side,travel,feed,seat,lift,press,pull,pause}
}
