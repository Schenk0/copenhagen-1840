import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export function kalvebodBerths(tie:Tie){
  const lane=along([261,642],[207,699])
  tie(lane,12.631,'ketch',16.32,2)
  tie(lane,39.234,'tender',7.68,6)
  tie(lane,56.531,'lighter',12.159,1,{reverse:true})
  const raft=along([350,545],[286,605])
  tie(raft,18.79,'timber',24.231,5)
  tie(raft,31.514,'timber',21.732,1)
  tie(raft,55.161,'lighter',12.328,7)
  tie(raft,72.631,'dipping',7.14,4,{reverse:true})
  // Leave the approaches to the ways free.
  const quay=along([399.76,493.08],[355,536])
  tie(quay,11.641,'tender',7.743,3)
  tie(quay,52.147,'skiff',6.311,2)
  const oil=along([459.98,433.44],[395.37,486.76])
  tie(oil,9.491,'sloop',14.243,2,{reverse:true})
  tie(oil,36.98,'brig',22.677,1)
  tie(oil,67.59,'coaster',13.51,7,{reverse:true})
  tie(along([501.02,409.94],[557.59,458.27]),32.571,'ketch',17.658,5)
  tie(along([469.79,451.87],[485.71,433.24]),9.517,'skiff',6.481,3)
  tie(along([511.36,534.95],[472.89,505.23]),17.316,'lighter',11.77,3)
  tie(along([518.97,395.44],[501.02,409.94]),12.136,'tender',7.814,2)
  tie(along([570.44,347.7],[559.38,358.6]),7.331,'tender',6.933,1)
}
