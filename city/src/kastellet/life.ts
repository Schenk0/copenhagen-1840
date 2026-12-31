import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {resident} from '../crowd'
import {deck} from '../defence/topography'
import {windward} from '../defence/wind'
import type {Frame,P} from '../geometry'
import {dress} from '../models'
import type {Activity} from '../people'
import {sentryBox} from '../sentry'
import {axis,court,gates,king,norway} from './banks'
import {mill,rear} from './plan'
import {project} from './buildings'

const facing=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
function cast(f:Frame){
  return (x:number,n:number,u:number,v:number,id:number,action:Activity='watch')=>{
    const a=f.point(x,n)
    resident(a,facing(a,f.point(u,v)),id,action)
  }
}
function walk(...points:P[]){return points.map(p=>court(...p))}

export function duty(parent:Group){
  for(const g of gates){
    const f=rear(g),guard=cast(f)
    project(parent,'Vagten',[f.x,f.z],({body})=>{
      const hut=f.point(2.94,2.1)
      sentryBox(body,hut,facing(hut,f.point(1,7.6)))
    })
    guard(2.421,3.04,1.1,10,12,'sentry')
    guard(-2.659,1.71,-.5,9,12,'sentry')
    const n=g===king?7.2:5.7
    guard(6.39,n+1.66,7.54,n+1.86,13,'talk')
    guard(7.54,n+1.86,6.39,n+1.66,3)
    const lane=(x:number,n:number)=>g.point(x,n)
    promenade([lane(-.82,24),lane(-.9,7),lane(-.76,1),lane(-.79,-13),lane(-.81,-29),
      lane(-1,-33),lane(-2.01,-41),lane(-.72,-44),lane(1.57,-43),lane(1.05,-35),
      lane(.83,-21),lane(.79,-1),lane(.9,18),lane(.91,35),lane(.014,37),lane(-.83,33)],153,[
      {at:16,clothes:[12]},{at:62,clothes:[3]},{at:92,clothes:[7]},{at:131,clothes:[13]}])
  }
  cast(norway)(-1.69,23.1,-7,26,10)
  const put=dress(axis),person=cast(axis)

  // Two files on the parade leave an open strip down the church axis.
  for(let i=0;i<5;i++){
    person(-31.2+i*1.41,6.9,-28.3,1.7,12,'sentry')
    person(-31.15+i*1.41,8.82,-28.3,3.62,12,'sentry')
  }
  person(-28.13,3.31,-28.79,7.55,13,'talk')
  person(-25.34,2.97,-28.69,7.33,13)
  person(82,6.59,80,0,12,'sentry')
  person(88.62,-2.16,89.41,-3.22,10,'talk')
  person(89.41,-3.22,88.62,-2.16,13)
  person(-100.34,3.54,-101.67,4.21,6,'talk')
  person(-101.67,4.21,-100.34,3.54,8)
  person(-119.14,15.46,-116,13,11)
  person(-57.27,29.3,-56.4,28.5,8,'greet')
  person(-56.4,28.5,-57.27,29.3,12)

  // Sacks at the bakery and mill tie the yards to the walk over the moat.
  const wind=windward(mill.at)
  for(const [x,n] of [[-3.52,-2.3],[-3.97,-2.31],[-3.53,-2.91],[-3.66,-3.49]])
    dress(wind)('sack',x,deck,n,n)
  cast(wind)(-4.25,-3.27,-3.52,-2.91,3,'stoop')
  cast(wind)(-4.92,-3.74,-4.25,-3.27,11)
  for(const [x,n] of [[-69.9,-35.09],[-69.76,-35.85],[-69.24,-35.4],[-69.91,-36.64]])
    put('sack',x,.029,n,n)
  barrow(court(-67.29,-36.11),-.64,'cargo')
  person(-68.57,-35.63,-69.32,-35.5,3,'stoop')
  person(-67.46,-34.99,-67.16,-36,8)
  person(-69.11,-37.4,-67.58,-36.24,13,'talk')
  put('washTub',-30,.03,-81.2)
  put('pail',-29.18,.03,-81.67)
  put('nested',-30.21,.03,-82.31)
  person(-29.89,-80.63,-30,-81.2,5,'stoop')
  person(-28.61,-80.48,-30,-81.2,7,'talk')
  person(-28.03,-81.74,-29.4,-81.2,19)
  barrow(court(8.7,55.6),.61,'empty')
  person(10.3,56.78,11,57.52,3,'talk')
  person(11,57.52,10.3,56.78,8)
  for(const [x,n] of [[-23.2,62],[-22.39,61.97],[-23.1,62.93],[5.19,126],[5.2,127]])
    put('cask',x,.029,n,x)
  person(-21.8,62.5,-22.72,62.1,3)
  person(-21.91,25.69,-22.61,25.18,13)
  person(165,-106,161,-111,12,'sentry')
  person(-36,-169,-32,-166,12,'sentry')
  person(86,-63,84,-68,11)
  person(87,58,87.6,59,5,'greet')
  person(87.6,59,87,58,19)

  promenade(walk([-52,-2],[-84,-2],[-97,-1],[-99,2],[-89,3],[-68,2],[-44,1],
    [-13,.74],[16,1.28],[49,1.76],[75,2.4],[81,0],[79,-4],[52,-4.5],[24,-3],[3,-2]),308,[
    {at:9,clothes:[3,7]},{at:72,clothes:[12,12]},{at:79,clothes:[13]},{at:117,clothes:[8]},
    {at:156,clothes:[6,19]},{at:198,clothes:[13,10]},{at:237,clothes:[12]},{at:322,clothes:[11]}])
  promenade(walk([24,-87],[19,-63],[21,-16],[24,11],[22,36],[25,71],[34,81],[52,82],
    [60,73],[64,39],[62,0],[64,-31],[57,-73],[47,-85],[33,-93]),379,[
    {at:12,clothes:[12,13]},{at:38,clothes:[7]},{at:85,clothes:[19,5]},{at:156,clothes:[13]},
    {at:207,clothes:[12,12]},{at:269,clothes:[8]},{at:332,clothes:[6]}])
  promenade(walk([-61.06,-44],[-60.5,-8],[-60,20],[-56,64],[-52,96],[-46,103],[-46,96],
    [-53,66],[-54,12],[-53,-35],[-53,-70],[-57,-75],[-61,-68]),277,[
    {at:19,clothes:[3]},{at:83,clothes:[11,8]},{at:151,clothes:[12]},{at:247,clothes:[6,7]}])
}
