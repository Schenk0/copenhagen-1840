import raw from '../data/trips.json'
import type {Visit} from './district'
import {dist, type P} from './geometry'
import {footing,move,measure, nearest, projection, route, stops, viewpoints} from './world'

type Mark = Visit & {at:number}
export type Walk = ReturnType<typeof measure> & {name:string; stops:Mark[]; direct?:boolean; heights?:number[]}
const byName = new Map(viewpoints.map(place => [place.name, place]))

// A player can join a route in the middle or return after exploring a shop.
// At a crossing, prefer the leg they were on when they left the walk.
export function alongWalk({path,distances,heights}: Pick<Walk,'path'|'distances'|'heights'>, p:P, last=0, height?:number) {
  let gap = Infinity, at = 0
  for (let i=1;i<path.length;i++) {
    const a=path[i-1], b=path[i], xz=dist(p,nearest(p,a,b))
    if (xz>gap+.01) continue
    const f=projection(p,a,b)
    // Each turn of a spiral occupies much the same space on the plan.
    // Use the height sampled by the walker to rejoin the right turn.
    let d=xz
    if(heights && height!==undefined){
      const y=heights[i-1]+f*(heights[i]-heights[i-1])
      if(Math.abs(y-height)>1.2)continue
      d=Math.hypot(xz,y-height)
    }
    const t=distances[i-1]+f*(distances[i]-distances[i-1])
    if (d<gap-.01 || Math.abs(t-last)<Math.abs(at-last)) {
      gap=d
      at=t
    }
  }
  return {gap,at}
}

const original=measure(route)
export const morning:Walk = {
  ...original,
  name:'Market morning',
  stops:stops.slice(0,5).map(s=>({...s,at:alongWalk(original,s.pos).at})),
}

export const walks:Walk[] = [morning, ...raw.map(({name,path,stops,heights})=>{
  const line=measure(path as P[])
  return {...line,name,heights,stops:stops.map(([label,i])=>{
    const v=byName.get(String(label))
    if (!v) throw new Error('Missing stop on '+name+' · '+label)
    return {...v,at:line.distances[Number(i)]}
  })}
})]

export function directions(w:Walk, from:number) {
  const [x,z]=w.at(from)
  const [u,v]=w.at(from+3.1)
  return Math.atan2(u-x,z-v)
}

export function join(w:Walk,p:P,last=0,height?:number) {
  const {gap,at}=alongWalk(w,p,last,height)
  return gap>3 || at>w.length-1 ? null : at
}

// A passing cart can put the traveller on the wrong side of a stall.
// Pick a visible point beyond it, or step round the corner first. Never
// advance the itinerary past an unvisited stop, or jump through a wall.
export function detour(walk:Walk,from:number,limit:number,p:P,y:number,occupied:(p:P)=>boolean){
  function visible(a:P,b:P){
    const n=Math.ceil(dist(a,b)/.27)
    let q=a,h=y
    for(let i=1;i<=n;i++){
      const end:P=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]
      const next=move(q,end[0]-q[0],end[1]-q[1],h)
      const g=footing(end,h)
      if(dist(next,end)>.018||Math.abs(g-h)>.28||occupied(end))return false
      q=end
      h=g
    }
    return true
  }
  for(const d of [1.73,3.54,5.51,7.63,9.12]){
    const at=Math.min(from+d,limit)
    const end=walk.at(at)
    if(visible(p,end))return {at,via:end}
    if(at===limit)break
  }
  const heading=directions(walk,from)
  for(const d of [1.6,3.18])for(const offset of [.72,-.72,1.49,-1.49,2.18,-2.18,2.83,-2.83]){
    const via:P=[p[0]+Math.sin(heading+offset)*d,p[1]-Math.cos(heading+offset)*d]
    if(!visible(p,via))continue
    for(const ahead of [2.91,5.53,.1]){
      const at=Math.min(from+ahead,limit)
      if(visible(via,walk.at(at)))return {at,via}
    }
  }
}

export const metres=(d:number)=>d<1000 ? Math.round(d)+' m' : (d/1000).toFixed(1)+' km'
