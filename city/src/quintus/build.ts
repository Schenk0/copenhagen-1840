import type {Group} from 'three'
import type {P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {artillery,magazine,rails,sentries} from './battery'
import {crossings,lynette,stakes} from './lynette'
import {crest} from './site'
import {frederik,nyholm,sixtus,timberIsland,tip} from './yards'

export function buildQuintus(parent:Group){
  function district(name:string,point:P,near:number,build:(w:YardWork)=>void,far=near+363){
    const w={body:new Work(),trim:new Work()}
    build(w)
    w.body.finish(parent,name,point,far)
    w.trim.finish(parent,name+' · inventar',point,near)
  }
  district('Lynetten',[2074,-1167],118,lynette,865)
  district('Estakaden',[1913,-1206],305,stakes,697)
  district('Christiani Quinti Bastion',[1872,-1138],153,w=>{
    crossings(w)
    artillery(w)
  })
  rails(parent)
  district('Østre Plads',[1741,-1316],183,sixtus)
  district('Ved Takkelagen',[1822,-928],244,nyholm)
  district('Ved Kanonchalupperne',[1625,-483],246,frederik)
  district('Bag Arsenalet',[1669,-81],211,timberIsland)
  district('Pynten',[1527,136],196,tip)
  for(const [i,t] of [631,1001,1399,1815].entries()){
    const end=[973,1378,1786,2239][i]
    district('Ved Krudtløbet',crest((t+end)*.5),291,w=>{
      sentries(w,t,end)
      magazine(w,i+2)
    })
  }
}
