import {detail,gardens,neighbours,sawmill,stockade} from './life'
import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {machine,railways} from './ophale'
import {l,q,rows} from './site'
import {rooms,terrace} from './terrace'
import {bomhus,laboratory,mills,strand,workshops} from './works'

export function buildKalvebod(parent:Group){
  function district(name:string,point:P,near:number,build:(w:YardWork)=>void,far=near+472){
    const w={body:new Work(),trim:new Work()}
    build(w)
    w.body.finish(parent,name,point,far)
    w.trim.finish(parent,name+' · inventar',point,near)
  }
  district('Bomhuset',[202,726],131,bomhus)
  district('Langs Langebrogade',l(175,19),295,w=>{
    neighbours(w)
    gardens(w)
  })
  district('Sandøen',q(-199,-86),201,sawmill)
  district('Ved Ankersmedien',q(7,-91),229,detail)
  district('Artilleriet',q(-76,44),174,stockade)
  for(const [i,h] of rows.entries()){
    district('Holms Huse',h.f.point(h.w/2,-4),h.w/2+96,w=>{
      terrace(w,i)
      if(!i)rooms(w)
    })
  }
  district('Engelskmandens Plads',l(154,75),205,workshops)
  district('Jensens Plads',q(-84,-117),143,w=>{
    machine(w)
    railways(w,true)
  })
  district('Oliemøllen',q(-52,-104),173,mills,981)
  district('Holms Plads',q(127,-68),166,w=>{
    strand(w)
    railways(w,false)
  },968)
  district('Laboratoriet',q(-77,41),198,laboratory)
}
