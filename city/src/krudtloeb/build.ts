import {harbourGround,oldField} from '../opfyldning/timber'
import {barrowBridge} from '../opfyldning/crossing'
import type {Group} from 'three'
import {store} from '../gammelholm/timber'
import {dist,type P} from '../geometry'
import {Work} from '../mason'
import {pitchWorks} from './fires'
import {cargo,deliveries} from './dockside'
import {dispatch} from './cutter'
import {yardRounds} from './rounds'
import {markFields} from './grounds'
import {boring,lift} from './machines'
import {cargoPunt,landings} from './pram'
import {bore,pt,shear,stackyard,yardStock} from './site'
import {dealYard,sketches,spars,verge} from './yards'

export function buildKrudtloeb(parent:Group){
  function project(name:string,centre:P,range:number){
    const body=new Work(),trim=new Work()
    return {body,trim,finish(){
      body.finish(parent,name,centre,range)
      trim.finish(parent,name+' · detaljer',centre,Math.max(127,range*.46))
    }}
  }
  markFields(parent)
  const bridge=project('Paa Opfyldningen',pt(-218,346),395)
  barrowBridge(bridge)
  harbourGround(bridge)
  bridge.finish()
  const timber=project('Delehaven',pt(38,225),361)
  landings(timber)
  cargo(timber)
  yardRounds()
  deliveries()
  for(const p of stackyard)store(timber,p)
  dealYard(timber)
  sketches(timber)
  timber.finish()

  const ground=project('Ved Arsenalet',pt(-110,239),431)
  spars(ground)
  ground.finish()

  const burners=project('Brandstederne',pt(264,253),318)
  const fire=pitchWorks(burners)
  burners.finish()

  const workings=project('Artesisk Brønd',pt(420,156),353)
  const drill=boring(workings,parent)
  workings.finish()

  const canal=project('Ved Chalupskurene',[1856,-606],379)
  const hoist=lift(canal,parent)
  verge(canal)
  canal.finish()

  const stock=project('Dele og Rundholt',pt(144,170),556)
  for(const p of yardStock)store(stock,p)
  oldField(stock)
  stock.finish()

  const crossing=cargoPunt(parent),launch=dispatch(parent)
  const well=bore.point(-2.41,3.698),quay=shear.point(-2.41,2.518)
  return (time:number,dt:number,p:P)=>{
    drill(time,dist(p,well))
    launch(time,p)
    hoist(time,dist(p,quay))
    if(burners.trim.group.visible)fire(time)
    return crossing(time,dt,p)
  }
}
