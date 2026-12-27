import type {Group} from 'three'
import {resident} from '../crowd'
import {box} from '../faelled/site'
import {stand,Yard} from '../faelled/yard'
import type {P} from '../geometry'
import {grade} from '../glacis/site'
import {overheadGate} from '../world'
import {lakeside} from './bank'
import {flowers} from './flowers'
import {glasshouse} from './house'
import {grazing} from './mare'
import {aisle,at,house} from './site'
import {watering} from './watering'

export function buildVestersoe(parent:Group){
  const yard=new Yard()
  glasshouse(yard)
  flowers(yard)
  overheadGate(box(house,0,0,17.716,2.411),aisle+2.341)
  overheadGate(box(house,0,3.717,2.167,1.669),aisle+2.311)
  resident(at(-5.677,-.455),2.856,8,'browse',aisle+grade)
  stand(house,-7.926,4.903,-5.27,5.291,11,'watch')
  yard.finish(parent,'Et Blomstergartneri',house,264,75)
  const bank=new Yard()
  lakeside(bank)
  bank.finish(parent,'Bag Haverne',house,179,93)
  const work=watering(parent),feed=grazing(parent)
  return (time:number,eye:P)=>{
    work(time,eye)
    feed(time,eye)
  }
}
