import {frame,type P} from '../geometry'
import type {Visit} from '../district'

// The two projecting doorways and the pilasters beside Slutterigade
// locate Hansen’s plan on the boundary of Vester 1. Positive n points
// out from the law courts across Nytorv, positive x towards the prison.
const a=60.634316*Math.PI/180
export const axis=frame([-368.85,57.45],Math.cos(a),Math.sin(a))
export const pt=axis.point,at=axis.pos
export const tau=Math.PI*2
export function local([x,z]:P):P{
  x-=axis.x
  z-=axis.z
  return [x*axis.dx+z*axis.dz,x*axis.dz-z*axis.dx]
}
export function side(x:number,n:number,dx:number,dn:number){
  return frame(pt(x,n),axis.dx*dx+axis.dz*dn,axis.dz*dx-axis.dx*dn)
}
export function visit(name:string,p:P,look:P,pitch:number,detail:string):Visit{
  const pos=pt(...p),target=pt(...look)
  return {name,pos,angle:Math.atan2(target[0]-pos[0],pos[1]-target[1]),pitch,detail}
}
export const route=(...p:P[])=>p.map(v=>pt(...v))
export const box=(x:number,u:number,n:number,v:number)=>route([x,n],[u,n],[u,v],[x,v])
export const span=28.416,face=1.531,sideDoor=19.679
export const columns=[-10.231,-6.139,-2.047,2.047,6.139,10.231]
export const shaftZ=5.413
export const stage={width:11.976,edge:6.759,rise:.493,run:.982,count:3}
export const step={width:5.587,edge:-3.619,rise:1.591,run:2.966,count:9}
export const doorway=-5.417,top=stage.rise+step.rise
// The c.1826 plan shows a wider spacing between the two pairs of
// Doric columns than Hansen’s earlier proposed square vestibule.
export const hall={
  half:step.width,wall:6.192,front:-6.132,end:-24.609,
  post:1.923,r:.407,near:-10.426,far:-22.096,
  arch:6.766,rail:7.802,ceiling:10.827,entry:.794,
  bay:[-12.371,-16.261,-20.151],
}
export const pitch=14.123,cornice=15.879
export const court=side(0,face,1,0)
export const back=side(0,doorway,1,0)
export const bars=[-2.013,2.013]

// The two prison bridges are matched by the entry to the service yard.
export const arches=[
  {x:-33.357,n:-1.649,half:4.97,depth:3.298,r:3.157,spring:2.807,kind:'yard'},
  {x:33.437,n:-1.657,half:5.061,depth:3.314,r:3.157,spring:2.807,kind:'front'},
  {x:33.661,n:-41.41,half:5.117,depth:3.302,r:3.157,spring:2.807,kind:'back'},
] as const
export type Arch=typeof arches[number]
export const prisonFront=40.366
export const jail=side(prisonFront,-21.529,0,1)
export const gatehouse=pt(37.967,-44.211)
export const gateHeading=Math.atan2(-axis.dz,axis.dx)-.324
export const corner:P[]=[
  [28.416,-44.481],[28.123,-47.177],[26.988,-49.619],[25.331,-51.669],
  [23.322,-53.269],[21.092,-54.339],
]
export const magistrate:P[]=[corner[5],[-21.208,-73.482]]
export const yard:P[]=[
  [-38.271,0],[-37.923,-34.628],[-43.912,-34.71],[-43.916,-39.657],[-42.916,-48.44],
  [-50.77,-50.783],[-58.423,-51.741],[-57.029,-57.81],[-43.513,-53.37],[-41.293,-61.86],[-23.2,-56.421],
]
export const enclosure:P[]=[
  [38.626,1.552],[38.298,6.69],[55.441,11.488],[55.54,12.76],[64.383,15.601],
  [65.766,9.383],[66.474,9.417],[72.108,-5.072],[62.514,-7.469],[66.552,-16.628],
  [69.922,-15.103],[75.197,-29.531],[42.702,-44.486],
]
