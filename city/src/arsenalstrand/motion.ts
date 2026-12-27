export const teamCentre=-2.867
export const secondLead=.379
export const radius=2.613
export const incline=.697
const pace=.961
const tip=incline+.843
const {sin,cos,PI}=Math

function distance(t:number){
  return pace*t+.188*sin(.574*t)+.041*sin(2.491*t)
}
function velocity(t:number){
  return pace+.188*.574*cos(.574*t)+.041*2.491*cos(2.491*t)
}

// Two chain-wheel turns per horse circuit, four scoops per wheel turn.
// Each integer crossing of release marks a load leaving the drum.
export function millMotion(time:number){
  const travel=distance(time),speed=velocity(time)
  const angle=2*travel/radius
  return {travel,speed,angle,release:(angle-tip)*2/PI}
}

// Solve the short interval backwards so a released load falls under
// gravity even as the horses slow, or if we skip a frame at distance.
export function sinceTip(time:number,release:number){
  const target=(Math.floor(release)*PI/2+tip)*radius/2
  let t=time-(release-Math.floor(release))*PI*radius/(4*pace)
  for(let i=0;i<2;i++)t+=(target-distance(t))/velocity(t)
  return time-t
}
