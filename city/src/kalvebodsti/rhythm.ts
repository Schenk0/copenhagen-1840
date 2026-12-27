// The rider's centre of mass hangs a little above the seat. The first
// finite-amplitude correction gives the slow hang at each end of the arc.
export const length=5.24
const amplitude=.556
export const period=2*Math.PI*Math.sqrt((length-.287)/9.81)*(1+amplitude**2/16)

// Whole turns at the forward crest, half turns at the rear.
export const turns=(time:number)=>time/period+.313
export function angle(time:number){
  const phase=2*Math.PI*turns(time)
  return (amplitude+.014*Math.sin(.447*time))*(Math.cos(phase)-.0016*(Math.cos(3*phase)-Math.cos(phase)))
}
