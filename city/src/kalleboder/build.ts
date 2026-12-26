import {stormLife,palaceLife,guardLife,yardLife} from './life'
import {rounds} from './rounds'
import {collections} from './cabinet'
import {studies} from './studies'
import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {horseGuard} from './cavalry'
import {courtyards,kitchenGardens} from './garden'
import {brewYard} from './malt'
import {civilYard,fortress} from './material'
import {royal} from './palace'
import {pt,q} from './site'
import {buildSociety} from './society'
import {passageHouse,stormgade} from './stormgade'

export function buildKalleboder(parent:Group){
  function project(name:string,centre:P,near:number,make:(w:YardWork)=>void){
    const body=new Work(),trim=new Work()
    make({body,trim})
    body.finish(parent,name,centre,near+273)
    trim.finish(parent,name+' · detaljer',centre,near)
  }
  buildSociety(parent)
  project('Det Harboeske Fruekloster og Museet',pt(77,-43),174,w=>{stormgade(w);stormLife(w)})
  project('Haverne',pt(76,-37),144,kitchenGardens)
  project('Museets Gaard',pt(91,-49),74,collections)
  project('Prindsens Palais',pt(135,41),146,w=>{royal(w);palaceLife(w)})
  project('Brødremenighedens Gaard',pt(49,39),125,passageHouse)
  project('Hestgardecasernen',q(81,58),148,w=>{horseGuard(w,parent);guardLife(w)})
  project('Materialgaarden',q(84,101),144,w=>{
    civilYard(w)
    studies(w)
    courtyards(w)
  })
  project('Fæstningens Materialgaard',q(91,162),142,fortress)
  project('Kongens Bryghuus',q(106,211),128,brewYard)
  yardLife()
  rounds()
}
