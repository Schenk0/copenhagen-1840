import type {Grove} from '../rosenborg/walks'
import type {Flight} from '../district'
import {along,clamp,frame,type Frame,type P} from '../geometry'
import {bankLevel} from '../christiansvold/site'
import {at,local} from '../orlog/site'
import {box} from '../gammelholm/layout'

const pad=(x:number,z:number,a:number)=>frame([x,z],Math.cos(a),Math.sin(a))
export const ground=(p:P)=>bankLevel(p)??0
export const smith=pad(238.755,803.217,1.752)
export const sea=pad(203.193,853.089,-2.962)
export const mill=pad(441.813,890.113,-2.413)
export const entry=pad(714.678,880.727,-.214)
export const bank=pad(732.112,924.461,.449)
export const study=pad(946.889,830.746,-3.11)
export const parade=pad(1464.044,459.646,-.45)
export const field=pad(1498.722,500.918,-.45)
export const oil=pad(1681.118,271.446,-.813)
export const braces=pad(1718.16,292.721,-.813)
export const path=(f:Frame,...p:P[])=>p.map(a=>f.point(...a))

export const randenPaths:P[][]=[
  [[241,765],[247,780],...path(smith,[-5,6],[1,5],[9,4]),[237,831],[215,843],sea.point(-7,1)],
  [[211,754],[201,786],[194,816],[198,840],sea.point(7,-3)],
  [[421,830],[426,852],[434,878],...path(mill,[8,-.28],[3,5],[-5,5],[-8,2]),[457,897],[478,898]],
  [[716,853],[715,871],...path(entry,[-8,1],[-2,1],[9,1],[12,-2]),[729,897],[729,908],[720,920],[728,931]],
  [[934,749],[925,768],[934,790],[934,810],[940,824],...path(study,[4,3],[-1,4],[-7,6]),[967,844],[974,855]],
  [[965,736],[966,768],[978,803],[977,837],[974,855]],
  [[1441,428],[1443,454],...path(parade,[-16,1],[-7,0],[1,1],[13,1],[22,3]),[1498,446]],
  [[1510,384],[1508,431],[1496,463],[1500,487],field.point(-8,4),field.point(-9,-3),[1492,516]],
  [[1656,257],[1673,270],...path(oil,[-8,5],[0,6],[11,4]),[1699,244],[1696,213]],
  [[1666,282],[1681,309],[1709,304],braces.point(-4,1),braces.point(-4,-6),[1739,296]]
]

// This eastern edge of Arsenaløen was still receiving timber revetments
// in the 1840s. Keep both approaches to the old naval yards open.
export const quay=along([1589.58,219.17],[1738.51,24.59])
export const rig=at(quay,48.36,0)
export const heaps=at(quay,82.183,37.635,.221)
export const loads=at(quay,105.387,7.041)
export const scratch=pad(1550.314,141.31,-.183)
export const arsenalPaths:P[][]=[
  path(quay,[1,7],[15,11],[29,14],[43,15],[53,15],[63,9],[87,9],[112,12],[135,9]),
  path(quay,[35,14],[45,22],[69,28],[78,27],[93,24],[111,20],[133,7]),
  [[1532,132],[1548,136],[1570,129],[1599,135],quay.point(61,32),quay.point(69,28)]
]

// A plankway goes up beside the working ropes. Two flights allow barrows
// (and the player) to approach from either side without crossing the drop.
export const width=1.439,run=5.163,span=12.337,high=2.431,count=14
export const top=span/2+run
export const platform=at(rig,8.141,18.569)
export const atTop=(u:number)=>high*clamp((top-Math.abs(u))/run,0,1)
export const cheeks=[1,-1].map(s=>box(platform,0,s*width,2*top,.134))
const near=([x,z]:P)=>Math.abs(x-platform.x)<14&&Math.abs(z-platform.z)<14
export function level(p:P){
  if(!near(p))return
  const [u,n]=local(platform,p)
  if(Math.abs(n)<=width&&Math.abs(u)<top)return atTop(u)
}
export function flight(p:P):Flight|undefined{
  if(!near(p))return
  const [u,n]=local(platform,p),station=Math.abs(u)-span/2
  if(Math.abs(n)>width||station<-.68||station>run+.68)return
  const s=Math.sign(u)
  return {station,dx:s*platform.dx,dz:s*platform.dz,top:high,run,drop:high,count,first:0}
}

export const randenTrees:Grove[]=[]
for(const [f,x,n,scale] of [
  [smith,-8.712,2.246,1.321],[smith,-10.699,3.717,1.116],[smith,9.737,-2.163,1.307],
  [sea,8.243,-3.371,1.416],[sea,10.518,-6.14,1.134],[sea,-12.941,-7.263,1.224],
  [study,11.316,5.044,1.181],[study,14.116,7.838,1.479],[study,-10.693,-2.944,1.132],
  [parade,-16.441,-5.24,1.408],[parade,-17.167,-9.821,1.259],[parade,16.738,-7.61,1.291],
  [field,-11.037,7.926,1.119],[field,-14.016,6.421,.996],[field,11.928,7.761,1.127],
  [oil,11.876,-3.596,1.204],[oil,-11.897,-3.284,1.36],[oil,-13.682,-5.916,1.135]
] as const)randenTrees.push({at:f.point(x,n),height:1.088*scale,scale})

// Let a shoulder camera see across the handrail when the walker is on
// deck. The rail itself remains a continuous collision boundary.
export function blocked(p:P,y:number){
  if(!near(p))return
  const [u,n]=local(platform,p)
  if(Math.abs(u)<top+.3&&Math.abs(Math.abs(n)-width)<.38&&y>atTop(u)+1.187)return false
}
