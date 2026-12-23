import {frame, type P} from '../geometry'

// Origin at the public door. x runs east to the apse. n runs towards
// the university. The 1860 parcel describes the walls, excluding the stoop.
const angle=-22.79*Math.PI/180
export const axis=frame([-423.90,-169.52],Math.cos(angle),Math.sin(angle))
export const point=axis.point
export const pos=axis.pos
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]
export function face(x:number,n:number,dx:number,dn:number){
  return frame(point(x,n),axis.dx*dx+axis.dz*dn,axis.dz*dx-axis.dx*dn)
}
export const west=face(0,0,0,1)
export const half=16.267, projection=.154, rear=69.05, ambulatory=14.415
export const porch=5.19, platform=11.39
export const colonnade=[-9.044,-5.428,-1.811,1.811,5.428,9.044]
export const columnsAt=-3.329,columnFoot=.838
export const plinth=.617
export const stair=14.04, tower=6.874
export const nave=20.94, altarBay=nave+40.65, centre=(nave+altarBay)/2
export const rhythm=40.65/7
export const windowAt=(k:number)=>centre+(k-4)*rhythm
export const arcade=(k:number)=>nave+(k+.5)*rhythm
export const pillar=(k:number)=>nave+k*rhythm
export const inner=7.725, upper=8.133, aisle=12.383, eastAisle=7.126
export const gallery=plinth+7.343, rail=gallery+1.004, capital=rail+6.35
export const spring=plinth+24-inner
export const eave=17.735,ridge=25.914,barrel=inner
export const portWidth=1.647
export const northPass=arcade(5),sideDoor=1.144
export const pewInside=1.879,pewOutside=5.18
export const benches=[
  {x:23.26,y:39.127,pairs:6},
  {x:43.372,y:54.974,pairs:5},
]
export const choir=61.676,choirRadius=6.683,choirRise=.496
export const apseHeight=plinth+14.181,apseCeiling=apseHeight+eastAisle
export const tau=Math.PI*2
