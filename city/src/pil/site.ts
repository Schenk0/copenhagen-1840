import {position} from '../gates/site'
import {along,type P} from '../geometry'
import {lake} from '../glacis/lots'
import {bank} from '../lakebank/site'
import {shore as sortedam} from '../farimags/site'
import {shore} from '../peblinge/site'

// Wroblewski recalled a sparse line leaning over the reeds here.
// Leave the wicket, shed and the old willow next to them alone.
export const peblingeWillows=[
  [23.68,1.304,1.441,1.216],[36.24,2.218,1.156,1.356],
  [84.73,1.483,1.619,1.482],[129.07,1.012,1.233,1.105],
  [137.28,1.948,1.389,1.459],[185.03,1.716,1.674,1.237],
  [249.11,1.403,1.469,1.181],[274.58,2.361,1.224,1.438],
  [283.31,1.107,1.527,1.293],[341.74,2.728,1.277,1.354],
  [403.64,1.286,1.571,1.315],[412.02,1.882,1.198,1.118],
  [457.97,1.395,1.183,1.381],[488.12,2.153,1.689,1.367]
].map(([u,setback,scale,height])=>({at:shore.point(u,-setback),scale,height}))

// Use the existing trees closest to each of the other lake walks.
// Distances run along the bank, then perpendicular to it. The model
// reaches out along +X, towards the water on that side of the lake.
const bends=[
  [shore,19,494,-3,0,1],
  // South of the jetty the footway passes between the trees and water.
  [lake,205,375,0,5.11,-1],
  [sortedam,16,92,3,4.11,1],
  [bank,216,455,-8.12,0,1],
  [along([-1270,-147],[-1310,-415]),0,64,-9.43,0,1]
] as const

export function willowAngle(at:P){
  if(at[0]>-382||at[1]>191)return
  for(const [f,a,b,left,right,s] of bends){
    const [u,n]=position(f,at)
    if(u>a&&u<b&&n>left&&n<right)return Math.atan2(f.dx*s,f.dz*s)
  }
}
