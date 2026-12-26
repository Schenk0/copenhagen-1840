import type {Group} from 'three'
import type {Frame,P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {hammer,pileFrame,planks,trestle} from './driver'
import {forge,grinding,lookout,magazine} from './kalvebod'
import {rounds} from './rounds'
import {dredging,mounds,surveyors} from './shore'
import {bank,braces,entry,field,heaps,loads,mill,oil,parade,platform,rig,scratch,sea,smith,study} from './site'
import {painting} from './study'
import {builders,guardWorks,inspection,pressing,sighting} from './works'

export function buildRanden(parent:Group){
  function project(name:string,f:Frame,work:(w:YardWork)=>void,far=189,near=63){
    const body=new Work(),trim=new Work(),q=f.point(0,0)
    work({body,trim})
    body.finish(parent,name,q,far)
    trim.finish(parent,name+' · detaljer',q,near)
  }
  project('Smedien',smith,w=>forge(w,parent))
  project('Vagtposten',sea,w=>lookout(w,parent))
  project('Ved Møllen',mill,w=>grinding(w,parent))
  project('Krudthuset',entry,w=>magazine(w,parent))
  project('Paa Banken',bank,sighting)
  project('Volden',braces,guardWorks)
  project('Friluftsstudie',study,painting)
  project('Ulriks Bastion',parade,w=>inspection(w,parent))
  project('Kurvemagerne',field,builders)
  project('Oliepressen',oil,pressing)
  project('Tømmeret',platform,trestle,238,93)
  project('Rambukken',rig,pileFrame,349,104)
  project('Tømmerpladsen',rig,planks,245,99)
  project('Opmudringen',heaps,mounds)
  project('Ved Prammen',loads,dredging)
  project('Maalebordet',scratch,surveyors)
  rounds()
  const pull=hammer(parent)
  return (time:number,_dt:number,p:P)=>{
    pull(time,p)
  }
}
