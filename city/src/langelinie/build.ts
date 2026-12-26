import type {Group} from 'three'
import {frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {Work} from '../mason'
import {prop} from '../world'
import {familySeats,islandBattery,signal,studyAtDitch} from './bank'
import {counterscarp} from './grounds'
import {gardenParty,spit,walk} from './life'
import {roadstead} from './roadstead'
import {barrier,keepers,pierHouse,station} from './watch'

export function buildLangelinie(parent:Group){
  function project(name:string,at:P,range:number){
    const body=new Work(),trim=new Work()
    return {body,trim,finish(){
      body.finish(parent,name,at,range)
      trim.finish(parent,name+' · detaljer',at,156)
    }}
  }
  counterscarp(parent)
  const port=project('Ved Toldboden',[1204,-1330],396)
  barrier(port)
  studyAtDitch(port)
  walk(port,parent)
  spit(port)
  port.finish()
  const coast=project('Langelinie',[1199,-1590],446)
  station(coast)
  keepers(coast)
  const booth=frame([1247.903,-1595.692],-1,0)
  pierHouse(coast,booth)
  prop(rectangle(booth,-.881,.881,-.991,1.101))
  signal(coast)
  islandBattery(coast)
  gardenParty(coast)
  coast.finish()
  const chairs=project('Familiebænke',[1116,-1428],348)
  familySeats(chairs)
  chairs.finish()
  const ships=project('Paa Rheden',[1422,-1556],1456)
  roadstead(ships)
  ships.finish()
}
