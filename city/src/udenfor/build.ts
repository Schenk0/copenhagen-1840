import type {Group} from 'three'
import type {Frame,P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {delivery,factory,storeMill} from './factory'
import {beach,cluster,dairy,eels,flats,fold,garden,hay,loft,mill,nursery,plots,pond,reed,shore,well,works} from './site'
import {bank,fisher,moorings,rushes,weirs} from './strand'
import {beds,herbs,kitchen,orchard,roadside} from './produce'
import {lift,sweepWell} from './water'
import {bankGrass,pecking} from './margins'
import {rounds} from './rounds'
import {cattle,common,dairyHouse,field,hurdles,outerGate,strawYard} from './commons'

export function buildUdenfor(parent:Group){
  function project<R>(name:string,f:Frame,make:(w:YardWork)=>R,far=262,near=77){
    const body=new Work(),trim=new Work(),centre:P=[f.x,f.z]
    const work={body,trim}
    const result=make(work)
    if(f===beach||f===eels||f===reed||f===shore)bankGrass(work,f)
    if(f===beach||f===dairy||f===reed||make===delivery)pecking(work,f)
    body.finish(parent,name,centre,far)
    trim.finish(parent,name+' · detaljer',centre,near)
    return result
  }
  const rotor=project('Store Mølle',mill,w=>storeMill(w,parent),421,96)
  const float=moorings(parent)
  project('Møllerens Gaard',mill,delivery)
  project('Limfabriken',works,factory,367,94)
  project('Strandlodden',beach,fisher)
  project('Aaleruserne',eels,weirs,157,63)
  project('Ved Stadsgraven',reed,rushes)
  project('Rørskæret',shore,bank)
  project('Amagerkålen',plots,kitchen)
  project('Gartnerens Lod',nursery,herbs)
  project('Havebrug',garden,orchard)
  project('Landeveiens Haver',cluster,roadside)
  project('Høhøsten',hay,field)
  project('Høladen',loft,strawYard)
  project('Hyrdens Læ',fold,common)
  project('Fælledens Led',pond,outerGate)
  project('Fladerne',flats,hurdles)
  project('Mælkeboden',dairy,dairyHouse)
  project('Vanding paa Fælleden',well,w=>{lift(w);cattle(w)})
  beds(parent)
  rounds()
  const pump=sweepWell(parent)
  return (time:number,p:P)=>{
    pump(time,p)
    rotor(time,p)
    float(time,p)
  }
}
