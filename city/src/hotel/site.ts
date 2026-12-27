import {along,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

// From the long front on Ved Stranden around the clipped corner into
// Fortunstræde. x runs towards the corner, depth into the building.
export const key='Øster:152'
const [[,a],[,b]]=numberedHouses.filter(([id])=>id===key)
export const plot=[a[0],a[1],a[2],b[1],b[2],b[3],b[4],b[5],a[4]]
export const axis=along(a[0],a[1]),width=dist(a[0],a[1]),bay=width/9
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const face=(x:number,d:number,u:number,v:number)=>along(point(x,d),point(u,v))
export function local([x,z]:P):P{
  x-=axis.x
  z-=axis.z
  return [x*axis.dx+z*axis.dz,z*axis.dx-x*axis.dz]
}
export const floor=7.948,ceil=12.264,first=floor*.5
export const centre=(i:number)=>bay*(i+.5)
export const gate={x:centre(7),half:1.263,head:2.794,back:10.312}
export const stair={left:17.588,mid:19.451,right:21.335,front:2.744,foot:5.307,head:8.618,back:10.451}
export const room={left:6.292,right:15.394,front:.463,back:6.488,door:4.026,w:1.637}
export const lights=[centre(2),centre(3),centre(4)]
export const sash={low:8.783,top:11.636,width:1.393}
export const dining=point(13.716,4.114)
export const tripod=point(centre(3)-.31,.267)
export const cameraHeight=8.928
export const vista=point(10.714,1.975)
export type Bound=[l:number,r:number,a:number,b:number,lo:number,hi:number]
