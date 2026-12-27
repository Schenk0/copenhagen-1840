import type {Group} from 'three'
import {promenade} from '../company'
import {avenue} from '../enghave/site'
import {line} from '../faelled/site'
import {stand,Yard} from '../faelled/yard'
import type {P} from '../geometry'
import {coffee} from './cup'
import {garden} from './garden'
import {meal} from './meal'
import {swing} from './site'
import {branch,swingRide} from './swing'

export function buildKalvebodsti(parent:Group){
  const yard=new Yard()
  garden(yard)
  branch(yard)
  meal(yard)
  stand(avenue,145.233,-11.827,145.557,-10.475,11,'browse')
  stand(avenue,195.784,-13.216,192.132,-14.141,17)
  stand(avenue,195.191,-13.024,191.811,-13.838,19)
  promenade(line(avenue,
    [211.746,-21.223],[224.094,-21.277],[243.184,-21.208],[263.241,-21.328],
    [267.883,-21.196],[269.224,-20.264],[267.71,-19.471],[257.592,-19.421],
    [238.043,-19.629],[217.668,-19.673],[210.523,-19.593],[209.322,-20.487]
  ),126,[{at:25.613,clothes:[9,1],pause:[56.716,6.826]}])
  yard.finish(parent,'Haven ved Reberbanerne',swing,263,112)
  const ride=swingRide(parent),drink=coffee(parent)
  return (time:number,eye:P)=>{
    ride(time,eye)
    drink(time,eye)
  }
}
