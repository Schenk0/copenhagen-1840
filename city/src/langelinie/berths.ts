import {along,type Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'coaster'|'sloop'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export function langelinieBerths(tie:Tie){
  // The head of the old landing and two working boats on the inner ditch.
  const quay=along([1249.36,-1590.47],[1281.92,-1590.47])
  tie(quay,11.76,'skiff',6.82,1,{reverse:true})
  tie(quay,25.79,'dipping',7.51,0)
  tie(along([1281.92,-1594.13],[1249.36,-1594.13]),8.24,'tender',7.67,4)
  tie(along([1124.61,-1610.61],[1128.67,-1595.79]),7.14,'skiff',5.38,1)
  tie(along([1235.11,-1382.28],[1063.17,-1374.91]),103.35,'lighter',9.36,3,{reverse:true})
  tie(along([1338,-1270],[1334,-1249]),11.23,'tender',6.46,7)
}
