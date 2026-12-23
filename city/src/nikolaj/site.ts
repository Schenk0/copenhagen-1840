import {along, frame, type Frame, type P} from '../geometry'

// East along the lost nave, north towards Store Kirkestræde. The base is
// the common part of Øster 97 in the 1806 and 1860 cadastral surveys.
export const centre:P=[154,-125.416]
const a=-Math.PI*.1
export const axis=frame(centre,Math.cos(a),Math.sin(a))
export const pt=axis.point
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]
export const face=(x:number,n:number,s:number,t:number)=>along(pt(x,n),pt(s,t))
export const path=(...p:P[])=>p.map(a=>pt(...a))
export function rect(g:Frame,l:number,r:number,b:number,t:number){
  return [g.point(l,b),g.point(r,b),g.point(r,t),g.point(l,t)]
}
export function outer(x:number,n:number,halfX:number,halfN:number){
  return [
    {g:face(x+halfX,n,x+halfX,n-1),r:halfN},
    {g:face(x,n-halfN,x-1,n-halfN),r:halfX},
    {g:face(x-halfX,n,x-halfX,n+1),r:halfN},
    {g:face(x,n+halfN,x+1,n+halfN),r:halfX},
  ]
}

export const half=5.864, end=6.49, inset=4.408, inner=3.78, gate=1.125
export const porch=13.478, wing=12.98, flank=12.04
export const ledge=16.786, balcony=26.42, watch=35.209, loft=41.371, roof=46.55, crest=47.774
export const deck=.506
// Schmidt's section cuts across the two old doors to the open air.
// One faces east over the former nave, the other south under the clock.
export const terraceDoor={x:1.216,r:.565}
export const walkDoor={x:2.45,r:.726}
export const clockWidth=6,clockDepth=5.235,rail=1.177
export const turret=path([3.16,-5.796],[3.22,-7.226],[4.914,-7.967],[6.58,-7.216],[6.54,-5.712])

// Each wing of brickwork leans into the main wall. The two western
// buttresses turn slightly south. Only the southern one had a passage.
function pier(x:number,n:number,u:number,v:number,length:number,width:number,street=false,arch=false){
  const g=face(x,n,x+v,n-u)
  return {g,length,width,arch,street}
}
export const piers=[
  pier(-5.312,half,-.047,1,4.876,2.284),
  pier(.625,half,-.053,1,4.645,2.11),
  pier(-5.329,-half,.109,-1,3.98,2.29),
  pier(1.126,-half,.027,-1,3.77,2.128),
  pier(-end,4.641,-1,-.114,4.082,2.327,true),
  pier(-end,-4.641,-1,-.118,4.119,2.337,true,true),
]
export const through=1.68
export const oldTrees=path([18.48,-12.6],[23.53,-16.1],[12.68,18.752],[32.47,12.76],[40.883,-24.914],[70.62,-4.08],[38.631,-16.737],[77.04,18.983],[97.623,-13.275])
