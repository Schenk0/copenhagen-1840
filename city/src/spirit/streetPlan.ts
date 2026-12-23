import type {Plan} from '../courts'
import type {Site} from '../district'
import {along,dist} from '../geometry'
import {pt,route} from './site'
import {rectangle} from './yardPlan'

type House={id:number;p:Plan;door:number;bays:number}
const lines=[
  [pt(20.498,55.357),pt(15.485,65.137)],
  [pt(15.85,55.003),pt(11.637,65.32)],
  [pt(9.401,54.565),pt(5.435,65.047)],
  [pt(2.541,54.026),pt(.084,63.96)],
  [pt(-4.183,53.521),pt(-6.017,63.801)],
]
export const officers:House[]=lines.slice(1).map(([v,u],i)=>({
  id:140-i,p:[lines[i][0],v,u,lines[i][1]],door:[1,0,2,0][i],bays:i?3:2,
}))
export const range:Plan=[officers[0].p[0],officers[3].p[1],officers[3].p[2],officers[0].p[3]]
export const midwife:House={
  id:141,p:[pt(40.72,56.958),pt(34.94,56.469),pt(31.747,66.677),pt(37.39,67.133)],door:2,bays:3,
}
export const shoemaker:House={
  id:142,p:[pt(47.221,57.481),pt(40.72,56.958),pt(37.39,67.133),pt(44.07,67.047)],door:0,bays:3,
}
export const school=route([60.753,58.441],[47.221,57.481],[45.137,63.521],[59.923,66.176],[62.299,60.428])

// The bookseller's six bays are visible from the southern church gates.
// Winther's house is followed by a two-storey return on the lane.
export const speer:House={
  id:10,p:[pt(54.448,-51.327),pt(41.71,-48.446),pt(42.721,-39.119),pt(54.925,-41.227)],door:3,bays:6,
}
export const winther:House={
  id:9,p:[pt(67.428,-53.42),pt(54.448,-51.327),pt(54.923,-41.089),pt(68.917,-42.995)],door:2,bays:5,
}
export const silk:House={
  id:9,p:[pt(69.239,-33.151),pt(68.917,-42.995),pt(62.736,-42.153),pt(62.728,-32.796)],door:4,bays:5,
}
export const stairs:Plan=[pt(62.76,-39.244),pt(62.694,-42.152),pt(58.036,-41.423),pt(58.138,-38.576)]

function stoop({p:[a,b],bays,door}:House){
  const x=dist(a,b)*(door+.5)/bays
  return rectangle(along(a,b),x-.739,x+.739,.03,.815)
}
const staff=pt(7.138,59.214),room=pt(53.71,61.261),square=pt(54.617,-45.113)
export const streetSites:Site[]=[
  {
    name:'Kokkegade',x:staff[0],z:staff[1],
    omit:officers.map(h=>'Frimands:'+h.id),
    footprints:officers.flatMap(h=>[h.p,stoop(h)]),
  },
  {
    name:'Helliggeistes Kirkeskole',x:room[0],z:room[1],
    omit:['Frimands:143','Frimands:141','Frimands:142'],
    footprints:[midwife.p,shoemaker.p,school,stoop(midwife),stoop(shoemaker),
      rectangle(along(school[4],school[0]),.189,2.351,0,1.176)],
  },
  {
    name:'Gamle Amagertorv',x:square[0],z:square[1],
    omit:['Frimands:9','Frimands:10'],
    footprints:[speer.p,winther.p,silk.p,stairs,stoop(speer),stoop(winther),stoop(silk)],
  },
]
export const streetPass=[
  route([71.921,-28.516],[71.913,-47.644],[69.766,-55.631],[62.813,-56.178],[48.816,-53.893],[41.367,-51.577],[29.113,-47.441]),
  route([65.478,54.579],[63.938,57.437],[59.212,54.224],[51.166,53.688],[42.616,52.477],
    [32.331,51.354],[21.743,51.114],[11.731,50.219],[-2.81,49.172],[-12.716,48.114]),
]
