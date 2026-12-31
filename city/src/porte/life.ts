import {promenade} from '../company'
import {resident} from '../crowd'
import {deck} from '../defence/topography'
import {marketCart} from '../farm'
import {type Frame,type P,random} from '../geometry'
import {straw} from '../gutter'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Activity} from '../people'
import {stand} from '../placement'
import {sentryBox} from '../sentry'
import type {YardWork} from '../wing'
import {type Gate,walk,westGate} from './approaches'
import {hay} from './hay'

const turn=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
export function stage({body}:YardWork,f:Frame){
  const at=f.point
  function person(x:number,n:number,u:number,v:number,coat:number,action:Activity='watch',height?:number){
    resident(at(x,n),turn(at(x,n),at(u,v)),coat,action,height)
  }
  function guardBox(x:number,n:number,u:number,v:number){
    body.stone.post(0x80705f,at(x,n),-.063,.137,.611,.572,12)
    sentryBox(body,at(x,n),turn(at(x,n),at(u,v)))
  }
  function team(x:number,n:number,yaw:number,coat:number,load:Parameters<typeof marketCart>[3]){
    return marketCart(at(x,n),Math.atan2(f.dz,f.dx)-yaw,coat,load)
  }
  return {person,guardBox,team}
}

function toll(w:YardWork,g:Gate){
  const {f,back,front}=g,{person,guardBox}=stage(w,f)
  for(const s of sides){
    person(3.233*s,back-1.42,.51*s,back-7.5,12,'sentry')
    person(2.816*s,front-2.057,2.1*s,front+12,s>0?13:5,s>0?'talk':'watch',deck)
  }
  const run=f.length
  const stop=run+10
  // Leave the central wheel track free while the cart is in the arch.
  const path=walk(f,[-2.58,back-9],[-1.53,back-3],[-1.29,back+1],[-1.29,back+9],
    [-1.25,g.cross],[-1.28,front-4],[-1.24,front+.23],[-1.91,front+5],[-2.21,6],
    [-2.276,28],[-2.34,48],[-2.27,65],[-2.317,run-2],[-2.66,stop],[-.51,stop+6],
    [2.364,stop+2],[2.143,run-3],[2.412,58],[2.48,30],[2.312,7],
    [1.71,front+4],[1.28,front-.76],[1.297,front-9],[1.288,g.cross],[1.28,back+6],
    [1.296,back-.32],[1.633,back-4],[2.4,back-9],[1.9,back-14],[-1.56,back-16])
  promenade(path, g===westGate?295:243,[
    {at:16.143,clothes:[3]},{at:48.31,clothes:[12]},
    {at:75.143,clothes:[9]},{at:103.97,clothes:[2]},{at:139.4,clothes:[13]},
    {at:176.68,clothes:[7]},{at:209.36,clothes:[5]},{at:236.94,clothes:[8]}
  ])
  person(3.53,16.9,4.91,18.3,10)
  person(-3.71,run-8.47,-7.31,run-5,6)
  person(-3.45,run-9.717,-3.71,run-8.47,19,'greet')
  if(g===westGate){
    guardBox(-10.74,126.1,-3,122)
    person(-9.51,125.5,-4,120,12,'sentry')
    person(-12.2,130.3,-11.2,131.13,3,'talk')
    person(-11.2,131.13,-12.2,130.3,13)
  }else{
    guardBox(-5.57,99.81,.1,95.3)
    person(-4.75,99.05,-1,96,12,'sentry')
    person(-6.19,104.7,-5.56,105.6,13,'talk')
    person(-5.56,105.6,-6.2,104.7,3)
  }
}

