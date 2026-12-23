import {along,frame,type Frame,type P} from '../geometry'

// Church east points north-east along the Christianshavn street grid.
// The crossing is the origin. Positive n points towards Dronningensgade.
export const centre:P=[1001.634,466.16]
const angle=-49.35*Math.PI/180
export const axis=frame(centre,Math.cos(angle),Math.sin(angle))
export const pt=axis.point
export const local=([x,z]:P):P=>[
  (x-axis.x)*axis.dx+(z-axis.z)*axis.dz,
  (x-axis.x)*axis.dz-(z-axis.z)*axis.dx,
]
export const face=(x:number,n:number,u:number,v:number)=>along(pt(x,n),pt(u,v))
export const path=(...p:P[])=>p.map(a=>pt(...a))
export const rect=(g:Frame,l:number,r:number,b:number,t:number)=>[g.point(l,b),g.point(r,b),g.point(r,t),g.point(l,t)]
export const tau=2*Math.PI

// Measurements in Danish alen. Van Haven set out a fifty-alen square
// and extended its arms to seventy-five alen across the transepts.
const ell=.6277
export const square=25*ell, arm=37.5*ell, half=13.625*ell, west=41*ell
export const core=8*ell, tower=core-west
export const wall=1.473, base=4*ell, eaves=30*ell, ridge=31.453
export const floor=.65, gate=1.224, steps=1.38
export const low=23.964, bells=35.785, stoneTop=44.872, gallery=55.14, vase=80.681
export const sacristy={end:30.54,side:3.58,cut:1.381}
export const sacristyPlan:P[]=[
  [arm,sacristy.side],[sacristy.end-sacristy.cut,sacristy.side],
  [sacristy.end,sacristy.side-sacristy.cut],[sacristy.end,sacristy.cut-sacristy.side],
  [sacristy.end-sacristy.cut,-sacristy.side],[arm,-sacristy.side],
]

export const westFront=face(-west,0,-west,1)
export const fronts=[
  face(arm,0,arm,-1),face(0,arm,1,arm),westFront,face(0,-arm,-1,-arm)
]
export const church=[arm,arm,west,arm].map((extent,i)=>{
  const g=fronts[i]
  return {extent,g,pilasters:i===2?[-7.55,-3.558,3.558,7.55]:[-7.55,-3.465,3.465,7.55]}
})

export function drumSide(i:number,r:number){
  const a=i*tau/8
  const dx=Math.cos(a),dn=Math.sin(a)
  return face(tower+r*dx,r*dn,tower+r*dx+dn,r*dn-dx)
}

export const westernGate=2.49
export const engineHouse={l:24.735,r:30.956,b:23.081,t:27.923}
// The chamfers at both ends of Sankt Annægade follow the 1806 plot.
export const yard:P[]=[[-35.716,-28.405],[-31.513,-32.527],[80.93,-32.726],
  [80.927,28.015],[-32.083,27.54],[-35.456,24.345]]
export const limes=path(
  [-32.58,-24.29],[-32.856,-16.84],[-32.617,-7.59],[-32.453,7.14],[-32.184,14.861],[-31.632,22.07],
  [-21.26,23.01],[-9.17,25.13],[13.31,23.26],[20.33,15.889],[20.72,-21.95],[-14.91,-26.91],
  [-22.42,-20.785],[8.892,-30.817],[29.24,-18.48],[39.9,-12.07],[45.22,17.432],[62.07,21.13],
  [74.811,-23.622],[64.06,-8.25],[51.102,-26.754],[74.29,11.63],[43.763,-28.135],[56.83,6.41]
)
