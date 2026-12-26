import type {Group} from 'three'
import type {P} from '../geometry'
import {sharpener} from './grinder'
import {balancingAct} from './wire'
import {juggler} from './juggle'
import {puppetShow} from './puppets'

export function buildGadeliv(areas:Group){
  const shows=[juggler(areas),puppetShow(areas),sharpener(areas),balancingAct(areas)]
  return (time:number,_dt:number,p:P)=>{
    for(const show of shows)show(time,p)
  }
}
