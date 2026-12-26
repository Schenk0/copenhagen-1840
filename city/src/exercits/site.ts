import {type P} from '../geometry'
import {at} from '../orlog/site'
import {cross,pt as court} from '../ridebane/site'
import {pt,quay} from '../toejhus/site'
import {box as rectangle} from '../gammelholm/layout'

export const yard=(u:number,d:number,a=0)=>at(quay,u,-d,a)
export const palace=(x:number,d:number,a=0)=>at(cross(x,d),0,0,a)

// Parade ground on the harbour side of Proviantgaarden. The turns are
// tangent to the two straight runs. Keep the centre file on the same
// cadence all the way around, with a shorter step on the inside.
export const yardCentre=pt(57.83,143.081)
export const parade=yard(57.83,143.081)
export const tempo=102,step=.684,laps=112,pause=16
export const radius=7.186
const circle=Math.PI*radius
const run=step*laps/2-circle,half=run/2
export function track(distance:number){
  const length=step*laps
  const u=(distance+half+length)%length
  const reverse=u>=length/2
  const s=reverse?-1:1
  const t=reverse?u-length/2:u
  const a=Math.max(0,t-run)/radius
  return {x:s*(Math.min(t,run)-half+radius*Math.sin(a)),d:s*radius*Math.cos(a),
    angle:reverse?Math.PI-a:-a,curve:t>run}
}

export const cavalry=palace(-27.379,133.442)
export const coach=palace(25.483,132.171,-.193)
export const yardCoach=[
  rectangle(coach,.303,0,4.217,1.942),rectangle(coach,4.592,0,2.966,2.014)
]
export const stage=palace(48.212,171.885,-Math.PI/2)
export const scenery=[rectangle(stage,0,0,9.844,1.294)]
export const battery=yard(-46.79,135.484,.044)
export const guns=[-14.44,-9.43,-4.42,8.243,13.253,18.263].map(u=>at(battery,u,-2.116,Math.PI/2))
export const gunsites=guns.map(f=>rectangle(f,-.039,0,3.664,1.741))
export const sheer=at(battery,1.896,-1.784)
export const hoistFeet=[...[-1,1].map(s=>rectangle(sheer,s*2.822,0,.625,3.713)),rectangle(sheer,0,0,3.731,1.119)]
export const wheelwright=yard(-110.264,33.914,.1)
export const workbenches=[rectangle(wheelwright,0,0,5.246,.971)]

export const ring=court(-27.379,133.442)
export const courtRoute=(...a:P[])=>a.map(v=>court(...v))
