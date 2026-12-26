import type {Group} from 'three'
import {Work} from '../mason'
import {pt} from './site'
import {buildArsenal} from './hall'
import {books,provisions,stables,stairTowers,workshops} from './architecture'
import {brew} from './brewhouse'
import {landing} from './quay'
import {activity} from './life'

export function buildToejhus(parent:Group){
  buildArsenal(parent)
  function block(name:string,x:number,z:number){
    const body=new Work(),trim=new Work(),at=pt(x,z)
    return {body,trim,finish(){
      body.finish(parent,name,at,579)
      trim.finish(parent,name+' · jernværk',at,146)
    }}
  }
  const port=block('Tøjhushavn',14,25)
  books(port)
  landing(port)
  stairTowers(port)
  workshops(port,'north')
  activity(parent,port)
  port.finish()
  const food=block('Proviantgaarden',88,90)
  provisions(food)
  workshops(food,'south')
  food.finish()
  const stable=block('Staldmestergaarden',-99,46)
  stables(stable)
  workshops(stable,'west')
  brew(stable)
  stable.finish()
}
