import land from '../../data/waters.json'
import type {Profile} from '../defence/topography'
import {bridgeHead,position,west} from '../gates/site'
import {frame,type Frame,type P} from '../geometry'
import {local,type Grove} from '../rosenborg/walks'

const east=bridgeHead('east')
export const westGate={
  name:'Vesterport',f:west,front:-16.8,back:-52.6,cross:-34.3,half:4.916,
  opening:1.875,spring:2.774,rise:1.864
}
export const eastGate={
  name:'Østerport',f:east,front:-.68,back:-39,cross:-21.74,half:4.76,
  opening:2.041,spring:3.039,rise:1.531
}
export type Gate=typeof westGate
export const gates=[westGate,eastGate]
export const front=(g:Gate)=>frame(g.f.point(0,g.front),g.f.dx,g.f.dz)
export const back=(g:Gate)=>frame(g.f.point(0,g.back),-g.f.dx,-g.f.dz)
export const walk=(f:Frame,...points:P[])=>points.map(a=>f.point(...a))

function section(f:Frame,x:number,bank:number,lip:number,walk:number,rail:number,street:number):Profile{
  const at=(n:number)=>local(f.point(x,n))
  return {bank:at(bank),lip:at(lip),walk:at(walk),rail:at(rail),street:at(street)}
}
function abutment(g:Gate,s:number):Profile{
  return {...section(g.f,g.half*s,g.front,g.cross+5.73,g.cross,g.cross-4.13,g.back),
    walk:local(g.f.point((g.half+.53)*s,g.cross)),atGate:true}
}

// End the original avenues level with the carriage vaults. Schacks
// Bastion turns sharply between the mill yard and the western gate.
export function linkAvenues(stations:Profile[],western:Profile[]){
  stations.push(abutment(eastGate,-1))
  western.splice(-2,2,section(west,15.11,-32.55,-48.86,-65.64,-70.11,-78.79),
    abutment(westGate,1))
}

// The new banks on the other side of the passages descend into the
// existing walks behind Gyldenløves Bastion and the east bastion.
export const outworks:Profile[][]=[
  [abutment(westGate,-1),
    section(west,-24,-9.6,-21,-27,-31.2,-44.3),
    section(west,-46,8.52,-5.2,-12.1,-16.6,-30),
    section(west,-77,47.87,32.14,25.04,21.4,5.3)],
  [abutment(eastGate,1),
    section(east,14.4,-1.7,-15.73,-22.6,-26.91,-37.4),
    section(east,22.72,-24.3,-32,-36.57,-39.55,-44.15),
    section(east,38.2,-53.6,-60,-64.23,-68.11,-79.2)]
]
export const portTrees:Grove[]=[]

// One of the lawn samples falls in the sentry's apron. Move the same
// tree beside the slope, preserving the random sequence of the avenues.
export function placeGateTree(q:P){
  const [x,n]=position(west,q)
  if(Math.abs(x)<6&&n>westGate.back-6&&n<westGate.back){
    const p=west.point(-24,-46.74)
    q[0]=p[0]
    q[1]=p[1]
  }
}

// Juuel frames the inner aperture with two broad crowns and foliage at
// either end of the low houses. Leave the walks through the crest clear.
export const gateCrowns:Grove[]=[
  ...[[-25.12,-40.56,2.13,1.97],[-30.23,-42.14,1.32,1.27],[-7.57,-26.91,1.48,1.51],
    [6.87,-28.61,2.03,1.69],[13.17,-29.03,1.83,1.53],[28.96,-56.74,2.04,2.26]]
    .map(([x,n,scale,height])=>({at:east.point(x,n),scale,height})),
  ...[[-12.92,4.52,.731,.84],[-19.21,-5.447,1.31,1.19],[-31.2,1.487,.891,1.17],
    [9.56,-31.44,.973,1.04],[13.4,-39.17,1.439,1.373]]
    .map(([x,n,scale,height])=>({at:west.point(x,n),scale,height}))
]

// Keep the old bank datum used for the defence profiles. Only trim the
// flat lawn beneath the new grass where the open road comes through.
export function gateLawns(p:P[]){
  if(p===land.green[32])return [...p.slice(0,4),west.point(15.7,-67),...p.slice(8)]
  if(p===land.green[34])return p.slice(3,58)
  return p
}

function avenue(f:Frame,points:P[],size:number){
  for(const [i,p] of points.entries()){
    const scale=size*(1+.143*Math.cos(i*1.651))
    portTrees.push({at:f.point(...p),scale,height:scale*(.92+.113*Math.sin(i*2.7))})
  }
}
avenue(west,[[-8.3,5.08],[-14.28,8.51],[-20.22,12.47],[-28.46,21.08],[-35.31,26.76],[-42.62,33.15]],1.15)
avenue(west,[[-11.46,-28.93],[-27.46,-20.56],[-36.71,-14.34],[-11.24,-64.25],[-34,-59.25],[-47,-43.1]],1.47)
avenue(east,[[-19.17,-18.64],[-10.38,-17.74],[9.1,-19.04],[14.5,-18.92],[19.31,-34.29]],1.39)
avenue(east,[[-31.46,-47.48],[-41.17,-49.91],[-52.22,-47.91],[27,-65],[36.67,-77]],1.38)
for(const f of [west,east]){
  avenue(f,[[-29,131],[-34,136],[-18,149],[-13,168],[-30,159],[-17,185]],1.64)
  avenue(f,[[25,102],[29,93],[37,99],[49,111],[45,128],[32,143],[54,153],[22,166],[29,192]],1.62)
  avenue(f,[[-7.48,118],[-9.32,138],[9.66,119],[11.3,146],[12.68,157],[14.37,177]],1.19)
}
