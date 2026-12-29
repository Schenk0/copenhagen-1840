import type * as T from 'three'
import {plankSpans} from './garden/site'
import {along,dist,random} from './geometry'
import {hoejbro} from './hoejbro'
import {marbleBridge} from './ridebane/bridge'
import {greenSpan} from './rosenborg/water'
import {timberBridge} from './timberBridges'
import {Docks} from './timbers'
import {bridges} from './world'

export function crossings(g:T.Group){
  for(const [i,span] of bridges.entries()){
    if(span===greenSpan||plankSpans.includes(span))continue
    if(i===3){marbleBridge(g);continue}

    const [x,z,u,v,width]=span
    const f=along([x,z],[u,v]),length=dist([x,z],[u,v])
    const d=new Docks()
    if(i===0)hoejbro(d,f,length,width,random(1839))
    else timberBridge(d,f,length,width,i)
    d.finish(g)
  }
}
