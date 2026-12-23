import {frame,type P} from '../geometry'

// Origin at the crossing. The 1888 survey (Danmarks Kirker, fig. 36)
// gives the angle within Nørre 34. Dimensions from the measured plan, fig. 3.
const angle=-15.993*Math.PI/180
export const axis=frame([-511.613,-242.515],Math.cos(angle),Math.sin(angle))
export const pt=axis.point,at=axis.pos
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]
export function side(x:number,n:number,dx:number,dn:number){
  return frame(pt(x,n),axis.dx*dx+axis.dz*dn,axis.dz*dx-axis.dx*dn)
}
export const sill=.168,choirFloor=sill+.313
export const pierX=3.111
export const east=9.31,outer=9.932,inside=8.974
export const crossing=5.236
export const southBay=-15.181,northBay=25.266
export const south=-15.614,north=25.914
export const pocket=5.724
export const ribs=[-east,-pierX,pierX,east]
export const transepts=[southBay,-crossing,crossing,15.148,northBay]
export const westEnd=-20.567,westRoom=-18.221
export const towerEast=-9.127,towerAt=(towerEast+westEnd)/2,towerDepth=(towerEast-westEnd)/2
export const organ=-11.396,towerRoom=3.254,passage=1.241
export const endDoor=1.142
export const eave=10.369,high=22.287,choirEave=10.201,choirTop=17.913
export const crossSpring=5.245
export const ribHeight=11.168
export const crown=11.724
export const choirSpring=5.236,choirCrown=10.974
export const deck=25.182,spire=31.992
export const altar=18.898
export const eastLine:P[]=[[east,5.252],[14.78,4.939],[19.17,4.593],[21.319,1.622],[21.319,-1.622],[19.17,-4.593],[14.78,-4.939],[east,-5.252]]
export const buttress=1.099
export const southFace=side(0,south,-1,0),northFace=side(0,north,1,0)
export const westFace=side(westEnd,0,0,1)
export const royalBay=side(outer,0,0,-1)
export const stairs:P[]=[[-10.659,-13.731],[10.659,-13.731],[10.517,-6.61]]
export const stool=1.448

// Group pews by aisle in the pre-1865 plan (fig. 42). The northern
// transept served two rows of bays, the south only one.
export type Row={x:number;n:number;w:number;depth:number;count:number;toward:'east'|'south'|'north'}
export const pews:Row[]=[]
for(const s of [-1,1]){
  const n=s*2.886
  pews.push({x:-6.341,n,w:3.226,depth:4.581,count:6,toward:'east'})
  pews.push({x:-1.518,n,w:3.226,depth:1.961,count:2,toward:'east'})
  pews.push({x:5.958,n,w:3.226,depth:4.304,count:5,toward:'east'})
  for(const x of [3.219,6.859]){
    const u=s*x,w=x>6?3.311:3.487
    pews.push({x:u,n:-8.574,w,depth:5.13,count:7,toward:'north'})
    pews.push({x:u,n:7.447,w,depth:3.134,count:4,toward:'south'})
    pews.push({x:u,n:12.905,w,depth:3.181,count:4,toward:'south'})
    pews.push({x:u,n:18.931,w,depth:5.77,count:7,toward:'south'})
  }
}
