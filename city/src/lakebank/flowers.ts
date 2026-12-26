import {rose} from '../backyards/domesticPlants'
import type {Yard} from '../faelled/yard'
import type {Frame} from '../geometry'

// Leave the windblown foliage on its own instances. Join the more
// exposed flowers to the bed with a leaning stalk and two side leaves.
export function sprig(w:Yard,f:Frame,x:number,n:number,y:number,h:number,r:number,dye:number){
  const k=Math.cos(47*x+16*n)
  const dx=.153*k,dn=.117*Math.sin(91*n+41*x)
  const at=(t:number,u=0,v=0)=>f.pos(x+u+dx*(1-t),y+t*h,n+v+dn*(1-t))
  const b=w.trim.get('chips')
  b.quad(0x68743c,at(0,-.013),at(0,.012),at(1,.007),at(1,-.008))
  b.quad(0x546334,at(0,0,-.009),at(0,0,.011),at(1,0,.007),at(1,0,-.007))
  b.tri(0x96a04c,at(.658),at(.761,-.073,-.044),at(.792,-.161,.074))
  b.tri(0x788839,at(.476),at(.546,.089,.056),at(.713,.134,-.112))
  rose(w.trim,f,x,n,y+h,r,dye)
}
