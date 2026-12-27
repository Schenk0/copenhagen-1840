import {crossing} from './crossing'
import {resident} from '../../crowd'
import type {Activity} from '../../people'
import {floor,instrument,point as p} from './site'

function visitor(x:number,d:number,u:number,v:number,id:number,action:Activity='watch'){
  const here=p(x,d),to=p(u,v)
  resident(here,Math.atan2(to[0]-here[0],to[1]-here[1]),id,action,d>0?floor:0)
}

export function observers(){
  crossing()
  const {x,d}=instrument
  visitor(x+.977,d+.574,x,d+.574,23,'demonstrate')
  visitor(53.943,2.968,53.114,1.389,24)
  visitor(49.819,3.671,49.294,1.903,5)
  visitor(27.231,5.118,27.353,6.419,4,'talk')
  visitor(27.353,6.419,27.231,5.118,5)
  visitor(31.167,-1.137,29.266,-8.074,12,'sentry')
  visitor(19.147,-3.836,20.351,-4.119,5,'talk')
  visitor(20.331,-4.113,19.147,-3.836,12,'wait')
}
