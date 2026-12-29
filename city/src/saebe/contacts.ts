import type {Group} from 'three'
import {Batch} from '../geometry'
import {shadeCounters} from '../display'
import {counter,f,floor,keeper,thickness} from './plan'
import {pot,tub} from './scoop'

// The window light is broad. At the bases of the vessels the feet
// block it more tightly than a half-metre lighting sample can show.
export function contacts(group:Group){
  const b=new Batch()
  function foot(u:number,n:number,y:number,a:number,d=a){
    const p=(s:number,t:number)=>f.pos(u+s*a,y+.0017,n+t*d)
    b.quad(0xffffff,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
  }
  const {top}=counter
  for(const [item,r] of [[tub,.309],[pot,.157],[{x:.356,z:.753},.149]] as const)
    foot(keeper.u-item.z,keeper.n-item.x,top,r)
  foot(3.616,-1.34,top,.252,.348)
  foot(3.638,-3.563,top,.208)
  foot(3.707,-4.099,top,.127)
  foot(3.574,-4.483,top,.264,.316)
  foot(3.689,-4.859,top,.16)
  foot(thickness+.377,-3.68,floor+.803,.29)
  foot(thickness+.321,-4.201,floor+.803,.158)
  foot(thickness+.491,-3.152,floor+.803,.168)
  shadeCounters(group,b)
}
