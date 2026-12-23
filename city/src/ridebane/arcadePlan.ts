import type {Frame} from '../geometry'
import {court,line,portal,route} from './site'

export type Arcade={
  f:Frame
  step:number
  count:number
  depth:number
  pier:number
  reveal:number
}

export function portico(side:number):Arcade {
  const end=36.502,start=14.127
  const x=side>0?start:-end
  return {f:line(x,264.713,x+1,264.713),step:(end-start)/5,count:5,depth:4.405,pier:1.415,reveal:.846}
}

export function supports({f,step,count,pier,reveal}:Arcade){
  return Array.from({length:count+1},(_,i)=>
    court(f,i*step-pier*.5,i*step+pier*.5,-reveal,.135))
}

export const gateFootprints=[-1,1].flatMap(s=>{
  const outer=s*41.967,u=s*(portal.centre+portal.half-.02)
  const {f,depth,step,count}=portico(s)
  return [route([u,273.71],[s*13.927,272.42],[s*13.96,264.71],[s*14.64,264.71],
      [s*14.64,269.118],[outer,269.118],[outer,280.061],[u,280.061]),
    ...supports(portico(s)),
    court(f,step*count-.56,step*count+.58,-depth,0),
    court(f,-.58,.565,-depth,0)]
})
export const coveredWalks=[-1,1].map(s=>{
  const {f,step,depth}=portico(s)
  return [f.point(.5*step,2),f.point(.5*step,-depth*.6),f.point(step*4.5,-depth*.6),f.point(step*4.5,2)]
})
