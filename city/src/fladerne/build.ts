import type {Group} from 'three'
import type {Frame,P} from '../geometry'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {cutting,ditch} from './drain'
import {circuit,grooms,observers} from './horses'
import {dipping,stage} from './lift'
import {meal,raking} from './pasture'
import {repair,spin} from './repair'
import {rounds} from './rounds'
import {geese,grass,marsh,net,riders,saddle,school,sheep,spades,sun,tarps,wash,wheel} from './site'
import {anchored,fishermen,measuring,nests,sorting,swimming} from './strand'
import {clip,rinsing} from './wool'

export function buildFladerne(parent:Group){
  function project(name:string,f:Frame,make:(w:YardWork)=>void,far=199,near=69){
    const body=new Work(),trim=new Work(),centre=f.point(0,0)
    make({body,trim})
    body.finish(parent,name,centre,far)
    trim.finish(parent,name+' · detaljer',centre,near)
  }
  project('Forgravens Bred',marsh,measuring)
  project('Gjæs i Sivene',geese,nests,156)
  project('Fiskerbroen',net,w=>{stage(w);fishermen(w)},252,89)
  project('Til Tørre',tarps,sorting)
  project('Banen',school,circuit)
  project('Ved Ridningen',riders,observers)
  project('Hestene',saddle,w=>grooms(w,parent))
  project('Grøften',spades,ditch)
  project('Uldboden',sheep,clip,294)
  project('Skylningen',wash,rinsing)
  project('Det løse Hjul',wheel,w=>repair(w,parent))
  project('Morgenrast',sun,meal,241)
  project('I Engen',grass,raking)
  rounds()
  const lift=dipping(parent),swim=swimming(parent),skiff=anchored(parent)
  const turn=spin(parent),dig=cutting(parent)
  return (time:number,p:P)=>{
    lift(time,p)
    swim(time,p)
    skiff(time,p)
    turn(time,p)
    dig(time,p)
  }
}
