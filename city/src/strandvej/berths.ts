import {along,type Frame} from '../geometry'
import {l} from './site'

type Tie=(quay:Frame,u:number,rig:'dipping'|'skiff'|'drying',length:number,ink:number,
  settings?:{reverse?:boolean;angle?:number;gap?:number})=>void
export function strandvejBerths(tie:Tie){
  const bank=along(l(0,18.127),l(-1,18.127))
  tie(bank,-21.173,'drying',7.26,3,{gap:3.74,reverse:true})
  tie(bank,-4.146,'skiff',6.751,1,{gap:2.41})
  tie(bank,16.046,'dipping',7.276,0,{gap:3.071,reverse:true})
}
