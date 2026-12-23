import {frame,type P} from '../geometry'
import type {Visit} from '../district'

// DK fig. 19 on Berggreen sheet 19. The axis is the long direction
// of the hall, with positive n looking out along Strandgade.
const a=38.564*Math.PI/180
export const axis=frame([558.07361,552.95225],Math.cos(a),Math.sin(a))
export const pt=axis.point,at=axis.pos,tau=Math.PI*2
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
export const churchName='Frederiks tydske Kirke'
export const end=18.281,front=11.125,inside=16.851,back=9.711
export const vestry=5.037,rear=16.967,wing=10.812,steps=17.832
export const porch=20.542,tower=5.262,centre=(front+porch)*.5
export const frontDoor=1.289,portal=1.296
export const stair={half:1.824,n:21.691,run:2.069,rise:1.328,count:7}
export const flank={centre:8.083,half:1.51,n:19.212,run:1.762,rise:1.172,count:6}
export const floor=3.012,landing=2.257
export const marches=[
  {top:floor,n:10.237,run:1.826,rise:floor-landing,count:4},
  {top:landing,n:14.482,run:2.574,rise:landing-stair.rise,count:5},
]
export const ceiling=17.349,eave=17.94,ridge=30.916
export const sill=5.135,spring=13.993,lightR=.989
export const widths=[1.967,5.691,9.392,13.191]
export const lengths=[-5.743,-1.906,2.067,5.934]
export const ends=widths[3],balcony=lengths[3]
export const dais={edge:-3.082,run:.911,height:.473,count:3,half:7.622}
export const pews={left:2.644,right:11.142,first:-.971,last:4.021}
export const font:P=[6.154,-8.591]
