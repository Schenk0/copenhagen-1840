import {resident} from '../../crowd'
import {dress} from '../../models'
import type {Activity} from '../../people'
import {floor,hall,point} from './room'

function sitter(x:number,d:number,a:number,b:number,id:number,action:Activity){
  const from=point(x,d)
  const to=point(a,b)
  resident(from,Math.atan2(to[0]-from[0],to[1]-from[1]),id,action,floor)
}

export function students(){
  const put=dress(hall)
  put('stool',4.932,floor,-5.451,.131,1.024)
  sitter(4.932,5.451,7.823,5.774,3,'draw')
  sitter(5.692,7.943,5.114,5.521,5,'watch')
  sitter(-5.864,6.147,-5.192,7.051,2,'talk')
  sitter(-5.192,7.051,-5.864,6.147,10,'talk')
  sitter(-3.531,3.128,-1.951,1.363,5,'watch')
}
