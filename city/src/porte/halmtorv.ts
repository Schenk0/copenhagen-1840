import type {Group} from 'three'
import {promenade} from '../company'
import {resident} from '../crowd'
import {brushAngle} from '../doorstep'
import {random} from '../geometry'
import {straw} from '../gutter'
import {Work} from '../mason'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {walk} from './approaches'
import {stage} from './life'
import {loads} from './loads'
import {hayMarket as square,hayWagons} from './plan'

function trade(w:YardWork){
  const {person}=stage(w,square),put=stand(square)
  const {f,high}=hayWagons[0]
  stage(w,f).person(-.19,.04,.32,1.14,3,'stoop',high-.059)
  person(77.29,79.48,77.97,77.41,5,'watch')
  person(81.93,79.76,82.08,78.69,19,'greet')
  person(83.22,79.54,81.97,79.12,8)
  put('waterPail',82.72,78.74)
  put('basket',83.63,80.21,.347)
  resident(square.point(76.74,87.61),brushAngle,8,'sweep')
  put('tub',77.92,88.02,.148)
  const bits=w.trim.get('chips'),r=random(641)
  for(let i=0;i<13;i++)straw(bits,square,76.94,86.81,2.664,r)
  person(72.38,86.67,71.17,86.831,3,'talk')
  person(71.17,86.831,72.38,86.67,11)
  person(65.57,89.28,66.07,89.87,6,'stoop')
  put('sack',66.09,89.89,.42)
  person(63.35,71.41,64.63,71.99,2,'talk')
  person(64.63,71.99,63.35,71.41,9)
  person(58.86,64.28,60.09,64.15,3)
  put('pail',58.93,63.62)
  person(84.19,68.32,82.12,67.37,8)
  person(94.63,84.29,94.04,83.21,2,'tend')
  person(95.6,84.87,94.62,84.33,7,'talk')
  person(97.17,92.97,97.72,94.66,4,'stoop')
  put('basket',97.53,93.61,-.72)
  person(88.97,98.47,89.46,97.39,3,'talk')
  person(89.46,97.39,88.97,98.47,6)
  person(90.03,101.31,92.03,101.66,19)
  put('waterPail',91.11,102.91)
  put('washTub',80.98,100.45,.64)
  put('nested',80.03,100.11)
  person(81.06,99.43,80.98,100.45,8,'stoop')
  person(115.91,102.98,115.03,103.41,5,'talk')
  person(115.03,103.41,115.91,102.98,7)
  person(118.39,104.98,119.06,103.74,3)
  put('pail',118.07,104.33)
  person(132.27,110.2,131.91,111.48,2,'talk')
  person(131.91,111.48,132.27,110.2,3)
}

function buyers(){
  // Follow the aisle past the laden carts and return by Lavendelstræde.
  promenade(walk(square,[67.96,84.09],[76.1,83.43],[84.36,85.14],[95.9,89.49],
    [104.02,98.61],[113.33,107.82],[125.8,113.56],[134.3,119.8],[147.63,128.61],
    [147.32,132.13],[137,128.09],[121,117.12],[103.2,110.43],[89.71,107.42],
    [76.32,105.16],[71.09,100.84],[70.56,94.46],[70.06,89.51]),149,[
    {at:5.72,clothes:[9,17]},{at:32.13,clothes:[5],pause:[27.24,2.14]},
    {at:51.62,clothes:[7]},{at:76.51,clothes:[4,8]},{at:98.1,clothes:[11]},
    {at:121.83,clothes:[3]},{at:147,clothes:[6,19]},{at:168.21,clothes:[2]}])
  // A shorter return to the bottom of the ramp below the lime walk.
  promenade(walk(square,[67.12,79.07],[56.82,77.14],[54.79,70.22],[54.31,58.4],
    [60.75,49.91],[68.96,50.83],[71.9,56.35],[73.04,62.63],[78.69,68.06],
    [86.4,74.62],[88.23,78.84],[86.19,81.91],[78.34,81.31],[71.09,79.44]),83,[
    {at:8.21,clothes:[3]},{at:29.61,clothes:[10]},{at:49.71,clothes:[2,6]},
    {at:70.92,clothes:[5]},{at:91.88,clothes:[11]}])
}

export function halmtorv(parent:Group){
  const w={body:new Work(),trim:new Work()}
  loads(w)
  trade(w)
  buyers()
  const at=square.point(96,88)
  w.body.finish(parent,'Halmtorvet · halmlæs',at,218)
  w.trim.finish(parent,'Halmtorvet · strå',at,88)
}
