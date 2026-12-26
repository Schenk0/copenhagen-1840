import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {barracks} from './caserne'
import {exercises} from './grounds'
import {depotCourt,infirmaryCourt,schoolyard,stockade} from './ranges'
import {pt} from './site'
import {muster,quarter} from './life'

export function buildSoelvgade(parent:Group){
  function project(name:string,centre:P,...steps:((w:YardWork)=>void)[]){
    const body=new Work(),trim=new Work()
    for(const work of steps)work({body,trim})
    body.finish(parent,name,centre,552)
    trim.finish(parent,name+' · detail',centre,174)
  }
  project('Sølvgades Kaserne',pt(53,34),barracks,schoolyard,muster)
  project('Stokhuset',pt(125,215),stockade)
  project('Garnisons-Hospitalet',pt(186,86),infirmaryCourt)
  project('Varedepotet',pt(171,215),depotCourt,exercises,quarter)
}
