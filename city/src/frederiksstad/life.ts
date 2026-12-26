import {barrow} from '../carts'
import {promenade} from '../company'
import {resident} from '../crowd'
import {errands} from '../errands'
import type {P} from '../geometry'
import type {Activity} from '../people'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {axis,lawn,pt,route,signs} from './site'
import {deck,here} from './ruinPlan'
import {lines} from './workshops'

function figure(p:P,q:P,clothes:number,action:Activity,height?:number){
  resident(p,Math.atan2(q[0]-p[0],q[1]-p[1]),clothes,action,height)
}

export function quarter(){
  const south=pt(-14.719,203.157)
  figure(south,here(0,-25),3,'draw')
  figure(pt(-15.53,202.811),south,7,'watch')
  figure(here(5.14,8.36),here(-.22,-14),2,'draw',deck)
  figure(here(4.038,6.178),here(5.14,8.36),10,'watch',deck)
  figure(pt(-45.56,229.817),pt(-45.64,228.83),11,'stoop')
  figure(pt(-46.788,230.267),pt(-45.56,229.817),4,'talk')
  figure(pt(-47.448,237.985),pt(-48.391,237.139),3,'tend')
  figure(pt(-42.418,258.22),pt(-43.82,258.127),6,'browse')
  figure(pt(51.285,262.18),pt(52.345,262.71),7,'stoop')
  figure(pt(53.789,264.552),pt(52.418,262.71),5,'watch')
  barrow(pt(-37.342,224.715),Math.atan2(axis.dz,axis.dx)+.28,'empty')
  errands(route([-45.9,250],[-46,264.5],[-34,266.4],[-23,272],[-18,282],[-6,289],[13,287],
    [28,275],[39,264],[48,251],[46,235],[36,222],[24,214],[7,206],[-9,207],[-28,216],
    [-38,220],[-39,229],[-41,243]),[7,9,3,6,11,8],1.013,[4])
  for(const s of signs){
    const p=(x:number,n:number)=>pt(s*x,n)
    figure(p(26,146),p(27,147),10,'talk')
    figure(p(27,147),p(26,146),s>0?7:2,'watch')
    const put=stand(axis)
    put('case',24.113*s,143.919,.183)
    put('bundle',24.297*s,144.766,.317)
    put('pot',37.957*s,117.691,.391)
    errands([p(4,139),p(4,131),p(8,128.95),p(12,128.946),p(23,128.93),p(27,130),
      p(29.226,138),p(29.227,158),p(29.227,175),p(27,181),p(16,182),p(5,178),p(4,162)],
      s>0?[10,4,7]:[3,6,5],1.051,[1])
  }
  errands(route([-43.27,184.717],[36,184.731],[95,184.143],[165,184.711],[225,184.273],
    [289,184.03],[298,182],[287,178.077],[222,177.913],[123,178.203],[43,177.957],
    [-34,178.781],[-57,181]),[3,10,5,7,9,2,3,11,8,7,10,6,4,2,3,10,7,8,6,11,4,9],1.205,[4,13])
}

export function greenCourt(w:YardWork){
  const at=(u:number,v:number,x:number,n:number,id:number,action:Activity)=>figure(lawn(u,v),lawn(x,n),id,action)
  at(-20.67,17.844,-22.113,18.963,9,'talk')
  at(-22.113,18.963,-20.67,17.844,10,'watch')
  at(11.612,31.71,10.641,31.392,7,'talk')
  at(10.641,31.392,11.612,31.71,2,'watch')
  at(-8.887,70.617,-7.305,70.916,11,'tend')
  at(-7.305,70.916,-8.887,70.617,3,'talk')
  lines(w,293.464,67.17,0)
  lines(w,298.152,71.375,4)
  const set=stand(axis)
  set('tub',299.044,75.245)
  set('washTub',300.543,75.74)
  set('case',299.641,76.817)
  set('bundle',301.775,74.931)
  figure(pt(300.878,74.652),pt(300.543,75.74),5,'stoop')
  figure(pt(299.011,74.447),pt(299.044,75.245),7,'watch')
  barrow(pt(302.383,78.065),Math.atan2(axis.dz,axis.dx)+1.472,'cloth')
  promenade([lawn(-14,28),lawn(-14,-18),lawn(-13,-32),lawn(1,-33),lawn(13,-32),
    lawn(14,-18),lawn(14,24),lawn(13,32),lawn(2,33),lawn(-11,33)],199,[
    {at:7,clothes:[7,3],pause:[49,9.44]},
    {at:65,clothes:[5],pause:[112,10]},
    {at:133,clothes:[2,11],pause:[166,12.37]}
  ])
  errands([lawn(0,39),lawn(0,58),lawn(0,70),lawn(1,74),lawn(5,74),lawn(6,66),lawn(4,63),
    lawn(0,61),lawn(0,54),lawn(0,36),lawn(0,-31),lawn(0,-58),lawn(-1,-67),lawn(-6,-70),
    lawn(-8,-66),lawn(-1,-63),lawn(0,-57),lawn(0,-43)], [3,5,4,7,11,6,2],1.089,[1,2])
}
