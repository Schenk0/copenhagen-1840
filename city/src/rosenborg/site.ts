import type {P} from '../geometry'
import {frame} from '../geometry'

// Along the ridge towards Gothersgade, then out into the garden.
// Register the proportions of the engraved floors to the 1806 plot.
export const centre:P=[-128.739,-900.631]
const theta=36.823*Math.PI/180
export const axis=frame(centre,Math.cos(theta),Math.sin(theta))
export const pt=axis.point
export const outline=(...p:P[])=>p.map(v=>pt(...v))
export const rect=(x:number,n:number,w:number,d:number)=>
  outline([x-w/2,n-d/2],[x+w/2,n-d/2],[x+w/2,n+d/2],[x-w/2,n+d/2])
export const length=46.284,width=10.286,half=length/2,depth=width/2
export const twins=12.934,tower=6.341,projection=4.514,spire=6.482,stair=9.432
export const faces=[-1,1]
export const front=(u:number,n:number,turn=0)=>{
  const t=theta+turn*Math.PI/180
  return frame(pt(u,n),Math.cos(t),Math.sin(t))
}
