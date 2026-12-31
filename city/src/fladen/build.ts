import {nyholmGround} from './ground'
import {derrick,shears} from '../holmplads/shears'
import type {Group} from 'three'
import type {Frame,P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {winches} from './capstan'
import {plankYard} from './saw'
import {banegrav,harbourEnd} from './ropewalk'
import {builders} from './staging'
import {material} from './timber'
import {lookout} from './sixtus'
import {guns} from './arsenal'
import {sails} from './canvas'
import {arsenal,basin,battery,bench,cable,canal,capstan,channel,stage} from './site'

type Tick=(time:number,dt:number,distance:number)=>void
const live:{p:P;run:Tick}[]=[]

export function buildFladen(areas:Group){
  live.length=0
  nyholmGround(areas)
  function works(name:string,f:Frame,make:(w:YardWork)=>Tick|void,far=336){
    const w={body:new Work(),trim:new Work()}
    const run=make(w)
    const p=f.point(0,0)
    if(run){
      live.push({p,run})
      run(0,0,74)
    }
    w.body.finish(areas,name,p,far)
    w.trim.finish(areas,name+' · redskaber',p,98)
  }
  works('Kabeltromlen',cable,harbourEnd)
  works('Banegraven',canal,banegrav)
  works('Kanonbukken',arsenal,guns)
  works('Lossebukken',derrick,shears)
  works('Sejlene',channel,sails)
  works('Savladet',bench,plankYard)
  works('Materialhuset',basin,material)
  works('Stilladset',stage,builders)
  works('Gangspillene',capstan,winches)
  works('Udkigget',battery,lookout)
}

export function updateFladen([x,z]:P,clock:number,dt:number){
  for(const {p,run}of live){
    const d=(x-p[0])**2+(z-p[1])**2
    if(d<95*95)run(clock,dt,Math.sqrt(d))
  }
}
