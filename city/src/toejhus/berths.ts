import {along,type Frame} from '../geometry'
import {line} from './site'
type Tie=(f:Frame,u:number,rig:'ketch'|'laid'|'lighter'|'tender'|'skiff'|'sloop',l:number,c:number,
  options?:{reverse?:boolean;angle?:number})=>void

export function arsenalBerths(tie:Tie){
  const west=along([160,366],[117,308])
  const north=along([117,308],[182,261])
  const east=along([182,261],[227,324])
  const south=along([227,324],[180,360])
  tie(west,13.671,'lighter',13.832,4)
  tie(west,36.853,'laid',12.548,2,{reverse:true})
  tie(west,53.991,'skiff',6.748,5)
  tie(north,17.521,'tender',7.668,1)
  tie(north,38.184,'ketch',17.231,3,{reverse:true})
  tie(north,66.11,'lighter',11.61,6)
  tie(line(54.001,11.55,54.001,2),3.7,'tender',6.621,4)
  tie(east,17.239,'skiff',6.657,0)
  tie(east,41.273,'sloop',17.748,4)
  tie(east,64.173,'tender',7.468,3,{reverse:true})
  tie(south,18.479,'lighter',11.79,4)
  tie(south,36.396,'skiff',6.424,5)
  tie(along([128,483],[224,440]),27.413,'ketch',15.668,2)
  tie(along([128,483],[224,440]),72.981,'sloop',18.973,3,{reverse:true})
  tie(along([240,435],[477,326]),31.612,'lighter',13.541,7)
}
