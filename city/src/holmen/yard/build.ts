import type * as T from 'three'
import type {P} from '../../geometry'
import {Work} from '../../mason'
import type {YardWork} from '../../wing'
import {yardRounds} from './duties'
import {dockHands,washDay} from './labour'
import {enclosures,mastBoundary} from './enclosures'
import {repair,stocks} from './slips'
import {buildSlip} from './ways'
import {ferryStair,smaloe} from './strait'
import {mastShop} from './timber'
import {weighHouse} from './winch'
import {mint} from './mint'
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
  yardRounds()
  dockHands()
  assemble('Vadskehuset',[392,135],washDay,335,81)
  assemble('Vejerboden',[392,86],weighHouse,428,93)
  assemble('Ankersmedien',[483,64],smithy,581,164)
  assemble('Hovedmagasinet',[483,-69],magazines,565,219)
  assemble('Admiralitetet',[470,31],admiral,496,113)
  assemble('Gamle Dok',[584,74],dockWarehouses,507,154)
  assemble('Værftchefens Bolig',[454,88],residences,472,194)
  assemble('Reberbanen',[602,-112],ropewalk,562,262)
  assemble('Baadebyggerpladsen',[681,-88],buildingBoats,473,206)
  assemble('Prambeddingen',[532,131],work=>buildSlip(work,repair),537,109)
  assemble('Beddingen',[741,-1],work=>buildSlip(work,stocks),627,143)
  assemble('Kulgården og haverne',[481,22],enclosures,393,212)
  assemble('Frossenborg',[845,-207],mastBoundary,391,168)
  assemble('Smaløen',[822,-84],smaloe,428,118)
  assemble('Holmens Færge',[906,-163],ferryStair,478,116)
  assemble('Mastegraven',[809,-166],mastShop,409,167)
  assemble('Den Kongelige Mønt',[749,-202],mint,465,143)
  assemble('Masteværftet',[849,-186],masts,441,154)
}
