import {frame,type P} from '../geometry'

// H. Storck's survey, Danmarks Kirker fig. 23, east to the right.
// The east side of the hospital and its two private chapels coincide
// with six bends in the boundary of Frimands 11 on the 1860 parcel plan.
const angle=-31.041092*Math.PI/180
export const axis=frame([-141.0182,-144.00062],Math.cos(angle),Math.sin(angle))
export const pt=axis.point,at=axis.pos
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]
export function side(x:number,n:number,dx:number,dn:number){
  return frame(pt(x,n),axis.dx*dx+axis.dz*dn,axis.dz*dx-axis.dx*dn)
}
export const route=(...a:P[])=>a.map(p=>pt(...p))
export const box=(x:number,u:number,n:number,v:number)=>route([x,n],[u,n],[u,v],[x,v])
export const tau=Math.PI*2

export const base=.216,choirFloor=base+.477
export const outer=10.964,inner=9.626,west=1.383
export const porch=26.914,step=-14.864,western=3.817
export const wall=outer-inner,westDoor=1.057,porchDoor=1.214
export const northWall=side(0,outer,1,0),southWall=side(0,-outer,-1,0)
export const westWall=side(0,0,0,1)
export const pierAt=[6.947,12.598,18.271,23.938,29.609,35.907]
export const grid=[west,...pierAt]
export const row=5.006,nave=36.493,organ=7.186
export const screen=35.73,choir=4.539,shoulder=5.65,altar=48.628
export const eastLine:P[]=[
  [nave,shoulder],[48.211,shoulder],[52.1,2.184],[52.1,-2.184],[48.211,-shoulder],[nave,-shoulder],
]
export const eave=14.487,ridge=25.339,eastRidge=19.783
export const spring=10.879,vault=14.071
export const tower=[29.402,35.998,4.528,11.337] as const
export const belfry=32.7,top=34.138
export const loft=3.736,balcony=7.179
export const pulpit=pierAt[2]
export const fontX=32.748,fontN=-7.371
export const chapelAt:P=[26.843,14.126],chapelWidth=4.338
export const pewStart=8.592,pewEnd=25.153,pewCount=24
export const pewBanks=[{a:1.591,b:4.523},{a:7.231,b:9.474}]

export const hospital={a:-4.047,b:8.105,south:outer,end:42.908,door:25.385,width:.936}
export const middle=(hospital.a+hospital.b)*.5
export const infirmary=[12.003,17.988,23.893,29.845,35.814,41.72]
export const hallHeight=7.042