function marketplace(w:YardWork,f:Frame){
  const {person,guardBox,team}=stage(w,f)
  guardBox(5.1,-90.88,1,-93)
  person(3.92,-91.51,-2,-92.65,12,'sentry')
  person(9.61,-90.66,10.43,-91.28,12,'talk')
  person(10.43,-91.28,9.61,-90.66,13)
  person(11.04,-90.62,9.61,-90.66,12,'watch')
  person(14,-91.25,15.2,-90.92,12)
  person(15.2,-90.92,14,-91.25,13,'talk')
  const wagon=team(-27.533,-85.91,-.529,2,'bundles')
  hay(w,wagon,1391)
  hay(w,team(-31.47,-92.43,2.845,0,'bundles'),31842)
  team(-51.18,-71.26,1.02,1,'tubs')
  team(-18.9,-96.21,.17,4,'greens')
  const place=stand(f)
  for(const [x,n] of [[-36.31,-82.33],[-36.86,-83.12],[-36.21,-83.56]])place('sack',x,n,n)
  place('cask',-47.77,-84.23)
  place('pail',-47.19,-84.76)
  place('basket',-33.41,-92.84)
  const bits=w.trim.get('chips'),r=random(3156)
  for(let i=0;i<32;i++)straw(bits,f,-48+r()*32,-96+r()*23,2.67,r)
  person(-27.014,-84.32,-27.51,-85.93,3,'stoop')
  person(-25.73,-84.27,-27.014,-84.32,13,'watch')
  person(-23.69,-86.91,-24.24,-87.56,8)
  person(-31.449,-94.149,-32.527,-94.7,11,'talk')
  person(-32.527,-94.7,-31.44,-94.15,3)
  person(-36.044,-84.473,-36.21,-83.56,8,'stoop')
  person(-37.55,-84.9,-36.04,-84.47,2,'talk')
  person(-39.541,-83.56,-40.11,-84.57,13)
  person(-40.11,-84.57,-39.54,-83.56,3,'talk')
  person(-49.058,-72.8,-51.18,-71.25,7)
  person(-16.76,-94.34,-18.96,-96.21,6,'talk')
  person(-18.05,-94.07,-16.76,-94.34,8)
  person(-20.85,-95.12,-18.9,-96.21,3)
  // Below the bank, the bridge traffic gives way to a quieter walk.
  person(-14.351,3.83,-15.521,3.07,8,'talk')
  person(-15.521,3.07,-14.351,3.83,6)
  person(-18.271,4.1,-21.2,5.49,19,'greet')
  person(-31.77,14.61,-30.41,19.09,2)
  promenade(walk(f,[-6.89,-7.7],[-13.71,-4.75],[-26.31,2.97],[-35.67,9.34],
    [-48.12,19.96],[-53.63,26.83],[-50.25,26.47],[-43.49,20.83],[-25.93,5.89],
    [-15.33,-.81],[-8.26,-5.68]),97,[
    {at:14.2,clothes:[9,17]},{at:60.78,clothes:[2,10]},{at:89,clothes:[19]}])
  promenade(walk(f,[-61,-92],[-51,-88],[-42,-88.3],[-34,-88],[-25,-89.4],[-11,-90.5],
    [-2,-92],[8.93,-95],[24.21,-94.31],[38.47,-96],[46.3,-99],[41.81,-100.03],
    [24.24,-98.6],[5,-98],[-8,-98.85],[-22,-99.8],[-44.38,-96.66],[-62.72,-96.43]),172,[
    {at:7.3,clothes:[5,9]},{at:34.79,clothes:[8]},{at:53.4,clothes:[6]},
    {at:76.81,clothes:[12,12]},{at:107.55,clothes:[17,19]},
    {at:138.1,clothes:[7]},{at:167.6,clothes:[2,6]},{at:193.9,clothes:[3]}])
}

function excise(w:YardWork,f:Frame){
  const {person,guardBox,team}=stage(w,f)
  guardBox(11.71,-55.76,8,-60)
  person(10.85,-56.51,2,-63,12,'sentry')
  person(5.67,-54.23,6.52,-55.43,13,'talk')
  person(6.52,-55.43,5.67,-54.23,3)
  person(-12.85,-51.39,-14.073,-51.06,5)
  person(-14.073,-51.06,-12.85,-51.39,13,'talk')
  person(-9.81,-51.28,-8.71,-52.24,12,'sentry')
  // An excise man inspects a load with the long iron search rod.
  const load=team(-19.1,-62.96,.28,4,'bundles')
  hay(w,load,4612)
  const officer=load.point(.124,1.528)
  resident(officer,turn(officer,load.point(.02,0)),13)
  rod(w.body.iron,0x423e32,load.pos(.151,.875,1.423),load.pos(-.46,2.045,.329),.014)
  person(-17.51,-61.04,-19.32,-61.74,3,'talk')
  person(-20.83,-65.06,-18.8,-63,19)
  person(-15.79,-63.7,-16.21,-62.2,8)
  const place=stand(f),put=dress(f)
  place('cask',18.46,-54.71,.343)
  place('case',17.42,-54.41)
  place('case',17.33,-54.88,.124)
  put('case',17.43,.347,-54.73,-.193)
  place('sack',16.43,-54.63)
  person(16.33,-55.6,16.43,-54.63,3,'stoop')
  person(18.47,-55.64,16.33,-55.6,13)
  for(const side of sides){
    const x=12.139+side*7.68
    for(const n of [-59.36,-60.47])straw(w.trim.get('chips'),f,x,n,1.28,random(Math.round(x*171+n)))
  }
  promenade(walk(f,[-64.07,-56.11],[-43.4,-55.67],[-25.32,-58],[-11.57,-56.24],
    [6,-58.63],[18.75,-58.12],[24.517,-62.166],[26.46,-75],[28.17,-83],[25.73,-89.3],
    [22.57,-86.61],[22.99,-73.72],[20.33,-64.94],[5.41,-62.51],[-5.7,-60.45],
    [-17.62,-59.16],[-26.27,-61.79],[-40.76,-67.26],[-54.26,-69.84],[-64.84,-66.73]),194,[
    {at:17.65,clothes:[11,8]},{at:39.17,clothes:[10]},{at:66.1,clothes:[13]},
    {at:107.2,clothes:[2,7]},{at:149.37,clothes:[9,19]},{at:183.9,clothes:[5]},{at:208.58,clothes:[12,12]}])
}

export function duty(w:YardWork,g:Gate){
  toll(w,g)
  if(g===westGate)marketplace(w,g.f)
  else excise(w,g.f)
}
