import type {Group} from 'three'
import {Work} from '../mason'
import {pt} from '../toejhus/site'
import type {YardWork} from '../wing'
import {chancery,offices} from './chancery'
import {clerks,gardens} from './life'
import {harbour,sugarhouse} from './quay'
import {workers,sugar} from './quayLife'
export {updateBatteri} from './quay'

export function buildBatteri(parent:Group){
  function district(name:string,u:number,v:number,near:number,make:(w:YardWork)=>void){
    const w={body:new Work(),trim:new Work()}
    make(w)
    const centre=pt(u,v)
    w.body.finish(parent,name,centre,near+598)
    w.trim.finish(parent,name+' · gaard',centre,near)
  }
  district('Den røde Bygning',150,-12,147,w=>{chancery(w);clerks(w)})
  district('Lerches Gaard',167,88,189,w=>{offices(w);gardens(w)})
  district('Havnegaarden',191,179,164,w=>{harbour(w);workers(w)})
  district('Phønix',253,162,165,w=>{sugarhouse(w);sugar(w)})
}
