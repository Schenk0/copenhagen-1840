import type {Group} from 'three'
import type {P} from '../geometry'
import {gardens} from './garden'
import {flight} from './kite'
import {measuring,artillery} from './measure'
import {stags} from './hjorter'
import {kirkegaard} from './kirkegaard'
import {grain} from './north'
import {promenadeByWater} from './shade'
import {lumber} from './timber'

export function buildFarimags(parent:Group){
  stags(parent)
  kirkegaard(parent)
  promenadeByWater(parent)
  const officer=measuring(parent)
  artillery(parent)
  const draw=gardens(parent)
  const kite=flight(parent)
  const crane=lumber(parent)
  const wind=grain(parent)
  return (time:number,_dt:number,p:P)=>{
    draw(time,p)
    officer(time,p)
    kite(time,p)
    crane(time,p)
    wind(time,p)
  }
}
