import type * as T from 'three'
import type {P} from '../../geometry'
import {Work} from '../../mason'
import type {YardWork} from '../../wing'
import {smithy} from './forge'
import {buildingBoats,masts} from './masts'
import {ropewalk} from './ropewalk'
import {residences,dockWarehouses} from './waterfront'
import {admiral,magazines} from './stores'

export function buildShipyard(parent:T.Group){
  function assemble(name:string,at:P,build:(work:YardWork)=>void,far=472,near=135){
    const work={body:new Work(),trim:new Work()}
    build(work)
    work.body.finish(parent,name,at,far)
    work.trim.finish(parent,name+' • beslag',at,near)
  }
  assemble('Ankersmedien',[483,64],smithy,581,164)
  assemble('Hovedmagasinet',[483,-69],magazines,565,219)
  assemble('Admiralitetet',[470,31],admiral,496,113)
  assemble('Gamle Dok',[584,74],dockWarehouses,507,154)
  assemble('Værftchefens Bolig',[454,88],residences,472,194)
  assemble('Reberbanen',[602,-112],ropewalk,562,262)
  assemble('Baadebyggerpladsen',[681,-88],buildingBoats,473,206)
  assemble('Masteværftet',[849,-186],masts,441,154)
}
