import raw from '../data/trips.json'
import type {Visit} from './district'
import {dist, type P} from './geometry'
import {measure, nearest, projection, route, stops, viewpoints} from './world'

type Mark = Visit & {at:number}
export type Walk = ReturnType<typeof measure> & {name:string; stops:Mark[]}
const byName = new Map(viewpoints.map(place => [place.name, place]))

// A player can join a route in the middle or return after exploring a shop.
// At a crossing, prefer the leg they were on when they left the walk.
export function alongWalk({path, distances}: ReturnType<typeof measure>, p:P, last=0) {
  let gap = Infinity, at = 0
  for (let i=1;i<path.length;i++) {
    const a=path[i-1], b=path[i], d=dist(p,nearest(p,a,b))
    if (d>gap+.01) continue
    const t=distances[i-1]+projection(p,a,b)*(distances[i]-distances[i-1])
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

export const walks:Walk[] = [morning, ...raw.map(({name,path,stops})=>{
  const line=measure(path as P[])
  return {...line,name,stops:stops.map(([label,i])=>{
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

export function join(w:Walk,p:P,last=0) {
  const {gap,at}=alongWalk(w,p,last)
  return gap>3 || at>w.length-1 ? null : at
}

export const metres=(d:number)=>d<1000 ? Math.round(d)+' m' : (d/1000).toFixed(1)+' km'
